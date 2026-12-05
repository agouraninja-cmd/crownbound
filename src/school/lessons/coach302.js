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
        say: 'Welcome to COACH 302. I’m Professor Rutayisire. This class covers what decides if you keep the job: leading well and keeping people safe.',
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
      { say: 'Jasper watched a coach praise “hustle” all season and bench no one for jogging through sprints. Players learned in a week what was real.' },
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
      { say: 'Now conflict. A team with none has no passion or no honesty. Arguing about tactics can sharpen a team. Personal fights wear it down.' },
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
      { say: 'No style is always wrong. Avoiding is smart when the issue is tiny or tempers are hot. Collaborating is best when issue and relationship both matter.' },
      {
        lab: {
          title: 'Two setters, one spot',
          at: 1,
          intro: 'Come over to the whiteboard. Jasper has a note about two seniors, and he wants to know what you would do. Take it step by step.',
          steps: [
            {
              do: 'Read Jasper’s note',
              see: 'Dana and Priya, both seniors, both want to start at setter. In yesterday’s huddle Dana snapped, “Maybe if you ever set the ball accurately, we’d win.” Priya went quiet. Practice is tomorrow.',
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
                'Yesterday I heard you say Priya’s setting costs us wins. What was going on for you?',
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
                'A specific next step: how the spot is decided, and how she treats Priya until then',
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
          solution: 'Standard: We arrive at least ten minutes early, ready to warm up together as a whole team. I noticed you got here after warm-ups had started on both Tuesday and Thursday this week. Can you tell me what has been getting in the way for you?',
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
      { say: 'Your job has two halves. Protect athletes from harm. And keep rules that protect you too, so harm has no room and suspicion has nothing to land on.' },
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
      { say: 'The key phrase is “even if the person seems to go along.” Nobody wants to say no. Most states have anti-hazing laws; many say consent is no defense.' },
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
      { say: 'As coach you set the policy on day one, watch for signs, stop it, and report it to your athletic director. “I didn’t know” is weak.' },
      { say: 'Now abuse prevention. A 2018 federal law gave the U.S. Center for SafeSport authority over abuse in Olympic and Paralympic sports.' },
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
      { say: 'Power is the reason. A coach controls playing time and recommendations. That makes “consent” unreliable, so coach–athlete romance is generally banned.' },
      { say: 'Grooming is how abuse often starts, slowly: praise, gifts, secrets, private chats, time alone. Each step looks harmless. The pattern is the warning.' },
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
      { say: 'Reporting. Many states make coaches mandated reporters. In Olympic sports, suspected child abuse goes to police and SafeSport within 24 hours.' },
      { say: 'You report what you suspect. You need no proof. You do not investigate or confront the accused. Never promise a child you will keep a secret.' },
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
      'Hazing is humiliating or dangerous treatment tied to joining a group. “They agreed” is no defense. Ask who does it, who can refuse, who could watch.',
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
        say: 'Two things go wrong fast on a field: a brain gets shaken, or a body overheats. Today you learn to spot both, respond, and plan before you need to.',
        board: {
          title: 'Lesson 3: Concussion, Heat and the Plan',
          lines: [
            'Concussion: signs, red flags, return to play',
            'Heat illness: exhaustion vs heat stroke',
            'The emergency action plan (EAP)',
          ],
        },
      },
      { say: 'A concussion is a brain injury from a bump, blow or jolt that makes the brain move fast inside the skull. Most people never lose consciousness.' },
      { say: 'A normal scan rarely shows it. You recognize it by what the athlete does and says. So the coach’s job is to notice and remove, not to diagnose.' },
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
      { say: 'The athlete leaves the game and does not return that day. Every state has a youth concussion law; most require written clearance from a clinician.' },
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
      { say: 'Coming back is a ladder, never a leap. After brief rest, activity returns gradually, and school comes first. Each step takes at least a day.' },
      {
        say: 'Here is the usual return-to-sport ladder. If symptoms return, go back a step.',
        board: {
          title: 'Return to play: six steps',
          lines: [
            '1. Easy walking, within symptom limits',
            '2. Light aerobic: stationary bike',
            '3. Sport drills, no head contact',
            '4. Non-contact team drills; 5. Full-contact practice',
            '6. Back to games (a day or more at each step)',
          ],
        },
      },
      { say: 'Your state’s law and the doctor’s plan decide where written clearance falls. Follow both and log each step. A big game never shortens the ladder.' },
      { say: 'Now heat. Heat illness runs from cramps to heat exhaustion to exertional heat stroke, which can kill a healthy teenager if it is not cooled fast.' },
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
      { say: 'Fast cooling saves lives. Trainers aim to start in minutes and finish within about thirty minutes of collapse. Cold-water immersion works best.' },
      { say: 'Prevention comes first. Build practice time and gear over ten to fourteen days, allow water any time, and use a WBGT reading to set limits.' },
      { say: 'WBGT, wet-bulb globe temperature, blends heat, humidity, sun and wind. Many state associations publish WBGT limits. Never deny water as punishment.' },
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
      { say: 'Sudden cardiac arrest: unresponsive, not breathing normally. Call 911, start hard, fast chest compressions, and use an AED the moment it arrives.' },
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
        say: 'You can coach well and still lose the job to the adults around the team. Today: parents, officials, administrators and one healthy program.',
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
      { say: 'Many coaches say the adults are the hardest part, not the losses. The good news: one meeting held early prevents most trouble.' },
      { say: 'Parents want three things: their child is safe, gets a fair chance, and enjoys it and grows. Speak to those first and most of the heat goes out.' },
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
      { say: 'Playing time causes most complaints. Don’t promise equal time unless your league requires it. Explain how you decide, before the season, in writing.' },
      { say: 'The 24-hour rule: no complaints right after a game, when everyone is upset. Parents wait a day, then email or ask for a time. You answer calmly.' },
      { say: 'Set the chain too: the player speaks to the coach first, then the parent, then, if needed, the athletic director. It builds the athlete.' },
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
      { say: 'Other players’ playing time, grades and discipline are private. A parent asking about another child hears a kind, firm “I can’t discuss that.”' },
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
      { say: 'A real concern goes afterward through your athletic director and the league’s channel. A coach who gets ejected also costs the whole team.' },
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
      { say: 'Equity. Title IX, a 1972 federal law, requires schools with federal money to give girls and boys equal athletic opportunity. It covers harassment too.' },
      { say: 'If you hear of sexual harassment, tell your Title IX coordinator or athletic director as school policy says. Never handle it quietly.' },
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
              ask: '“My daughter should be starting. This is unfair.” A mother, 8:45 PM, three long paragraphs. What first?',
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
          solution: 'Thank you for writing. I understand how frustrating it is when your son wants to play more. I would like to go over what he is working on and what would move him up. Could we talk by phone tomorrow after practice, or meet in my office on Thursday? I will bring his skill notes. I want to give him a real plan.',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'coach302-5',
    title: 'Hard culture cases: the star, the clique, the captain',
    minutes: 13,
    goals: [
      'Respond to a star who breaks a standard with the same steps you would use for a sub',
      'Pull a clique into the team without banning friendships',
      'Handle a captain who bullies by separating the talks and using the agreed consequence',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In unit 1 you learned that culture is what you accept. Now we test that on cases that tempt a coach to look away.',
        board: {
          title: 'Lesson 5: Hard Culture Cases',
          lines: [
            'The star who breaks a standard',
            'The clique that decides who is in',
            'The captain who bullies',
            'A response you can repeat for anyone',
          ],
        },
      },
      { say: 'Case one: the star. Marcus, your top scorer, twice this week mocked a sophomore’s mistake. Your agreement says we encourage teammates after errors.' },
      { say: 'Two bad answers tempt you: ignore it, or make the whole team run. The first says stars are exempt. The second punishes the victim too.' },
      {
        say: 'Use one ladder every time, so the star and the last sub get the same treatment.',
        board: {
          title: 'The response ladder',
          lines: [
            '1. Private word, soon: what you saw, which standard',
            '2. Say what repair looks like, and by when',
            '3. If it repeats: the consequence you agreed in writing',
            '4. Log the date, the behavior and what you said',
            '5. Still repeating? Bring in your athletic director',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus mocks the sophomore again at Thursday practice. What is your first move?',
          replies: [
            'Bench him in front of the team so everyone sees you mean it',
            'Talk to him privately after practice: what you saw, the standard, what you expect next',
            'Make the whole team run so he feels the pressure from teammates',
            'Say nothing, because he is the leading scorer and the season is short',
          ],
          right: 1,
          why: 'Private, specific and soon, then the written consequence if it repeats. Public shaming and team punishments teach fear, and the sophomore pays for it too.',
        },
      },
      { say: 'Notice what the fair response left out: a speech to the whole team about one player. The team already saw it. What they need to see is you acting.' },
      { say: 'Keep the log short: date, the behavior, what you said. If it repeats, the log is how you show a pattern instead of a mood.' },
      { say: 'Case two: the clique. Friend groups are normal. They become a problem when they decide who is in, who is out and who gets passed to.' },
      { say: 'Look for signs: a player nobody passes to, someone alone on the bus, a group chat where starters plan things the rest never hear about.' },
      {
        say: 'You do not ban friendships. You make sure the team is bigger than any one friend group.',
        board: {
          title: 'Pulling a clique into a team',
          lines: [
            'Draw partners and groups at random for drills',
            'One team-wide channel for logistics, with an adult in it',
            'Rotate who leads warm-ups and carries equipment',
            'Whole-team meals or service days, everyone equal',
            'Watch who sits alone, and sit with them yourself',
          ],
        },
      },
      {
        check: {
          ask: 'A freshman learns about rides and meeting times only from a starters’ group chat. What is the best fix?',
          replies: [
            'Ban every group chat',
            'Tell her to join the starters’ friend group herself',
            'Move all logistics to one team channel that includes an adult, and mix practice partners',
            'Ignore it; friend groups are none of your business',
          ],
          right: 2,
          why: 'Logistics belong where everyone can see them. You fix the system, not the friendships, and you do not make the freshman solve it alone.',
        },
      },
      { say: 'Case three: the captain who bullies. It is harder because a captain borrows your authority, and teammates are afraid to push back.' },
      { say: 'Remember unit 1: bullying is not conflict. You never sit the target down with the captain to work it out. You hold separate talks.' },
      {
        say: 'Write down what a captain is for before you pick one. Then you have something to hold the captain to.',
        board: {
          title: 'What a captain is for',
          lines: [
            'Sets the example in the standards, every day',
            'Welcomes new players and checks on the quiet ones',
            'Brings concerns to you early instead of fixing them alone',
            'Does not assign chores, punish or exclude teammates',
            'Can lose the role under the agreement, in writing',
          ],
        },
      },
      {
        lab: {
          title: 'The captain and the freshman',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a note about a junior captain and a freshman. Decide step by step what you would do.',
          steps: [
            {
              do: 'Read Jasper’s note',
              see: 'Jordan, junior captain, makes freshman Eli carry everyone’s bags and calls him “rook” in the group chat. Eli stopped joking at practice. Two teammates quietly told Jasper.',
            },
            {
              do: 'Name what this is',
              ask: 'Which description fits best?',
              replies: [
                'Normal conflict between two personalities',
                'A style difference that Eli should adjust to',
                'Bullying and possible hazing: only the new player, and he cannot say no',
              ],
              right: 2,
              why: 'Only the newest player is singled out, and refusing would cost him. That is bullying and possible hazing, so it goes past a conflict talk.',
            },
            {
              do: 'Choose your first move',
              ask: 'What do you do first?',
              replies: [
                'Bring Jordan and Eli together so Jordan can apologize',
                'Stop the carrying today, talk to each of them alone, and tell your athletic director',
                'Wait for the end of the season so you do not disrupt the team',
              ],
              right: 1,
              why: 'Stop it now. Eli gets a private check-in, Jordan a private talk about what you saw, and your boss hears about it before a parent does.',
            },
            {
              do: 'Decide about the captaincy',
              ask: 'What happens to Jordan’s role?',
              replies: [
                'The agreed consequence applies, which can include losing the captaincy, and you log it',
                'Nothing, because a captain who is punished loses the team’s respect',
                'You announce Jordan’s mistake at the next team meeting by name',
              ],
              right: 0,
              why: 'The consequence was agreed in advance, so it applies to captains too. Naming him to the team adds humiliation of your own.',
            },
            {
              do: 'Check back two weeks later',
              see: 'Eli jokes with the team again. Jordan, no longer captain, carries his own bag and asked you what he can do to earn the role back. Your log shows each step and its date.',
            },
          ],
          record: 'In your own words: why do you talk to the captain and the target separately?',
          after: 'Notice the order: stop it, check on the target, hold the captain to the standard. The log protects everyone, including you.',
        },
      },
      {
        explain: {
          ask: 'A parent says, “Why punish only Marcus when the whole team was laughing?” Explain your reasoning in plain words.',
          look: ['individual', 'standard', 'fair', 'private', 'everyone'],
          model: 'The standard was broken by one player’s behavior, so the consequence belongs to him, the same as for anyone. If others also laughed, I will talk to them about the standard too. Punishing the whole team would be unfair to the ones who did nothing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A private word to the star',
          kind: 'write',
          prompt: 'Write what you would say to Marcus after practice. Name the standard, say what you saw, say what you expect and by when, and end with a question.',
          starter: 'You always disrespect your teammates and you have an attitude problem.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Names what you saw or heard', uses: '\\bI (saw|noticed|heard|watched)\\b', flags: 'i' },
            { name: 'Says what you expect and by when', uses: '\\b(by|before|at the next|tomorrow|next practice|this week)\\b', flags: 'i' },
            { name: 'Ends with a question', uses: '\\?\\s*$' },
            { name: 'No “always / never” or “attitude”', lacks: '\\b(always|never|attitude)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the standard in “we” language, then “I saw …” and the exact behavior.',
            'Say what repair looks like: for example, talk to the sophomore before the next practice.',
            'Finish with a real question, such as “What was going on for you?”',
          ],
          solution: 'Marcus, our standard is that we encourage each other after mistakes. I saw you laugh at Jaylen’s missed pass on Tuesday and again today when he fumbled the drill. I expect you to speak to him before the next practice and encourage him when he errs. If it happens again, the consequence we agreed on applies, the same as for everyone. What was going on for you in those moments?',
          review: 'A good private word names the standard, describes the behavior without labels, says what is expected and by when, mentions the agreed consequence calmly, and ends with a question so it is a conversation.',
          after: 'Notice there is no yelling in it and no labels. It is firm because it is specific. That is what a star can actually hear.',
        },
      },
    ],
    recap: [
      'Use one response ladder for everyone: private word, repair, agreed consequence, log, then your athletic director.',
      'Never punish the whole team for one player, and never exempt the star.',
      'Fix a clique by changing the system: random groups, one team channel with an adult, shared duties.',
      'A bullying captain is separate talks, the agreed consequence, and a boss who hears it from you first.',
    ],
    words: [
      { term: 'response ladder', means: 'a fixed series of steps a coach takes for every standard broken, the same for the star and the sub' },
      { term: 'clique', means: 'a friend group that shuts others out of team life' },
      { term: 'collective punishment', means: 'punishing a whole group for one person’s behavior, which usually hurts the people who did nothing wrong' },
      { term: 'behavior log', means: 'a short written record of dates, behaviors and what the coach said, kept for patterns' },
      { term: 'captain’s duties', means: 'the written list of what a captain does and does not do, used to hold the role to a standard' },
    ],
    homework: {
      deed: 'Write a response ladder and a captain job description for a real team',
      how: '1. Pick a team, club or group you know. 2. Write your own five-step response ladder for a broken standard. 3. Write a captain job description with three things a captain does and two things a captain may not do. 4. Show both to one member and ask which step they would find hardest to follow. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'coach302-6',
    title: 'Hazing and grooming: harder cases',
    minutes: 14,
    goals: [
      'Test a blurry tradition against red zones and replace it with a shared one',
      'Apply digital contact rules and answer a private message the right way',
      'Run the first hour after a concern in order and write a note that holds up',
    ],
    steps: [
      {
        say: 'This lesson is serious again. If any of it touches something real for you, talk to someone you trust. I am glad to listen after class.',
        board: {
          title: 'Lesson 6: Harder Cases',
          lines: [
            'Blurry traditions and red zones',
            'Digital contact: where grooming often starts',
            'The first hour after a concern',
            'A note that holds up later',
          ],
        },
      },
      { say: 'Unit 1 gave you three questions about a tradition. Real cases rarely look like singing in a cafeteria. They come with a smile and a history.' },
      { say: 'Here is one. Rookies must pay for a veterans’ dinner each season, about twenty-five dollars each, “because we all did.” Run the three questions on it.' },
      { say: 'Only the new ones do it, saying no would cost them, and a parent would be upset to hear of it. Three failed answers. It needs to change.' },
      {
        say: 'Add a faster test. If a tradition touches any red zone, stop and ask your athletic director before it happens.',
        board: {
          title: 'Red zones in any tradition',
          lines: [
            'Alcohol or drugs, or pressure to take them',
            'Nudity, touching or being tied up or blindfolded',
            'Lost sleep, lost food or lost water',
            'Money or favors from new members only',
            'Secrecy: “do not tell the coach”',
          ],
        },
      },
      {
        check: {
          ask: 'Which tradition can a coach keep as it is?',
          replies: [
            'Freshmen carry seniors’ bags all season',
            'Rookies stay overnight in the gym and cannot tell anyone',
            'The whole team, seniors to freshmen, spends a Saturday on a service project',
            'Rookies buy the veterans’ pregame food',
          ],
          right: 2,
          why: 'Everyone takes part equally and no one is singled out. The others each have new players only, a cost, or secrecy, which are the signs of hazing.',
        },
      },
      { say: 'Now digital contact. Many cases begin on a phone: direct messages, social media, game chats and apps where messages disappear.' },
      {
        say: 'Most good policies say the same few things. Check what your own league or school requires, and follow whichever rule is stricter.',
        board: {
          title: 'Digital rules that protect everyone',
          lines: [
            'Group chats, with at least two adults in them',
            'Parents can see the channel and who is in it',
            'Messages stay on practice, games and logistics',
            'No private direct messages with a minor',
            'No disappearing-message apps for team business',
          ],
        },
      },
      {
        check: {
          ask: 'A 16-year-old player messages you privately: “Can I ask you something personal?” What is the best reply?',
          replies: [
            'Say yes right away, since she trusts you enough to ask',
            'Ignore it and say nothing at practice',
            'Say you can talk at practice with others around, and tell your AD',
            'Delete it so no one sees it',
          ],
          right: 2,
          why: 'Keep the care and change the setting: observable, not private. Telling your AD protects her and you. Deleting it destroys a record you may need.',
        },
      },
      { say: 'Grooming is not always sexual at the start. Watch for a pattern: special treatment, gifts, secrets, time alone, then small tests of boundaries.' },
      { say: 'One signal is not proof. A pattern is a reason to report. You are not accusing anyone. You are handing a worry to people trained to look.' },
      { say: 'If the person is a colleague you like, the rule does not change. Gossiping about it, or warning them, can put a child at risk and can be retaliation.' },
      { say: 'Peers can groom or harass each other too. A teammate’s unwanted photos or pressure are your business, and your report, as much as an adult’s.' },
      {
        say: 'When a concern or disclosure reaches you, do these things in this order.',
        board: {
          title: 'The first hour',
          lines: [
            '1. Make the athlete safe now; call 911 if there is danger',
            '2. Listen. Do not question or lead. No promised secrets.',
            '3. Write the exact words, date and time',
            '4. Report to the authorities your policy and state name',
            '5. Tell your AD; share with no one else',
          ],
        },
      },
      {
        lab: {
          title: 'Jasper’s case, in order',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a case that is not clear-cut. Work it through in the order you just learned.',
          steps: [
            {
              do: 'Read Jasper’s note',
              see: 'Lena, 14, tells you an assistant coach asked for her phone number and said, “Let’s keep our chats just between us.” You have seen him give her rides home twice this month.',
            },
            {
              do: 'Choose your first response',
              ask: 'What do you do while she is talking?',
              replies: [
                'Promise to keep it secret so she keeps trusting you',
                'Ask a list of detailed questions to find out whether it is true',
                'Stay calm, thank her, say you are glad she told you, and explain you will get help for her',
              ],
              right: 2,
              why: 'Listen without leading, never promise secrecy, and be honest about what happens next. Detailed questioning belongs to trained investigators.',
            },
            {
              do: 'Decide who to tell',
              ask: 'Who do you tell, and when?',
              replies: [
                'The assistant first, to hear his side',
                'Wait for a second incident to be sure',
                'Your athletic director and the authorities your policy and state law name, the same day',
              ],
              right: 2,
              why: 'You report suspicion, not proof, and the same day. Going to the assistant first can put Lena at risk and may let evidence disappear.',
            },
            {
              do: 'Read Jasper’s note',
              see: 'Jasper writes: “Tuesday, 6:10 p.m. Lena said, ‘He asked for my number and said let’s keep our chats between us.’ I thanked her. I reported to AD Ruiz at 7:00 p.m.” No guesses, no labels.',
            },
            {
              do: 'Plan the next days',
              ask: 'What do you say to the assistant?',
              replies: [
                'Warn him quietly so he can explain himself',
                'Nothing about the report: your AD and investigators decide about contact and next steps',
                'Ask other players whether they saw anything',
              ],
              right: 1,
              why: 'You are a reporter, not an investigator. Questioning players or tipping off the person can harm the case and the athletes.',
            },
          ],
          record: 'In your own words: why do you report the same day instead of waiting to be sure?',
          after: 'The note is short and fair. It records what she said and what you did, which is exactly what a trained investigator needs.',
        },
      },
      {
        explain: {
          ask: 'A new volunteer says private texts with a 15-year-old player are fine because they are only about practice. Explain the problem and the fix.',
          look: ['group', 'parent', 'observable', 'policy', 'private'],
          model: 'Even innocent messages are private, and private contact with a minor is exactly what safeguarding rules avoid. Use a group chat with another adult and parents able to see it, so contact stays observable and no one can misread it later.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A second factual note',
          kind: 'write',
          prompt: 'Tessa, 15, tells you today that an older teammate sent her a photo she did not want and said, “Delete this.” Write your factual note: when, her words in quotes, what you did, and nothing you cannot know.',
          starter: 'Tessa is obviously being harassed by a creep, and I am sure he did it on purpose.',
          tests: [
            { name: 'About 30 to 120 words', words: [30, 120] },
            { name: 'Gives a day or time', uses: '\\b(today|yesterday|tonight|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|\\d{1,2}:\\d{2}|\\d{1,2} ?(am|pm))\\b', flags: 'i' },
            { name: 'Quotes her words', uses: '[“"][^”"]{3,}[”"]' },
            { name: 'Says what you did', uses: '\\b(reported|told|called|thanked|emailed)\\b', flags: 'i' },
            { name: 'No guesses or labels', lacks: '\\b(obviously|clearly|probably|creep|pervert|liar|lying|sure he)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the day or time and who told you.',
            'Put her exact words in quotation marks, then what you did, with the time.',
            'Cut every guess and name-calling word. Record only what you saw and heard.',
          ],
          solution: 'On Wednesday at 4:15 p.m., Tessa told me, “A senior on the team texted me a photo I did not want. He said, ‘Delete this.’” She was upset. I thanked her and told her I would take it to the athletic director today. I did not question her further. I reported to AD Ruiz at 5:00 p.m. and wrote this note the same day.',
          review: 'A good note gives the date and time, who spoke, the exact words in quotes, and what the coach did. It leaves out guesses and labels. The note records; investigators decide.',
          after: 'Plain and fair again. Writing notes this way is a habit. The first time you need one, you will not have time to learn it.',
        },
      },
    ],
    recap: [
      'Test a tradition with the three questions, then the red zones: alcohol, nudity, lost sleep, money from new members only, secrecy.',
      'Keep contact observable and interruptible online too: group chats with two adults, parents able to see.',
      'First hour: safe, listen, write exact words, report the same day, tell only your AD.',
      'A reporter does not investigate or warn. Write what you know and stop there.',
    ],
    words: [
      { term: 'red zone', means: 'an element, such as alcohol, nudity or secrecy, that makes any tradition one to stop and report' },
      { term: 'disclosure', means: 'a child or athlete telling an adult that something harmful happened or is happening' },
      { term: 'boundary testing', means: 'small steps by an adult, like a joke, a touch or a private chat, to see what a young person will allow' },
      { term: 'tipping off', means: 'warning the person who is the subject of a report, which can endanger a child or spoil an investigation' },
      { term: 'safeguarding', means: 'rules and habits that protect children and athletes from harm' },
    ],
    homework: {
      deed: 'Build a contact card: who you report to, plus your digital contact rules',
      how: '1. Find the abuse-reporting rules of a school, club or league you know. 2. On one card write: who to call the same day, the number for your local child protective services or police non-emergency line, and the national Childhelp hotline, 1-800-422-4453. 3. Add your four digital contact rules. 4. Keep the card where you would find it fast. 15 minutes.',
      link: 'https://www.childhelp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'coach302-7',
    title: 'Concussion, heat and cardiac cases under pressure',
    minutes: 14,
    goals: [
      'Run a five-step sideline card and work the return-to-play ladder by the calendar',
      'Use a weight-loss percentage to judge dehydration',
      'Choose the right call fast in mixed concussion, heat and cardiac cases',
    ],
    steps: [
      {
        say: 'In unit 1 you learned the rules. Today you use them fast, when the facts are messy and everyone is watching you.',
        board: {
          title: 'Lesson 7: Calls Under Pressure',
          lines: [
            'A sideline card you can follow when rattled',
            'The ladder, counted in days',
            'Heat: fluid math and the 2% line',
            'Four emergencies, four calls',
          ],
        },
      },
      { say: 'People freeze when stakes are high, and then do whatever is easiest. A card in your pocket beats memory every time. Make yours short.' },
      { say: 'Make it a habit to carry it. A card in your gear bag does nothing if it is in your car. Put one there, and one in your phone notes.' },
      {
        say: 'Here is a five-step sideline card for a head injury. Copy it into your notes and make it your own.',
        board: {
          title: 'A head-injury sideline card',
          lines: [
            '1. Remove him from play now; no return today',
            '2. Watch him; call 911 for any red flag',
            '3. Tell his parent and your AD the same day',
            '4. A health professional evaluates him',
            '5. Rest, then the ladder, then written clearance',
          ],
        },
      },
      {
        check: {
          ask: 'A player seems fine after a hit, but at halftime says his head hurts and he feels foggy. What now?',
          replies: [
            'Let him play the second half and watch him',
            'Remove him, no return today, tell his parent, and get him evaluated',
            'Give him two pain relievers and see if it clears',
            'Ask him to run a lap and return if he can do it',
          ],
          right: 1,
          why: 'Symptoms can show up late. Any symptom means he is out for the day and is checked by a health professional. A coach never tests him with a lap.',
        },
      },
      { say: 'The ladder is a gate, not a countdown. Each step takes at least a day with no symptoms. A symptom sends him back one step.' },
      {
        solve: {
          title: 'The ladder on a calendar',
          prompt: 'A clinician clears a player to begin the return-to-play steps, and Step 1 starts on Monday. Each of Steps 1 to 5 takes one day with no symptoms. Step 6 is the first game. What is the earliest day he can play in a game?',
          answer: 'Saturday',
          accept: ['Sat', 'saturday', 'Saturday.'],
          hints: [
            'Step 1 is Monday. Step 2 is the next day.',
            'Count the days: Monday 1, Tuesday 2, Wednesday 3 …',
            'Step 6 is the sixth day, which is Saturday. Any symptom pushes it later.',
          ],
          solution: 'Monday is Step 1, Tuesday Step 2, Wednesday Step 3, Thursday Step 4, Friday Step 5, Saturday Step 6, the first game. That is the earliest day. Any symptom sends him back a step, and your state law and his clinician set the final clearance.',
          after: 'Earliest is not guaranteed. A big game on Friday does not move the ladder, and no one gets to tell the player otherwise.',
        },
      },
      { say: 'Why the ladder matters: a second hit before the brain has healed can be far more dangerous than the first. Rushing back is the real risk.' },
      { say: 'Now heat. Many athletic trainers weigh players before and after hot practices and keep a log. You can do the same with a bathroom scale.' },
      {
        say: 'Here is the math. A loss of about two percent of body weight or more means a player is dehydrated, and it affects how he moves and thinks.',
        board: {
          title: 'Heat-day numbers',
          lines: [
            '% lost = (weight lost ÷ starting weight) × 100',
            '2% or more lost: he is dehydrated; rest, cool, fluids',
            'Fluids any time; never withheld as punishment',
            'Build up practice over 10 to 14 days in the heat',
            'Your state sets its own WBGT limits: look them up',
          ],
        },
      },
      {
        solve: {
          title: 'Weigh-in math',
          prompt: 'A player weighs 150 pounds before practice and 146 pounds after. What percent of his body weight did he lose? Round to one decimal.',
          answer: 2.7,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['2.7%', '2.67'],
          hints: [
            'Weight lost = 150 − 146 = 4 pounds.',
            'Divide the weight lost by the starting weight: 4 ÷ 150.',
            '4 ÷ 150 = 0.0267. Multiply by 100 to get a percent: about 2.7%.',
          ],
          solution: 'He lost 150 − 146 = 4 pounds. 4 ÷ 150 = 0.0267. × 100 = 2.67%, about 2.7%. That is over the two percent line, so he is dehydrated and should be cooled and rehydrated before he goes back to hard work.',
          after: 'A scale and a notebook turn a hunch into a number. Keep the log; a trend over a week tells you more than one day.',
        },
      },
      {
        check: {
          ask: 'Which sign at a hot practice means call 911 and cool him at once?',
          replies: [
            'Heavy sweating and thirst',
            'A cramp in one calf',
            'A headache that eases in the shade',
            'Confusion and stumbling, or collapse',
          ],
          right: 3,
          why: 'Confusion or collapse in the heat points to heat stroke. The other signs are heat illness to treat by stopping play, but thinking clearly means it is not yet stroke.',
        },
      },
      { say: 'A trap: a forehead or ear thermometer reads “fine.” Those readings are unreliable in heat stroke. Trained staff use a rectal temperature.' },
      { say: 'Cooling beats everything else. Ice-cold water in a tub or tarp works best, and ice towels on the neck, armpits and groin help while you wait.' },
      { say: 'So you decide by behavior. Confused or collapsed in the heat is heat stroke: call 911, then cool at once with cold water. Do not wait for a number.' },
      {
        say: 'The other emergency that cannot wait is sudden cardiac arrest. Learn this board, then take a real CPR class.',
        board: {
          title: 'Sudden cardiac arrest: first minutes',
          lines: [
            'Unresponsive and not breathing normally: call 911',
            'Hard and fast: 100 to 120 compressions a minute',
            'Teens and adults: push about 2 inches deep',
            'Use the AED the moment it arrives; follow its voice',
            'Do not stop until EMS takes over',
          ],
        },
      },
      {
        lab: {
          title: 'Four calls in four minutes',
          at: 0,
          intro: 'Come to the demonstration table. Four cases are laid out in cards. For each, decide the call before the minute is up.',
          steps: [
            {
              do: 'Turn over the first card',
              ask: 'A volleyball player collides with a teammate, is not knocked out, but is foggy and has a headache. What do you do?',
              replies: [
                'Sit her out a few minutes, then let her return',
                'Remove her, no return today, tell her parent, and send her for evaluation',
                'Have her take a sports drink and rejoin',
              ],
              right: 1,
              why: 'Foggy and headache after a collision means a possible concussion. When in doubt, she is out for the day and a health professional decides the rest.',
            },
            {
              do: 'Turn over the second card',
              ask: 'It is hot and humid. A runner stumbles and collapses, confused, and cannot answer simple questions. What first?',
              replies: [
                'Call 911 and cool him at once with cold water',
                'Carry him to your car and drive him to the hospital',
                'Give him water and wait five minutes',
              ],
              right: 0,
              why: 'Confused and collapsed in the heat is heat stroke. Cool first, transport second, and the call to 911 starts the clock.',
            },
            {
              do: 'Turn over the third card',
              ask: 'A basketball player collapses and does not respond or breathe normally. What is your action?',
              replies: [
                'Wait for him to wake up, then ask what happened',
                'Call 911, start hard fast chest compressions, and send for the AED',
                'Move him to the sideline and give him water',
              ],
              right: 1,
              why: 'Not responding and not breathing normally is cardiac arrest. Every minute without compressions and a shock lowers the chance of survival.',
            },
            {
              do: 'Turn over the fourth card',
              ask: 'A parent hands you a note: “Okay to play,” signed by no one you know, with no date. Her son had a head injury. What do you do?',
              replies: [
                'Accept it; she is his parent and knows best',
                'Ask the athlete to promise he has no symptoms',
                'Keep him out until written clearance from an authorized provider is on file',
              ],
              right: 2,
              why: 'Most states require written clearance from an authorized health professional. An unsigned note is not clearance, and you can be kind about saying so.',
            },
          ],
          record: 'In your own words: which of the four would have been hardest to decide, and why?',
          after: 'Two of those cases are won or lost in the first minute. The calm you will have is the calm you practiced.',
        },
      },
      {
        note: {
          prompt: 'Write your own sideline card in your words: the first five things you will do when an athlete is hurt in practice.',
          example: 'Stop play. Check if she answers. Call 911 if she doesn’t. Get the AED. Call her parent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A short card beats memory under pressure: remove, watch, tell parent and AD, evaluate, rest, then the ladder.',
      'The ladder is a gate. Each step needs a symptom-free day, and any symptom sends him back a step.',
      'Weight lost divided by starting weight: two percent or more means dehydrated.',
      'Confusion or collapse in the heat, or no normal breathing, is a call to 911 and an immediate response.',
    ],
    words: [
      { term: 'sideline card', means: 'a short written list of steps a coach follows when an athlete is hurt' },
      { term: 'return-to-play ladder', means: 'six gradual steps of activity after a concussion, each needing at least a day without symptoms' },
      { term: 'dehydration', means: 'too little body water; a loss of about 2% of body weight or more in exercise is a sign' },
      { term: 'written clearance', means: 'a signed note from an authorized health professional that an athlete may return to play' },
      { term: 'sudden cardiac arrest', means: 'the heart suddenly stops pumping; the person is unresponsive and not breathing normally' },
    ],
    homework: {
      deed: 'Make a sideline card and an equipment check for one practice you know',
      how: '1. Write your five-step sideline card on one index card or phone note. 2. For one real practice location, note where the first aid kit, water and a phone with signal are. 3. Look up your state’s youth concussion rule and write down who gives the written clearance. 4. Photograph the card and the notes. 25 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'coach302-8',
    title: 'Hard conversations with parents, officials and bosses',
    minutes: 12,
    goals: [
      'Explain playing time with criteria instead of comparisons',
      'Handle a heated parent in person and know when to end the meeting',
      'Update an athletic director before a surprise arrives',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the meeting and the email. Here we practice the hard moments live, when someone is upset and you have no script.',
        board: {
          title: 'Lesson 8: Hard Conversations',
          lines: [
            'Playing time: criteria, not comparisons',
            'The heated parent in person',
            'Officials: a question, not an accusation',
            'Your boss: no surprises',
          ],
        },
      },
      { say: 'Start with playing time. “I play the best players” explains nothing. A good answer names a criterion the parent could watch for themselves.' },
      {
        say: 'Choose three or four criteria before the season, put them in writing, and tell everyone. Then every decision can point back to them.',
        board: {
          title: 'Playing-time criteria',
          lines: [
            'Attendance and effort at practice',
            'Skills on a short list you can show',
            'Coachability: tries the corrections',
            'Role: what the team needs in this game',
            'Feedback to every player, in person, midseason',
          ],
        },
      },
      { say: 'Say the criterion, then the next step: “Ben’s serve lands half the time. At seven of ten, he plays more.” Never say “Ben is worse than Sam.”' },
      {
        check: {
          ask: 'A parent asks why her daughter is not starting. Which answer follows the criteria approach?',
          replies: [
            'The other girls are simply better right now',
            'I cannot talk about playing time',
            'She sits because she is slower than Kaya',
            'Her defensive footwork is the gap. I will show her a drill to close it.',
          ],
          right: 3,
          why: 'It names a skill, gives a path and does not compare her to anyone. Refusing to talk breeds suspicion, and comparing hurts two families at once.',
        },
      },
      { say: 'Now the heated parent in person. You will not win by arguing. Listen until you can say back what he feels, then say what you can do.' },
      {
        say: 'Here is a script for a live moment. It is short on purpose. Under stress, short is what you can actually do.',
        board: {
          title: 'The heated parent, in person',
          lines: [
            '1. Stay calm. Lower your voice, not your standards',
            '2. Listen; say it back: “You feel he is not getting a chance”',
            '3. Say what you can do, and set a time to talk',
            '4. Threats, yelling or touching: end the meeting',
            '5. Tell your AD the same day',
          ],
        },
      },
      { say: 'Ending a meeting is allowed. “I want to help, and I cannot do that while we are shouting. Let us talk tomorrow with Ms. Ruiz.” Then leave, politely.' },
      {
        check: {
          ask: 'A parent leans in, shouts, and jabs a finger at your chest. What do you do?',
          replies: [
            'Shout back so he knows you will not be pushed around',
            'Say you cannot help while he is shouting, end the meeting, and tell your AD that day',
            'Apologize and promise his son will start',
          ],
          right: 1,
          why: 'Calmly end it and report it. A promise made under pressure breaks your criteria, and a shouting match makes things worse and risks your job.',
        },
      },
      { say: 'With officials, you want a clear answer and a credible team. Ask one calm question at a stoppage, then coach the next play.' },
      { say: 'For a real problem, like a repeated rule error or unsafe play, write down the time and the play and send it through your AD or league later.' },
      { say: 'Practice this with a friend. Say your first sentence aloud, because the first sentence is the one you will lose under stress.' },
      { say: 'Your boss. Give your athletic director a short update before there is a problem. A message that begins with news is nearly always welcomed.' },
      {
        say: 'A three-line update is enough. What happened, what you did, what you need from them. Send it the same day.',
        board: {
          title: 'The three-line update to your AD',
          lines: [
            'What happened: one or two plain facts',
            'What I did: the step I took and when',
            'What I need: a decision, a witness, or nothing',
            'Facts only; no guesses about people',
            'Keep a copy',
          ],
        },
      },
      {
        lab: {
          title: 'Three conversations',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has three conversations from last season. For each, choose the response you can stand behind.',
          steps: [
            {
              do: 'Read the first conversation',
              ask: 'A father says, “My son works harder than anyone and sits. Explain.” Where do you start?',
              replies: [
                'Tell him you do not discuss other players, and leave',
                'Agree he works hard, name one thing to grow in, and offer a time to meet',
                'Say the starters are better',
              ],
              right: 1,
              why: 'Agree with what is true, name one concrete gap, and move the talk to a time. Refusing or comparing leaves him angry and with nothing to work on.',
            },
            {
              do: 'Read the second conversation',
              ask: 'During a close game your assistant yells at the referee, who warns him. What do you do right then?',
              replies: [
                'Join in so the officials know you are united',
                'Bring him to the bench, apologize to the official at a stoppage, talk to him after',
                'Say nothing and let him continue',
              ],
              right: 1,
              why: 'Your assistant’s behavior is yours to fix. A quick calm apology saves your credibility, and the private talk after the game fixes the cause.',
            },
            {
              do: 'Read the third conversation',
              ask: 'A team’s volunteer scorer says another parent is posting angry things about you online. What is your first step?',
              replies: [
                'Reply publicly with your side',
                'Screenshot it, do not reply, and tell your AD',
                'Block the family and say nothing',
              ],
              right: 1,
              why: 'Keep the evidence, stay out of the fight and let your AD know. A public reply escalates, and silence leaves your boss to hear of it from someone else.',
            },
          ],
          record: 'In your own words: which of these would you rehearse first, and what would you say?',
          after: 'Conversations like these are why we rehearse. You will say the first sentence better if you have said it aloud before.',
        },
      },
      {
        explain: {
          ask: 'Explain why you give a parent a skill and a path instead of saying another player is better.',
          look: ['skill', 'criteria', 'path', 'compare', 'improve'],
          model: 'A skill and a path gives the player something to work on, and it does not insult another family. Comparing him to a teammate makes the parent defend his son and shuts down the talk. Criteria are the same for everyone, which is what makes them fair.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The playing-time paragraph',
          kind: 'write',
          prompt: 'Write the playing-time paragraph of your parent letter: three criteria, a promise of feedback, and a plain statement that equal time is not guaranteed unless your league requires it.',
          starter: 'The best players play. Do not ask me about it.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Names practice or attendance', uses: '\\b(practice|attendance|effort)\\b', flags: 'i' },
            { name: 'Names a skill', uses: '\\b(skill|skills|footwork|serve|passing|shooting|defense|technique)\\b', flags: 'i' },
            { name: 'Promises feedback or a meeting', uses: '\\b(feedback|meet|meeting|talk)\\b', flags: 'i' },
            { name: 'Says time is not guaranteed', uses: '\\b(cannot|can’t|can\'t|not) (promise|guarantee)\\w*|\\bnot guaranteed\\b', flags: 'i' },
            { name: 'No comparing players', lacks: '\\b(better than|worse than|weaker|stronger than)\\b', flags: 'i' },
          ],
          hints: [
            'List three criteria: for example attendance and effort, a short skill list, and coachability.',
            'Say you will give each player feedback and welcome a meeting.',
            'Add one honest sentence: playing time cannot be promised, though each player will get a fair chance.',
          ],
          solution: 'Playing time is based on three things: attendance and effort at practice, the skills on our short list, and how well a player tries the corrections we give. I cannot promise equal minutes, but every player gets feedback from me at midseason and can ask for a meeting any time. If your child wants to play more, bring me a question, and I will show you which skill to work on and how we will check it.',
          review: 'A good paragraph names specific, observable criteria, promises feedback and a way to ask, says honestly that equal time is not guaranteed, and never compares one player with another.',
          after: 'That paragraph will answer half your emails before they are written. It is worth the ten minutes it takes.',
        },
      },
    ],
    recap: [
      'Explain playing time with written criteria and a path. Never compare one player with another.',
      'With a heated parent: calm, listen, say it back, say what you can do, and end the meeting if it turns into threats.',
      'With officials, ask one calm question and coach on. Real concerns go through your athletic director.',
      'Tell your boss first: what happened, what you did, what you need.',
    ],
    words: [
      { term: 'playing-time criteria', means: 'written, observable reasons a coach uses to decide who plays and for how long' },
      { term: 'path', means: 'the next concrete step a player can take to earn more responsibility' },
      { term: 'active listening', means: 'saying back what you heard so the other person knows you understood' },
      { term: 'escalation', means: 'passing a concern to someone with more authority, such as the athletic director' },
      { term: 'status update', means: 'a short message that tells a boss what happened, what you did and what you need' },
    ],
    homework: {
      deed: 'Rehearse three hard conversations aloud and record yourself on your phone',
      how: '1. Write one opening sentence each for: a parent asking about playing time, a parent shouting after a loss, and an official who made a call you disagree with. 2. Say each aloud and record it on your phone. 3. Listen back and fix one thing in each: tone, a label, a comparison. 4. Keep the best take of each. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'coach302-9',
    title: 'Your first week at a new club',
    minutes: 13,
    goals: [
      'List the checks, trainings and forms a coach finishes before working alone with athletes',
      'Keep a player file private and know what must be within reach at practice',
      'Write a short status email to a club director',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now we work like a paid coach. Today you start as the assistant coach of a 12U recreational basketball club.',
        board: {
          title: 'Lesson 9: Your First Week',
          lines: [
            'The checklist you finish first',
            'Background check and trainings',
            'Player files: what is in them, who sees them',
            'The status email to your director',
          ],
        },
      },
      { say: 'Ms. Okoro, the club director, sends a welcome email. Practice starts Monday. Under it is a list of things to finish. Most new coaches skim it. Do not.' },
      { say: 'The list feels like red tape, but it is the program’s safety system. Directors notice who finishes it first, and parents are right to ask.' },
      {
        say: 'Here is the usual first-week checklist. Your club’s may differ, so read it closely and ask about anything missing.',
        board: {
          title: 'First-week checklist',
          lines: [
            'Background check, with your consent and ID',
            'Abuse-prevention training, often a short online course',
            'Concussion course; many states require one: check yours',
            'First aid, CPR and AED class (Red Cross or Heart Assoc.)',
            'Sign the code of conduct and the emergency plan',
          ],
        },
      },
      { say: 'Background checks are common wherever adults work with minors. Answer every question honestly. A false answer is a bigger problem than most records.' },
      { say: 'Training is cheap insurance. The CDC offers a free online concussion course. CPR and AED cards from the Red Cross or the AHA last two years.' },
      {
        check: {
          ask: 'Practice starts Monday. Your background check is still pending. May you coach a group alone?',
          replies: [
            'Yes, because you have never had any trouble',
            'Yes, as long as a parent signs a note allowing it',
            'No, follow the club’s rule: wait for clearance and do not work alone',
            'Yes, because you finished the training',
          ],
          right: 2,
          why: 'A pending check is not a cleared one. Ask the director how to help in the meantime, usually beside an already-cleared adult.',
        },
      },
      { say: 'Next, files. The club gives you a roster with parents’ numbers and medical notes. Treat it like a wallet: close, careful and yours to protect.' },
      {
        say: 'A good player file holds a few things. Some clubs add more, and a school may require a physical.',
        board: {
          title: 'What a player file holds',
          lines: [
            'Two emergency contacts with working phone numbers',
            'Allergies, asthma and other conditions to know about',
            'Written permission for any medicine at practice',
            'Consent to treat in an emergency; photo permission',
            'Physical exam form, if the league requires it',
          ],
        },
      },
      { say: 'Privacy matters. Share a medical note only with people who must act on it: you, the head coach, a trainer or EMS. Never other parents.' },
      { say: 'Laws like FERPA can cover school records, so follow your school’s rules. In a club the rule is simple: if you need not act on it, do not repeat it.' },
      {
        check: {
          ask: 'A player has asthma and an inhaler. Where should it be, and what do you need on file?',
          replies: [
            'In his locker, and nothing on file',
            'Within reach at practice, with the parent’s written permission and the plan on file',
            'In your car, and the player decides when to use it',
            'With a teammate who has agreed to hold it',
          ],
          right: 1,
          why: 'In an attack, seconds matter and a locker is too far. Written permission and a plan tell everyone what to do and protect you.',
        },
      },
      { say: 'The code of conduct is a promise. Read it for rides, gifts, social media, alcohol, touch and reporting. If a line is unclear, ask now, in writing.' },
      {
        say: 'Last, tell the director where you stand. A short email on Friday avoids a Monday surprise. Keep it to five lines.',
        board: {
          title: 'A first-week status email',
          lines: [
            'Done: what you finished and the dates',
            'Pending: what is waiting and when you expect it',
            'Question: one thing you need to understand',
            'Offer: where you can help before Monday',
            'Thanks, and your phone number',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the first-week pile',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a folder of papers that arrived on your first day. Sort them the way a careful coach would.',
          steps: [
            {
              do: 'Open the folder',
              see: 'Inside: a background-check consent, the code of conduct, a CPR class flyer, a roster with medical notes, a travel permission slip, and an email from a parent asking for “a quick ride home.”',
            },
            {
              do: 'Pick what comes first',
              ask: 'Which items must be finished before you work alone with athletes?',
              replies: [
                'The CPR flyer and the permission slip',
                'The background check and the code of conduct, plus your required trainings',
                'Only the code of conduct',
              ],
              right: 1,
              why: 'Clearance, a signed promise to follow the rules, and training come first. Slips and flyers matter, but they are not what makes you safe with children.',
            },
            {
              do: 'Read a medical note',
              ask: 'The roster says Dev has a peanut allergy and an EpiPen. What do you do?',
              replies: [
                'Mention it to the team so everyone is careful',
                'Confirm where the EpiPen is and what to do, and keep the note private',
                'Nothing; the parent will handle it',
              ],
              right: 1,
              why: 'Know where the medicine is and what the plan is before practice. Share the note only with the people who must act on it.',
            },
            {
              do: 'Answer the parent’s ride request',
              ask: 'The code says no rides alone with a player. What do you tell the parent?',
              replies: [
                'Say yes this once, since you know the family',
                'Ignore the message',
                'Say kindly that club rules do not allow it, and suggest a carpool with another parent',
              ],
              right: 2,
              why: 'A friendly no with an alternative protects the child and you. “Just this once” is how a rule stops being a rule.',
            },
          ],
          record: 'In your own words: why does the club want checks and training done before the first practice?',
          after: 'Notice that none of this is about basketball. The paperwork is how a club proves it takes your athletes’ safety seriously.',
        },
      },
      {
        note: {
          prompt: 'Write down three things you want a parent to know you completed before you ever coach their child.',
          example: 'Background check cleared. Concussion course done. CPR and AED card current.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The Friday status email',
          kind: 'write',
          prompt: 'Write your Friday email to Ms. Okoro. Say what is done, what is still pending, ask one question about the forms, and thank her.',
          starter: 'Hi. I think I got everything.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Says what is done', uses: '\\b(completed|finished|done|signed|passed|cleared)\\b', flags: 'i' },
            { name: 'Names a check or training', uses: '\\b(background check|CPR|first aid|AED|concussion|code of conduct)\\b', flags: 'i' },
            { name: 'Says what is pending', uses: '\\b(pending|waiting|still|will finish|not yet)\\b', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Thanks her', uses: '\\bthank', flags: 'i' },
          ],
          hints: [
            'Start with the finished items and their dates. Name them.',
            'Then say what is still pending and when you expect it.',
            'Ask one specific question and end with thanks.',
          ],
          solution: 'Hi Ms. Okoro. I have signed the code of conduct and finished the concussion course this week. My CPR and AED class is booked for Saturday, and my background check is still pending. Until it clears, I will only help when another cleared coach is present. One question: where should I keep the roster and medical notes during practice? Thank you for the clear checklist. I am looking forward to Monday.',
          review: 'A good status email lists what is done with specifics, says plainly what is pending and what the coach will do meanwhile, asks one real question, and is short and polite.',
          after: 'Short, honest and specific. A director who gets an email like that on Friday stops worrying about Monday.',
        },
      },
    ],
    recap: [
      'Finish the checklist first: background check, abuse-prevention and concussion training, first aid with CPR and AED, and the signed code of conduct.',
      'A pending check is not a cleared check. Do not work alone with athletes until the club says you may.',
      'Player files hold contacts, conditions and permissions. Keep them within reach at practice and private from everyone who need not act.',
      'Tell the director where you stand in a short, honest email.',
    ],
    words: [
      { term: 'background check', means: 'a records search, done with your consent, that a club may require before an adult works with minors' },
      { term: 'player file', means: 'the forms for each athlete, such as contacts, medical notes and permissions' },
      { term: 'consent to treat', means: 'a parent’s written permission for emergency medical care of a minor' },
      { term: 'FERPA', means: 'a U.S. law that protects the privacy of student education records' },
      { term: 'code of conduct', means: 'the written rules for how coaches and players behave, which each person signs' },
      { term: 'status email', means: 'a short message that says what is done, what is pending and what is needed' },
    ],
    homework: {
      deed: 'Make your first-week folder and find your state’s coach training rules',
      how: '1. Pick a club or school sport you could coach. 2. Look up its coach requirements, or those of your state’s high school association. 3. Write a checklist of the checks, trainings and forms with the date you would finish each. 4. Find out whether your state requires coaches to take a concussion course. 5. Save the checklist as a file. 25 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'coach302-10',
    title: 'Heat and storms: the go or no-go call',
    minutes: 13,
    goals: [
      'Use a forecast, a lightning rule and a state heat table to decide whether to hold practice',
      'Count the thirty-minute lightning wait from the last thunder',
      'Write a clear weather message to families',
    ],
    steps: [
      {
        say: 'The most common emergency a coach faces is the weather. A good decision is made from a table and a clock, not from a mood.',
        board: {
          title: 'Lesson 10: Go or No-Go',
          lines: [
            'Who may cancel, named in advance',
            'The tools: forecast, radar, WBGT, the state table',
            'Heat-day changes and the lightning rule',
            'The message to families',
          ],
        },
      },
      { say: 'Here is the case. It is Thursday at 3:30. Practice is at 4:00 on a grass field. The forecast says 91 degrees, muggy, with a chance of storms after 5.' },
      { say: 'First, authority. Name in advance who can cancel or change practice, often the athletic trainer or director. The next game never decides it.' },
      {
        say: 'Next, your tools. Know them before the season, not on the afternoon you need them.',
        board: {
          title: 'Your weather toolkit',
          lines: [
            'weather.gov hourly forecast and alerts for your zip code',
            'A radar loop to watch storms move toward you',
            'A lightning-detection alert, if your school has one',
            'A WBGT reading from your trainer or meter',
            'Your state association’s heat policy table',
          ],
        },
      },
      { say: 'Many state associations publish a table: a WBGT range, then what is allowed. Mid-range means more breaks, less gear. The top: no outdoor practice.' },
      { say: 'The numbers differ by state, and some states have none for youth leagues. Find yours, print it, and pin a copy to your gear bag.' },
      {
        say: 'On a hot day you can usually keep practice but change it. Here are the usual changes.',
        board: {
          title: 'Heat-day changes',
          lines: [
            'Shorter, lighter practice; shaded breaks every 15 to 20 min',
            'Water any time; ice towels ready',
            'Helmets and pads off where the sport allows',
            'Move to a cooler time or indoors',
            'Watch each athlete, not only the group',
          ],
        },
      },
      {
        check: {
          ask: 'The WBGT is in the highest category of your state’s table, and the team wants to practice anyway. What do you do?',
          replies: [
            'Hold a short practice with extra water',
            'Follow the table: no outdoor practice, even if the team wants to play',
            'Let the captains decide',
            'Practice with half the team',
          ],
          right: 1,
          why: 'The table exists so that no one decides this under pressure. Moving indoors or canceling is the rule, and a coach who follows it keeps athletes alive.',
        },
      },
      { say: 'Now lightning. If you can hear thunder, you are close enough to be struck. “The sun is out here” means nothing; lightning strikes miles ahead.' },
      {
        say: 'The rules are simple and the same everywhere. Print them and follow them every time.',
        board: {
          title: 'The lightning rules',
          lines: [
            'Thunder heard or lightning seen: stop and clear the field',
            'Go to a fully enclosed building or a hard-topped car',
            'Not under trees, dugouts, tents or pavilions',
            'Wait 30 minutes from the LAST thunder or lightning',
            'Any new thunder restarts the 30 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'The thirty-minute count',
          prompt: 'You clear the field. Thunder is heard at 4:50 PM, again at 5:05 PM, and the last thunder you hear is at 5:12 PM. What is the earliest time play can restart? Answer like 5:10.',
          answer: '5:42',
          accept: ['5:42 PM', '5:42pm', '5:42 p.m.'],
          hints: [
            'The count starts from the LAST thunder, 5:12.',
            'Add 30 minutes to 5:12.',
            '5:12 plus 30 minutes is 5:42, as long as no more thunder comes.',
          ],
          solution: 'Wait 30 minutes after the last thunder. 5:12 + 30 minutes = 5:42 PM. If thunder comes again at 5:30, the clock restarts and the earliest time moves to 6:00.',
          after: 'Put the person who watches the sky in your plan. If no one is named, everyone assumes someone else is.',
        },
      },
      {
        check: {
          ask: 'A parent says, “It is sunny here and the storm is miles away. Let them play.” What do you say?',
          replies: [
            'Fine, but only for ten minutes',
            'That rule is only for tournaments',
            'Thunder means we are in range. We wait 30 minutes after the last one.',
            'Ask the players to vote',
          ],
          right: 2,
          why: 'The rule does not depend on the sky overhead. Say it kindly, once, and keep the team in shelter.',
        },
      },
      { say: 'Write down the decision: the time, the reading, who decided and what changed. If a parent asks later, you have a calm answer instead of a memory.' },
      { say: 'Then tell the families early. A message sent at 3:00 beats a text at 3:55. Put the decision first, the reason in one sentence and the new plan after.' },
      {
        say: 'A good weather message is short enough to read on a phone in a parking lot.',
        board: {
          title: 'A weather message to families',
          lines: [
            'Subject line says it: “Thursday practice moved indoors”',
            'Decision first, then the reason in one sentence',
            'New time and place, or “canceled”',
            'What to bring: water bottle, indoor shoes',
            'Your name and a phone number for questions',
          ],
        },
      },
      {
        lab: {
          title: 'The Thursday practice',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has laid out Thursday’s forecast and readings. Make the calls one at a time.',
          steps: [
            {
              do: 'Read the 3:30 numbers',
              see: 'The trainer’s WBGT reading puts you in your state’s second-highest category. The radar shows storms 40 miles away, moving closer, due around 5:00. Players arrive at 3:45.',
            },
            {
              do: 'Make the first call',
              ask: 'What do you do about practice?',
              replies: [
                'Hold a full practice and end when the storm arrives',
                'Cancel the whole week',
                'Shorten and lighten it: no pads, shaded breaks, water, done well before the storm',
              ],
              right: 2,
              why: 'The second-highest category allows practice with changes. Shorten it, lighten it, and finish early, so the storm and the heat are not both on top of you.',
            },
            {
              do: 'Hear the thunder',
              ask: 'At 4:20 you hear thunder. What now?',
              replies: [
                'Finish the drill, then decide',
                'Clear everyone to the gym or a hard-topped car, and start the 30-minute count',
                'Move the team under the nearest tree',
              ],
              right: 1,
              why: 'Thunder ends practice at once. Trees are among the most dangerous places. Start the count and keep everyone in shelter.',
            },
            {
              do: 'Write the log',
              see: 'Jasper writes: “Thu 3:30. WBGT category 3 of 4. Short practice, no pads, breaks every 15 min. 4:20 thunder, team to gym; last thunder 4:35. Restart no earlier than 5:05. Decided by AT Rivera and me.”',
            },
          ],
          record: 'In your own words: why does the rule not depend on what the sky looks like where you stand?',
          after: 'A table, a clock and a log. That is a defensible decision, and it never depends on your mood or the score.',
        },
      },
      {
        explain: {
          ask: 'A parent says, “They need to toughen up for the heat.” Explain why you will follow the heat policy anyway.',
          look: ['acclimatize', 'gradually', 'risk', 'policy', 'safe'],
          model: 'Athletes get used to heat gradually over ten to fourteen days, not by being pushed. Heat stroke can kill a healthy teenager, so we follow the state’s table. Getting used to the heat safely is the way to build toughness.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The message to families',
          kind: 'write',
          prompt: 'Write the message to families for Thursday: practice is moved indoors because of heat and storms. Put the decision first, give the reason, the new plan and what to bring.',
          starter: 'Practice is probably still on, but maybe not. Check later.',
          tests: [
            { name: 'About 40 to 100 words', words: [40, 100] },
            { name: 'States the decision', uses: '\\b(moved|canceled|cancelled|indoors|inside|shortened)\\b', flags: 'i' },
            { name: 'Gives the reason', uses: '\\b(heat|storm|thunder|lightning|weather)\\b', flags: 'i' },
            { name: 'Gives a time or place', uses: '\\b(gym|\\d{1,2}(:\\d{2})? ?(am|pm|a\\.m\\.|p\\.m\\.))\\b', flags: 'i' },
            { name: 'Says what to bring', uses: '\\b(bring|water|shoes)\\b', flags: 'i' },
            { name: 'Gives a way to ask', uses: '\\b(call|text|email|questions)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: the decision, such as practice is moved to the gym.',
            'Second: one sentence of reason, heat and storms.',
            'Then the time and place, what to bring, and a number to call.',
          ],
          solution: 'Thursday practice is moved indoors to the school gym, same time, 4:00 p.m. The heat reading is too high for outdoor work and storms are expected after 5:00. Please bring a full water bottle and clean indoor shoes. Pickup is at the gym door at 5:15. If you have questions, text me at 555-0142. Thank you, Coach Jamal.',
          review: 'A good message puts the decision first, gives a short reason, states the new time and place, says what to bring, and offers a way to ask questions. It is short enough to read on a phone.',
          after: 'Decision first and reason second is a habit that serves you in every message a coach ever sends.',
        },
      },
    ],
    recap: [
      'Name in advance who may cancel, and use your state’s heat table, not your mood.',
      'On a hot day, change practice: shorter, lighter, shaded breaks, water, and less gear.',
      'Thunder means clear the field and wait 30 minutes from the last one; any new thunder restarts the count.',
      'Log the decision and send families a message with the decision first.',
    ],
    words: [
      { term: 'heat policy table', means: 'a chart, published by many state associations, that links a WBGT range to what practice is allowed' },
      { term: 'acclimatization', means: 'the body’s gradual adjustment to heat over ten to fourteen days' },
      { term: '30-minute rule', means: 'after the last thunder or lightning, wait 30 minutes before resuming outdoor play' },
      { term: 'shelter', means: 'a fully enclosed building or a hard-topped vehicle, not a tree, tent or dugout' },
      { term: 'decision log', means: 'a short record of the time, the reading, who decided and what changed' },
    ],
    homework: {
      deed: 'Write a weather decision log and message for a practice you know',
      how: '1. Look up your state high school association’s heat policy, or the nearest equivalent, and save the table. 2. Check tomorrow’s hourly forecast on weather.gov for a field or gym you know. 3. Write a decision log entry as if you were the coach. 4. Write the message to families, decision first. 20 minutes.',
      link: 'https://www.weather.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'coach302-11',
    title: 'After an injury: the report and the follow-up',
    minutes: 13,
    goals: [
      'Write an incident report that sticks to facts and the times of each action',
      'Call a parent after an injury in a clear order',
      'Decide who may be told what, and when written clearance is needed',
    ],
    steps: [
      {
        say: 'The injury is only half the work. The other half is the report and the phone calls. Today we follow one injury from the field to the folder.',
        board: {
          title: 'Lesson 11: After the Injury',
          lines: [
            'The incident report: facts and times',
            'The parent call, in order',
            'Written follow-up and return',
            'Who may know what',
          ],
        },
      },
      { say: 'Saturday, 10:20 a.m. In an under-14 soccer game, Nia collides with another player and her head hits a knee. She sits up dazed and says her head hurts.' },
      { say: 'At the field you used your sideline card from Lesson 7: remove her, watch her, no return today. Now it is the next twenty-four hours that count.' },
      { say: 'First, the incident report. Write it the same day. Most clubs have a form. If yours does not, a plain page with the right headings works.' },
      {
        say: 'Use the same headings every time, so nothing is forgotten when you are shaken.',
        board: {
          title: 'The incident report',
          lines: [
            'Who: player, age, your name and anyone who saw it',
            'When and where: date, time, field, what play',
            'What happened: what you saw, in plain words',
            'What you did: first aid, calls, and the time of each',
            'Who was told, and when: parent, director',
          ],
        },
      },
      { say: 'Stick to facts. “Head hit his knee” is a fact. “The other girl was careless” is an opinion. “Probably a concussion” is a guess; we do not diagnose.' },
      {
        check: {
          ask: 'Which line belongs in the incident report?',
          replies: [
            'The other player was careless',
            'At 10:20 Nia collided with a player, said her head hurt, and could not give the score',
            'It was probably a concussion',
            'Nobody was at fault',
          ],
          right: 1,
          why: 'Times, what she did and what she said are facts. Blame, guesses and conclusions are opinions, and they can hurt the player, the other family and you.',
        },
      },
      { say: 'Now the parent call. Make it yourself, as soon as the athlete is safe. A parent should hear it from you, not from a child’s text.' },
      {
        say: 'Say it in order and keep it calm. A parent hearing this needs facts, not drama.',
        board: {
          title: 'The parent call, in order',
          lines: [
            'Introduce yourself and say how she is right now',
            'What happened, in two plain sentences',
            'What you did, and what you see now',
            'What you recommend: a health professional, no play today',
            'Ask for questions, then say you will send it in writing',
          ],
        },
      },
      { say: 'After the call, send the same facts in writing, with your league’s concussion sheet if it has one. Now there is a record you both can read.' },
      {
        check: {
          ask: 'Nia’s father says on Sunday, “She is fine. Put her back in on Monday.” What do you say?',
          replies: [
            'Agree; he knows his daughter',
            'Ask her to promise she has no symptoms',
            'Say the rules require an evaluation and written clearance first, and offer to help',
            'Let her play but watch her closely',
          ],
          right: 2,
          why: 'It is not your decision or his. Be warm, name the rule, and offer help getting the clearance. Then follow the return-to-play ladder.',
        },
      },
      { say: 'School comes before sport. A concussed student may struggle with reading and screens. With a parent’s okay, school staff can adjust her work.' },
      {
        say: 'Know who may be told what. Medical details are not gossip, even among people who care about her.',
        board: {
          title: 'Who may know what',
          lines: [
            'Parents: everything you saw and did',
            'The director and her trainer or doctor: all of it, as needed',
            'Teachers: only with a parent’s okay, in a simple statement',
            'Teammates and other parents: no details',
            'Insurance: through the director, never promised by you',
          ],
        },
      },
      { say: 'Many clubs carry accident insurance. The director handles claims. You pass on your report. Never tell a parent what a policy will or will not pay.' },
      {
        lab: {
          title: 'From the field to the folder',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has put Nia’s case in a folder. Work through it from the first note to the follow-up.',
          steps: [
            {
              do: 'Read his first draft',
              see: 'Jasper’s notes say: “Nia’s head hit the other girl’s knee. She was obviously concussed. Their defender was too aggressive. I took Nia off.” There is no time on any of it.',
            },
            {
              do: 'Fix the draft',
              ask: 'What should the cleaned-up report do?',
              replies: [
                'Keep the guesses so the doctor knows what he thinks',
                'Add times, what Nia said and did, and whom he told; cut the guesses and blame',
                'Throw it out and write nothing',
              ],
              right: 1,
              why: 'Facts and times only. A guess like “obviously concussed” is a diagnosis, and “too aggressive” is blame. Both can come back on you.',
            },
            {
              do: 'Decide when to call',
              ask: 'Nia’s father is not at the game; a neighbor drove her. When do you call?',
              replies: [
                'Right away, while she is still with you; she does not leave without a word to a parent',
                'Tomorrow, once you know more',
                'Let Nia tell her father herself',
              ],
              right: 0,
              why: 'A parent must hear it from you. A child may play it down, and a neighbor cannot decide for the family.',
            },
            {
              do: 'Read the Tuesday text',
              see: 'Tuesday, Nia’s father texts: “Doctor says she can play Saturday.” There is no note or form attached.',
            },
            {
              do: 'Choose your reply',
              ask: 'What do you do?',
              replies: [
                'Put her in; a doctor is a doctor',
                'Thank him and ask for the written clearance, then follow your state’s rule and the ladder',
                'Ask the other coach what she thinks',
              ],
              right: 1,
              why: 'A text is not written clearance. Ask for the note kindly. Then the ladder steps still apply, and your club’s policy decides who signs.',
            },
          ],
          record: 'In your own words: why must the parent hear about an injury from you?',
          after: 'The folder now holds a report, a message and a clearance. If anyone ever asks what happened, the answer is on paper.',
        },
      },
      {
        explain: {
          ask: 'A teammate’s mother asks you what happened to Nia and whether it was a concussion. What do you say?',
          look: ['private', 'family', 'cannot', 'share', 'medical'],
          model: 'I understand you are concerned. I cannot share anything about another player’s health, because that belongs to her family. Nia’s parents may choose to tell you. What I can say is that she is being looked after and that we follow our safety rules.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'What happened: the report',
          kind: 'write',
          prompt: 'Write the “what happened and what I did” section of the report for Nia’s injury. Use times, say what she said, say who you told, and leave out guesses and blame.',
          starter: 'Nia got hit by a careless girl and probably has a concussion.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Gives at least one time', uses: '\\b\\d{1,2}:\\d{2}\\b' },
            { name: 'Says what happened physically', uses: '\\b(collided|collision|fell|hit|struck)\\b', flags: 'i' },
            { name: 'Says what she said or did', uses: '\\b(said|told|asked|complained)\\b', flags: 'i' },
            { name: 'Says who was told', uses: '\\b(parent|father|mother|mom|dad|director|called|notified)\\b', flags: 'i' },
            { name: 'No guesses or blame', lacks: '\\b(probably|obviously|clearly|careless|dirty|aggressive|fault|must have)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the time and what you saw: a collision, her head, the other player.',
            'Add what she said and did, and what you did, each with a time.',
            'Cut every guess and every word that blames. Say whom you called and when.',
          ],
          solution: 'At 10:20 a.m., during the second half, Nia collided with another player and her head struck the other player’s knee. She sat up and said her head hurt. She could not tell me the score. I removed her from the game at 10:22 and watched her on the bench. I called her father at 10:30 and told him what I saw, and that she should see a health professional. I told the club director at 11:30.',
          review: 'A good report gives times for what happened and for each action. It says what the athlete said and did in plain words and who was told. It never guesses at a diagnosis or assigns blame.',
          after: 'Look how little of it is opinion. That is why a report like this can be trusted by a parent, a doctor and an insurer.',
        },
      },
    ],
    recap: [
      'Write the incident report the same day: who, when and where, what happened, what you did with times, and who was told.',
      'Facts only. No diagnosis, no blame, no guesses. A coach does not diagnose.',
      'Call the parent yourself, in order, then send the same facts in writing. A text is not clearance.',
      'Medical details go to people who must act, and teachers only with a parent’s okay.',
    ],
    words: [
      { term: 'incident report', means: 'a written, factual record of an injury or event, with times, written the same day' },
      { term: 'fact and opinion', means: 'a fact can be seen or heard; an opinion is a guess or a judgment' },
      { term: 'written clearance', means: 'a signed note from an authorized health professional that an athlete may return' },
      { term: 'return to learn', means: 'easing a student back to schoolwork after a concussion, with school staff’s help' },
      { term: 'need to know', means: 'the rule that medical details go only to people who must act on them' },
    ],
    homework: {
      deed: 'Write an incident report and parent-call script for a made-up injury',
      how: '1. Make up a realistic injury at a practice, using initials, not real names. 2. Write the incident report with the five headings and times. 3. Cut every guess and every word of blame. 4. Write your parent-call script in five lines and say it aloud once. 5. Keep both in one file. 30 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'coach302-12',
    title: 'A complaint on your desk: records and reports',
    minutes: 14,
    goals: [
      'Respond to a complaint about you without retaliating or arguing',
      'Send each kind of concern to the channel that handles it',
      'Write an honest, factual statement for your director',
    ],
    steps: [
      {
        say: 'Sooner or later a coach receives a complaint, sometimes about themselves. Today you learn what to do with one, and how records protect you.',
        board: {
          title: 'Lesson 12: A Complaint on Your Desk',
          lines: [
            'The first day: what to do and not do',
            'Your factual statement',
            'Which channel handles which concern',
            'Records you keep from day one',
          ],
        },
      },
      { say: 'Here is the case. Your athletic director forwards an email. Mr. Patel says you yelled and called his son “useless” in front of the team last Tuesday.' },
      { say: 'Your face goes hot. That is normal. The next hour matters more than the complaint. Do not reply to Mr. Patel or ask players what they said at home.' },
      { say: 'Contact with the family goes through your director unless told otherwise. Asking players is pressure on children and can look like retaliation.' },
      { say: 'Retaliation is anything that punishes a family for complaining: benching the son, a cold shoulder, a comment. Treat him exactly as before.' },
      {
        say: 'Here is your first day. Print it and keep it.',
        board: {
          title: 'The first day with a complaint',
          lines: [
            'Read it twice; do not reply to the family',
            'Do not question players or other parents',
            'Write what happened today, while it is fresh',
            'Gather records: practice plan, attendance, messages',
            'Treat the player exactly as before',
          ],
        },
      },
      {
        check: {
          ask: 'What is your first move after reading the forwarded email?',
          replies: [
            'Email Mr. Patel right away to explain your side',
            'Ask a few players what they heard and told their parents',
            'Bench his son for a game to avoid more trouble',
            'Write down what you remember, gather your records, and reply only to your director',
          ],
          right: 3,
          why: 'Your account goes through your director, in writing, from your own memory and records. The other three create pressure, retaliation or a second problem.',
        },
      },
      { say: 'Now your statement. Be honest and plain. If you raised your voice, say so. Own what is true. Do not confess to what is not.' },
      {
        say: 'Use the same parts every time, and stick to what you know.',
        board: {
          title: 'The factual statement',
          lines: [
            'When and where it happened',
            'What led up to it, in a sentence or two',
            'What you said, as close to the exact words as you can',
            'Who was present',
            'What you will do differently',
          ],
        },
      },
      { say: 'Notice the last item. A coach who owns a mistake and fixes it usually keeps the job. One who denies it in front of witnesses usually does not.' },
      { say: 'Now channels. Not every concern goes to the same desk. Whoever gets a concern needs to know where to send it, and how quickly.' },
      {
        say: 'This is the usual map in the U.S. Your own school or club will have its own names for these people.',
        board: {
          title: 'Which channel?',
          lines: [
            'Playing time, style, rules: athletic director or director',
            'Sex-based harassment: Title IX coordinator and your AD',
            'Suspected child abuse: child services or police, same day',
            'Safety hazard or injury: director plus an incident report',
            'Olympic-sport misconduct: report to SafeSport as required',
          ],
        },
      },
      {
        check: {
          ask: 'A player tells you a teammate keeps touching her after she told him to stop. Where does it go?',
          replies: [
            'It is a coaching matter; talk to the teammate and move on',
            'To your Title IX coordinator or athletic director, as policy says, the same day',
            'Wait to see whether it happens again',
            'Tell her to avoid him',
          ],
          right: 1,
          why: 'Unwanted touching after being told to stop is possible sexual harassment. You are required to pass it to the person who handles it, and quickly.',
        },
      },
      { say: 'Records help in every one of these. Keep your weekly practice plans, attendance, the behavior log from Lesson 5 and messages sent to families.' },
      { say: 'After a complaint, never erase or change a record. Adding a dated note is fine. Erasing, or editing a message, looks like hiding something.' },
      {
        lab: {
          title: 'Three complaints, three desks',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has three complaints that came in this season. Decide where each one goes.',
          steps: [
            {
              do: 'Read the first complaint',
              ask: 'A mother writes that her daughter should be starting. Where does it go?',
              replies: [
                'To the coach, with the criteria in writing, and to the director if she asks',
                'To the police',
                'To the Title IX coordinator',
              ],
              right: 0,
              why: 'Playing time is a coaching matter. Answer with your written criteria and offer a meeting, and the director can help if she asks.',
            },
            {
              do: 'Read the second complaint',
              ask: 'A player says an assistant coach gave her rides home and said, “Don’t tell your parents.” What now?',
              replies: [
                'Ask the assistant for his side first',
                'Report the same day to child services or police as your state says, and tell your director',
                'Wait to see if she says it again',
              ],
              right: 1,
              why: 'Secrecy with a minor is a warning sign. You report suspicion the same day and do not warn the person, since that can endanger the child.',
            },
            {
              do: 'Read the third complaint',
              ask: 'A parent says the gym floor is wet and slippery after a leak. What do you do?',
              replies: [
                'Tell the parent to mind her own business',
                'Stop using that area now, tell the director or facility manager, and write it down',
                'Put a towel on it and keep going',
              ],
              right: 1,
              why: 'A hazard is a safety matter. Stop first, tell the person who can fix it, and record the time. If someone falls later, your note is the proof you acted.',
            },
          ],
          record: 'In your own words: how would you decide where a new concern goes, if you were not sure?',
          after: 'When you are not sure, tell your director and say what you know. They would rather hear too much than too little.',
        },
      },
      {
        explain: {
          ask: 'A colleague says, “Just ask the players what they told their parents so we know the truth.” Explain why you will not.',
          look: ['pressure', 'investigator', 'retaliation', 'director', 'neutral'],
          model: 'Asking children what they told their parents puts pressure on them and can look like retaliation. Finding the truth is the job of the director or a trained investigator, who can be neutral. I will give my own account and let them do theirs.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your statement to the director',
          kind: 'write',
          prompt: 'Write your statement about Mr. Patel’s complaint. You did raise your voice at a player after he rolled his eyes during a drill, and you said, “That was useless, Ben.” Give when, what happened, what you said, and what you will change.',
          starter: 'Mr. Patel is overreacting. The boy needed to hear it, and I did nothing wrong.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Says when', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|last week|yesterday|today|\\d{1,2}:\\d{2}|\\d{1,2} ?(am|pm))\\b', flags: 'i' },
            { name: 'Owns what you said', uses: '\\bI (said|raised|yelled|spoke|told)\\b', flags: 'i' },
            { name: 'Quotes the words', uses: '[“"][^”"]{3,}[”"]' },
            { name: 'Says what you will change', uses: '\\b(will|going forward|from now on)\\b', flags: 'i' },
            { name: 'No blame or excuses', lacks: '\\b(overreact\\w*|lying|liar|exaggerat\\w*|ridiculous|nothing wrong)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the day and place, then a sentence on what led up to it.',
            'Quote the words you said. If you raised your voice, say it directly.',
            'End with what you will do differently, and offer to meet.',
          ],
          solution: 'On Tuesday at practice, during a passing drill, I saw Ben roll his eyes after my correction. I raised my voice and said, “That was useless, Ben,” in front of the team. Several players were present. I should have spoken to him privately, and I should not have used that word. From now on I will give corrections in a calm voice and bring concerns to a player alone. I am glad to meet with Mr. Patel and Ben.',
          review: 'A good statement gives the time and context, owns what the coach said and did, quotes the words plainly, says who was there, and states what will change. It does not blame the family, argue, or minimize.',
          after: 'Honest and short. A director reading that has something to work with. A statement full of excuses gives them nothing.',
        },
      },
    ],
    recap: [
      'After a complaint: do not reply to the family, do not question players, write down what happened and treat the player as before.',
      'Your statement gives the facts and your own words, owns what is true, and says what you will change.',
      'Send each concern to its channel: coaching, Title IX, child services or police, safety, or SafeSport.',
      'Keep plans, attendance, logs and messages from day one, and never erase or alter a record after a complaint.',
    ],
    words: [
      { term: 'retaliation', means: 'punishing someone for making a complaint, such as benching a player or cooling toward a family' },
      { term: 'factual statement', means: 'a written account that sticks to what you saw, heard and said, owning what is true' },
      { term: 'Title IX coordinator', means: 'the school official who handles complaints of sex-based discrimination and harassment' },
      { term: 'channel', means: 'the person or office a given kind of concern must go to' },
      { term: 'record retention', means: 'keeping plans, attendance and messages, and never altering them after a complaint' },
    ],
    homework: {
      deed: 'Set up a records habit and a who-handles-what sheet for a team you know',
      how: '1. Make a folder on your computer with sub-folders: plans, attendance, messages, incidents. 2. Start a one-line-a-day behavior log for two weeks. 3. Look up the names of your school or club’s athletic director and Title IX coordinator, or write the title if you cannot find the name. 4. Make a one-page “who handles what” sheet. 5. Save it. 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'coach302-13',
    title: 'Project: plan your Team Safety Pack',
    minutes: 12,
    goals: [
      'Choose a real group and a venue you can visit for your project',
      'Rank the top risks and name the people you will ask',
      'Write a plan with four sittings and a finish date',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one real thing, in your own life, that you keep. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan Your Pack',
          lines: [
            'What the Team Safety Pack is',
            'Choosing a real group and a venue',
            'Ranking the risks',
            'Four sittings and a finish date',
          ],
        },
      },
      { say: 'The project is a Team Safety Pack: three pages and a cover note for one real group. It is the kind of thing a club director is glad to receive.' },
      {
        say: 'Here is what goes in it. Every piece comes from this class.',
        board: {
          title: 'The Team Safety Pack',
          lines: [
            'Page 1: a team agreement (behavior standards)',
            'Page 2: an emergency action plan for a real venue',
            'Page 3: a welcome letter with the safety rules',
            'A cover note to the person in charge',
            'All in one file, dated, with your name',
          ],
        },
      },
      { say: 'Page 1 comes from culture, Lessons 1 and 5. Page 2 comes from the concussion, heat and storm lessons. Page 3 comes from the parent lessons.' },
      { say: 'The group must be real: a team, club, intramural league, rec program or running group. Pick one you could actually show the pack to.' },
      { say: 'The venue must be a place you can stand in. An emergency plan is written for one address, never for “a gym” in general.' },
      {
        say: 'Use this to choose.',
        board: {
          title: 'Choosing your group',
          lines: [
            'It is real, and you can reach someone who runs it',
            'You can visit its field, gym, pool or court',
            'You can name its ages and the main risks',
            'It is small enough for three pages',
            'If none: a real park or school field, and an imagined team',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best choice for the project?',
          replies: [
            'The Olympic training center, because it sounds impressive',
            'A Saturday kids’ soccer league at the park near you, whose organizer you can email',
            'A team you invent, at a stadium you have never seen',
            'A professional club you have no way to contact',
          ],
          right: 1,
          why: 'You can visit the park, learn its address and AED, and show the result to a real organizer. The others cannot be tested, and testing is the point.',
        },
      },
      { say: 'Before you write anything, list what could go wrong in this place: heat, storms, collisions, falls, a bad surface, bullying, adults alone with kids.' },
      { say: 'Pick the top five. The pack must answer each of them. A fifteen-year-old pool needs different rules from a seven-year-old soccer field.' },
      {
        lab: {
          title: 'Plan Jasper’s pack',
          at: 1,
          intro: 'Come to the whiteboard. Jasper is planning a pack for the Riverside 10U soccer league. Help him make the plan.',
          steps: [
            {
              do: 'Read his notes',
              see: 'Riverside Park, one grass field, a snack shack, no gym. Ages 8 to 10, about 40 kids, volunteer coaches. A creek behind the field. Parking lot with one gate. No one knows where an AED is.',
            },
            {
              do: 'Pick the top risks',
              ask: 'Which set of risks fits this place best?',
              replies: [
                'Frostbite, avalanche and altitude',
                'Heat, lightning on an open field, head collisions, kids near the creek, volunteer adults',
                'Equipment failure on a climbing wall',
              ],
              right: 1,
              why: 'An open field in summer with children and volunteers has these risks. A plan is only useful if it matches the real place.',
            },
            {
              do: 'Decide what to find out',
              ask: 'What must Jasper learn before he can write page 2?',
              replies: [
                'The coach’s favorite drills',
                'The address, the AED’s place, where an ambulance enters, and who has the gate key',
                'The league’s championship history',
              ],
              right: 1,
              why: 'An emergency plan is about where and who. If these are unknown, the plan says “find out,” and then someone finds out.',
            },
            {
              do: 'Choose who to ask',
              ask: 'Who should Jasper ask for these facts?',
              replies: [
                'The league director and the park’s office',
                'A random parent in the stands',
                'Nobody; he will guess',
              ],
              right: 0,
              why: 'The people who run the league and the place know the answers and can approve the plan. A guess on paper can be worse than a blank.',
            },
          ],
          record: 'In your own words: why is an emergency plan written for one place instead of any place?',
          after: 'Good. The plan he wrote is short: group, place, five risks, four people to ask, four dates. Yours will be the same.',
        },
      },
      { say: 'Ask politely. Say you are doing a class project and would love to show them what you make. Most directors are glad to help a student.' },
      {
        say: 'Four sittings, one for each lesson. Put them on your calendar now, with a finish date no more than three weeks away.',
        board: {
          title: 'Four sittings',
          lines: [
            'Lesson 13: plan it (this one)',
            'Lesson 14: draft the three pages',
            'Lesson 15: test it and fix it',
            'Lesson 16: finish it, show it, name it',
            'Finish date: within three weeks',
          ],
        },
      },
      { say: 'One honest limit. This is a student’s practice pack. A real program should have its director approve it, and a trainer or EMS could review page 2.' },
      {
        check: {
          ask: 'Which belongs in your plan, which you will show to the director?',
          replies: [
            'A promise that your pack will prevent every injury',
            'A claim that it replaces the school’s own policy',
            'A statement that you are now a certified safety expert',
            'Your group, venue, top risks, the people you will ask, and your dates',
          ],
          right: 3,
          why: 'A plan says what, where, who and when. Honest labels help you: a pack never replaces a school’s rules, and no pack makes you a certified expert.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you plan before you write? Name two things the plan saves you from.',
          look: ['risk', 'address', 'ask', 'time', 'guess'],
          model: 'A plan tells me which risks to cover, so I do not write a generic page. It also shows what I need to find out, like the address and the AED, so I do not guess. Without a plan I would waste time and write things that are not true for this place.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan: the group, the venue, three top risks, who you will ask for facts, and your finish date.',
          starter: 'I will make a pack for a team.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Names a venue', uses: '\\b(field|gym|court|pool|rink|park|center|track|school)\\b', flags: 'i' },
            { name: 'Names at least three risks', count: '\\b(heat|lightning|storm\\w*|concussion\\w*|collision\\w*|fall\\w*|bullying|hazing|equipment|injur\\w*|creek|traffic)\\b', min: 3, flags: 'i' },
            { name: 'Names who you will ask', uses: '\\b(ask|email|talk to|meet with|call)\\b', flags: 'i' },
            { name: 'Gives a finish date', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|week|\\d{1,2}/\\d{1,2})\\b', flags: 'i' },
          ],
          hints: [
            'Start with the group and the exact place you can visit.',
            'List three real risks for that place, such as heat, lightning and collisions.',
            'Name the person you will ask, like the league director, and give a finish date.',
          ],
          solution: 'My group is the Saturday youth soccer league at Riverside Park. The venue is the main field behind the snack shack. The top risks are heat, lightning on an open field, and head collisions. I will email the league director to ask for the park address, the AED location, and the gate key holder. I will draft the pages next week, test them with a coach the following weekend, and finish by Sunday, three weeks from now.',
          review: 'A good plan names the real group and the exact venue, lists specific risks for that place, says whom to ask for facts, and gives dates. It is short and practical.',
          after: 'A plan this short is enough. The real work starts in the next lesson, and you will know what to write.',
        },
      },
    ],
    recap: [
      'The pack: a team agreement, an emergency action plan for one real venue, a welcome letter with safety rules, and a cover note.',
      'Choose a real group and a place you can visit, and pick the top five risks for that place.',
      'List the facts you must find out, such as the address and the AED, and who you will ask.',
      'Four sittings, a finish date within three weeks, and honest limits: a student’s pack, to be approved by the people in charge.',
    ],
    words: [
      { term: 'Team Safety Pack', means: 'a short set of documents for one group: a team agreement, an emergency action plan and a welcome letter' },
      { term: 'venue', means: 'the exact place a team practices or plays, which an emergency plan must be written for' },
      { term: 'risk list', means: 'the most likely things to go wrong in a particular place with particular people' },
      { term: 'project plan', means: 'a short statement of what you will make, what you need to find out and by when' },
    ],
    homework: {
      deed: 'Choose your group and venue, visit it, and write a one-page project plan',
      how: '1. Choose a real group and a venue you can visit. 2. Visit in daylight (a public park or court, or with the organizer’s okay) and write down the exact address, the entrance an ambulance would use, and where a phone signal is good. 3. List the top five risks. 4. Write the people you will ask and the facts you need. 5. Put four dates on your calendar. 6. Save the plan as a file. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'coach302-14',
    title: 'Project: draft the agreement, plan and letter',
    minutes: 14,
    goals: [
      'Draft three to five behavior standards with consequences',
      'Draft a one-page emergency action plan with named roles and a 911 script',
      'Draft the safety paragraph of the welcome letter',
    ],
    steps: [
      {
        say: 'Today you write. Rough first drafts are fine. A rough page you can test beats a perfect page you never finish.',
        board: {
          title: 'Lesson 14: Draft the Pack',
          lines: [
            'Page 1: the agreement',
            'Page 2: the emergency action plan',
            'Page 3: the safety paragraph of the letter',
            'Draft fast; fix it in Lesson 15',
          ],
        },
      },
      { say: 'Start with page 1, the agreement. Three to five standards, each a behavior a camera could film, and a consequence agreed in advance.' },
      {
        say: 'Here is the layout. Keep it to one side of one page.',
        board: {
          title: 'Page 1: the agreement',
          lines: [
            'Title: the group’s name and the season',
            'Three to five standards, each a filmable behavior',
            'A small, fair consequence for each',
            'Captains’ duties, in two lines',
            'Lines to sign: players, and a parent if they are minors',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best standard for a youth soccer team?',
          replies: [
            'We play with respect',
            'We carry our own bags and thank the referee after the game',
            'We are a family',
            'We bring our best effort',
          ],
          right: 1,
          why: 'Only the second is something a camera could film. The others are values, and each child will picture something different.',
        },
      },
      { say: 'Page 2, the emergency action plan, is the most important page in the pack. Put the exact address at the top. It is what a caller says to 911.' },
      {
        say: 'Fill in every box. Where you do not know, write “ask” and find out. A blank is honest, and a guess is not.',
        board: {
          title: 'Page 2: the plan',
          lines: [
            'Venue name, street address, nearest cross street',
            'Where the ambulance enters, and who opens the gate',
            'Named roles: caller, first aider, AED runner, gate',
            'Where the AED, phone and first aid kit are',
            'Nearest hospital and your 911 script',
          ],
        },
      },
      { say: 'Name a backup for every role. Use names where you can, and job titles where you cannot, like “the head coach.”' },
      { say: 'Add the hospital too. It is not for the caller. It tells the first aider where the ambulance will probably take the athlete, and which parent to call.' },
      { say: 'The 911 script is short. Who you are, where you are, who is hurt, what is wrong, where to meet. Then stay on the line until told you may hang up.' },
      { say: 'The dispatcher will ask the questions and may talk you through CPR. Do not hang up. Let them end the call.' },
      {
        say: 'Page 3 is a welcome letter. Today you draft its safety paragraph. Write it in plain words a parent can read on a phone.',
        board: {
          title: 'Page 3: the safety paragraph',
          lines: [
            'Head injury: a player sits out until a clinician clears them',
            'Heat: water any time; practice changes on hot days',
            'Storms: indoors, then 30 minutes after the last thunder',
            'Adults and kids: group chats, never private messages',
            'How to reach me, and when I answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is best for the letter?',
          replies: [
            'We follow all applicable concussion protocols',
            'Safety is our number one priority',
            'If your child hits their head, they sit out until a doctor clears them in writing',
            'Parents should trust the coaches',
          ],
          right: 2,
          why: 'It says what happens and who decides, in words a parent can picture. The other lines are slogans or jargon.',
        },
      },
      { say: 'Use plain words throughout. A volunteer who has never seen the page should be able to read it once and act on it, with no help from you.' },
      { say: 'Keep each page to one side. If it does not fit, you have too much, and no one reads a long page in an emergency.' },
      {
        lab: {
          title: 'Fill in Jasper’s plan',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a first draft of page 2 for Riverside Park. Help him tighten it.',
          steps: [
            {
              do: 'Read his draft',
              see: 'Roles: “Someone calls 911.” “Someone gets the AED.” The address line says “Riverside Park.” The AED line says “somewhere in the building.” There is no mention of the gate.',
            },
            {
              do: 'Fix the roles',
              ask: 'How should the roles read?',
              replies: [
                'Keep them: someone will step up',
                'Name a caller, a first aider, an AED runner and a gate person, each with a backup',
                'Give every role to the head coach',
              ],
              right: 1,
              why: 'A name in advance beats a crowd. Backups cover the day the first person is the one hurt or busy.',
            },
            {
              do: 'Fix the address',
              ask: 'What belongs on the address line?',
              replies: [
                'The street number and street, plus the cross street and the gate to use',
                'Just “the park on the hill”',
                'The league’s mailing address',
              ],
              right: 0,
              why: 'A dispatcher needs the exact address and an ambulance needs the entrance. The league’s mailing address may be miles away.',
            },
            {
              do: 'Fix the AED line',
              ask: 'What should Jasper do about “somewhere in the building”?',
              replies: [
                'Leave it',
                'Delete the AED line',
                'Write “AED location unknown: ask the park office” and then find out',
              ],
              right: 2,
              why: 'An honest gap tells the next reader what to fix. A wrong location can cost minutes in a real emergency.',
            },
          ],
          record: 'In your own words: why name a backup for every role?',
          after: 'Now it is a plan someone could use. Yours should pass the same test: could a stranger follow it at 4 p.m. on a bad day?',
        },
      },
      {
        note: {
          prompt: 'Write the first standard for your group and its consequence, in “we” language, as a behavior a camera could film.',
          example: 'We help carry the equipment after practice. If someone leaves early, they do it alone next time.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your 911 script',
          kind: 'write',
          prompt: 'Write the 911 script for your plan. Say who you are, the address, who is hurt and what is wrong, where to meet the ambulance, and that you will stay on the line.',
          starter: 'Please help, somebody fell.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Says who you are', uses: '\\bThis is\\b' },
            { name: 'Gives an address with a number', uses: '\\b\\d{2,5}\\b' },
            { name: 'Says the age of the athlete', uses: '\\b(years? old|year-old)\\b', flags: 'i' },
            { name: 'Says where to meet', uses: '\\b(entrance|gate|door)\\b', flags: 'i' },
            { name: 'Says you will stay on the line', uses: '\\bstay on the (line|phone)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with “This is …” and your name, then the venue and its street address.',
            'Say how old the athlete is and what is wrong, in plain words.',
            'Give the entrance, say someone will meet them, and finish with “I will stay on the line.”',
          ],
          solution: 'This is Coach Maria Lopez at Riverside Park, 400 Mill Road. A 15-year-old player has collapsed, is not responding and is not breathing normally. We are starting CPR and sending for the AED. We are at the main entrance on Mill Road, and someone will meet you at the gate. I will stay on the line.',
          review: 'A good script gives who is calling, the exact address, who is hurt, what is wrong, where to meet the ambulance, and that the caller will stay on the line. It is calm and short.',
          after: 'Say it aloud once with your own address in it. The first time should not be in an emergency.',
        },
      },
    ],
    recap: [
      'Page 1: three to five filmable standards, a small fair consequence for each, and lines to sign.',
      'Page 2: exact address, the ambulance’s way in, named roles with backups, the AED’s place, and the 911 script.',
      'Where you do not know a fact, write “ask” and find out. Never guess on an emergency page.',
      'Page 3’s safety paragraph says what happens and who decides, in plain words, on one side of a page.',
    ],
    words: [
      { term: 'standard', means: 'a short rule about something observable that everyone agrees to' },
      { term: 'backup', means: 'a named second person for a role, in case the first is busy or hurt' },
      { term: '911 script', means: 'the few lines a caller says: who, where, who is hurt, what is wrong, where to meet' },
      { term: 'safety paragraph', means: 'the part of a welcome letter that tells families the rules on injury, heat, storms and contact' },
    ],
    homework: {
      deed: 'Draft all three pages of your Team Safety Pack',
      how: '1. Page 1: write three to five standards with consequences. 2. Page 2: fill every box of your plan, writing “ask” where you do not know. 3. Page 3: write the safety paragraph. 4. Keep each page to one side. 5. Write your 911 script with your real venue address, and say it aloud once. 6. Save all three in one file. 45 minutes.',
      link: 'https://www.redcross.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'coach302-15',
    title: 'Project: test it, time it, fix it',
    minutes: 13,
    goals: [
      'Walk an emergency plan through with another person and find what fails',
      'Time the AED run and judge it against the first-shock goal',
      'Test the agreement and the letter on real readers and log each fix',
    ],
    steps: [
      {
        say: 'A document that has never been tested is only a guess. Today you test each page the way it will really be used.',
        board: {
          title: 'Lesson 15: Test It and Fix It',
          lines: [
            'The walk-through of the emergency plan',
            'The clock: how long the AED takes',
            'The agreement and the letter, on real readers',
            'A fix log, with dates',
          ],
        },
      },
      { say: 'Start with page 2. A tabletop walk-through means handing one person the page and describing an emergency aloud. It is a talk, not a drill.' },
      {
        say: 'Here is how to run it. You are watching the page, not the person.',
        board: {
          title: 'The tabletop walk-through',
          lines: [
            'Hand over the page; say: “An athlete just collapsed here”',
            'Ask: “What is your job? Where do you go?”',
            'Do not help; time each answer and note each pause',
            'Every hesitation is a fault in the page',
            'Fix the page, then test with someone new',
          ],
        },
      },
      { say: 'Do not stage a real emergency, and never call 911 as a test. If you want to walk the real route, do it at an ordinary pace, with the director’s okay.' },
      {
        check: {
          ask: 'During the walk-through, your helper does not know where to send the ambulance. What does that tell you?',
          replies: [
            'The helper should have read it more carefully',
            'Nothing; real emergencies are different',
            'The page does not make the entrance clear, so you rewrite that line and test again',
            'The ambulance will find the way on its own',
          ],
          right: 2,
          why: 'If a calm reader stumbles, a frightened one will too. The page is at fault, not the person, and the fix is to make it plainer.',
        },
      },
      { say: 'Now the clock. For sudden cardiac arrest, many experts aim for a first shock within about three to five minutes of the collapse. Every minute counts.' },
      {
        say: 'So time the AED. Measure the distance and how long a runner needs. Seconds on the clock are what the plan has to beat.',
        board: {
          title: 'The first-shock clock',
          lines: [
            'Goal: first shock within about 3 to 5 minutes',
            'Time = distance ÷ speed, there and back',
            'Add the seconds to open the cabinet',
            'Add time to notice, decide and call 911',
            'If it is too long: move the AED or add a runner',
          ],
        },
      },
      {
        solve: {
          title: 'The AED run',
          prompt: 'The AED hangs 600 feet from the court. A runner covers 8 feet per second each way and needs 20 seconds to open the cabinet and grab it. How many seconds from leaving until the runner is back with the AED?',
          answer: 170,
          unit: 'seconds',
          accept: ['170 seconds', '170s'],
          hints: [
            'One way takes 600 ÷ 8 seconds.',
            'The runner goes there and back, so double that, then add the 20 seconds at the cabinet.',
            '600 ÷ 8 = 75; 75 × 2 = 150; 150 + 20 = 170 seconds.',
          ],
          solution: 'One way: 600 ÷ 8 = 75 seconds. There and back: 75 × 2 = 150 seconds. Add 20 seconds at the cabinet: 150 + 20 = 170 seconds, nearly three minutes, before anyone has even called 911.',
          after: 'Nearly three minutes of a three-to-five minute goal gone to the run alone. That is what the clock is for.',
        },
      },
      { say: 'So the plan fails the test. You can move the AED closer, add a second one, or send two runners, one to fetch it and one to meet the ambulance.' },
      {
        solve: {
          title: 'After the fix',
          prompt: 'The club moves the AED to a hall only 300 feet from the court. The runner still goes 8 feet per second and needs 20 seconds at the cabinet. How many seconds is the whole trip now?',
          answer: 95,
          tolerance: 1,
          unit: 'seconds',
          accept: ['95 seconds', '95s'],
          hints: [
            'One way: 300 ÷ 8 = 37.5 seconds.',
            'Double it for there and back, then add the 20 seconds.',
            '37.5 × 2 = 75; 75 + 20 = 95 seconds.',
          ],
          solution: 'One way: 300 ÷ 8 = 37.5 seconds. There and back: 75 seconds. Add 20 at the cabinet: 95 seconds, about a minute and a half. The fix saved 75 seconds.',
          after: 'Seventy-five seconds, from moving a box. Put that number in your fix log. It shows exactly what testing bought.',
        },
      },
      { say: 'Next, page 1. The film test: for each standard, ask whether a camera could film it, and whether a player could break it without being sure.' },
      { say: 'Then the say-it-back test. Read the standards to two members and ask them to say each one back. If they cannot, the words are the problem.' },
      {
        say: 'Last, page 3. Give it to someone who has never seen it and ask what they would do if their child hit their head.',
        board: {
          title: 'Test each page',
          lines: [
            'Agreement: the film test and the say-it-back test',
            'Plan: the tabletop walk-through and the clock',
            'Letter: one reader, who tells you what they would do',
            'Look for words that need explaining',
            'Log every fix with a date and a before and an after',
          ],
        },
      },
      {
        check: {
          ask: 'You hand your letter to a friend, who says a player who hits his head “sits out a few minutes.” What do you do?',
          replies: [
            'Nothing; your friend misread it',
            'Add “a few minutes” to match',
            'Rewrite it to say he sits out until cleared in writing, and test it on someone else',
            'Tell parents to read it again',
          ],
          right: 2,
          why: 'If a careful reader gets it wrong, the words are unclear. Rewrite and test on someone new, because the same person now knows the answer.',
        },
      },
      { say: 'Do the test twice if you can. The second person finds the faults that the first one taught you to fix, and shows whether the fixes held.' },
      { say: 'Log each fix: before, after, and the date. A fix log is evidence that you tested. A reviewer or interviewer will ask for it.' },
      {
        lab: {
          title: 'Test Jasper’s pages',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has run his tests on the Riverside pack. Look at what he found and decide what to change.',
          steps: [
            {
              do: 'Read the walk-through notes',
              see: 'Helper Dana paused 12 seconds on “who opens the gate?” and said, “Where is the gate?” She did not know the AED location either. Jasper’s page says “see park office.”',
            },
            {
              do: 'Choose the fix',
              ask: 'What should Jasper change?',
              replies: [
                'Tell Dana to learn the park better',
                'Put the gate and AED locations on the page, name a key holder, and retest with someone new',
                'Remove the AED line to keep the page short',
              ],
              right: 1,
              why: 'A pause is a fault in the page. Put the facts where the reader looks, and test again with someone who has not seen it.',
            },
            {
              do: 'Read the agreement results',
              see: 'Two members could say standards 1 and 2 back at once. Standard 3 said, “We conduct ourselves with integrity,” and neither could say what it meant.',
            },
            {
              do: 'Choose the rewrite',
              ask: 'Which rewrite fixes standard 3?',
              replies: [
                'We have integrity at all times',
                'We tell the coach when we are hurt, and we tell the truth about the score',
                'We are good people',
              ],
              right: 1,
              why: 'It names things a camera could film, so a player knows exactly what to do. The other two are values with no behavior in them.',
            },
          ],
          record: 'In your own words: what is the value of testing with someone who has never seen the page?',
          after: 'Two small facts and one sentence rewritten. That is what testing looks like. It is usually small, and it matters.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should not be the one reading your own page aloud when you test it.',
          look: ['know', 'fresh', 'reader', 'unclear', 'stumble'],
          model: 'I already know what the page means, so I will read past gaps without noticing them. A fresh reader stumbles where it is unclear, and that stumble is the information I need. That is why I watch someone else use it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your fix log',
          kind: 'write',
          prompt: 'Write three fixes from your tests, each as “Before: … After: …”. Use a number where you have one, such as the AED’s seconds.',
          starter: 'I fixed some things and now it is better.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Three “Before” entries', count: '\\bBefore\\b', min: 3, flags: 'i' },
            { name: 'Three “After” entries', count: '\\bAfter\\b', min: 3, flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Each fix has two halves. “Before:” the problem you found. “After:” what you changed.',
            'Use your real tests: the walk-through, the film test and your letter reader.',
            'Put one number in, such as the AED’s seconds before and after.',
          ],
          solution: 'Before: the page said “someone calls 911.” After: it names Dana as the caller and Sam as the backup. Before: the AED was 600 feet away, a 170-second round trip. After: we asked to move it to the front hall, a 95-second trip. Before: the letter said “concussion protocol.” After: it says a player who hits his head sits out until a doctor clears him in writing.',
          review: 'A good fix log lists each problem found by a test and what was changed, each with a before and an after. It includes a number where one exists, and it is short and specific.',
          after: 'That little log shows the one thing every employer wants: you test your own work and change it.',
        },
      },
    ],
    recap: [
      'Test the plan with a tabletop walk-through: hand over the page, describe a collapse, and watch for every hesitation.',
      'Time the AED run: round trip plus the cabinet. Aim for a first shock within about three to five minutes of a collapse.',
      'Test the agreement with the film test and the say-it-back test, and the letter with a fresh reader.',
      'Log every fix: before, after and the date. The log is the proof that you tested.',
    ],
    words: [
      { term: 'tabletop walk-through', means: 'talking an emergency plan through with someone, out loud, to find where the page fails' },
      { term: 'film test', means: 'asking whether a camera could film a standard being kept or broken' },
      { term: 'say-it-back test', means: 'asking a reader to repeat a standard in their own words to see if it is clear' },
      { term: 'fix log', means: 'a dated list of what a test found, what was changed, and the result' },
      { term: 'first shock', means: 'the first electric shock from an AED, ideally within about three to five minutes of a cardiac collapse' },
    ],
    homework: {
      deed: 'Test your pack on three people and keep a fix log with at least three fixes',
      how: '1. Walk your emergency plan through, out loud, with one person who has not seen it. Time each answer. 2. At a normal walking pace, time the walk from the court to the AED and back, and compare it with the three-to-five minute goal. 3. Read your standards to two members and ask them to say each back. 4. Give your letter to a third reader and ask what they would do if their child hit their head. 5. Fix each problem and record it as “Before … After …” with the date. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'coach302-16',
    title: 'Project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Finish the pack as one clean file with an honest cover note',
      'Turn the project into a truthful résumé line and a portfolio entry',
      'Tell the project as a short interview story and name your next steps',
    ],
    steps: [
      {
        say: 'You have drafted and tested. Now you finish. Finished means someone else can use it, and you can tell its story without exaggerating.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'One clean file and an honest cover note',
            'A résumé line that is true',
            'A portfolio entry and a short story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Put it together as one PDF, so it opens the same on any screen. A clean file is a professional habit.',
        board: {
          title: 'Finishing the pack',
          lines: [
            'One PDF with a clear file name and a date',
            'A title page: group, venue, your name and contact',
            'Pages 1 to 3 in order, one side each',
            'The cover note on top',
            'Your fix log as a last page, if the reader wants it',
          ],
        },
      },
      { say: 'The cover note is four lines. What this is, what is in it, what you would like from them, and what it is not.' },
      { say: 'Be honest about its status. It is a draft pack by a student coach. It has not been approved by a physician, a lawyer or the school.' },
      { say: 'Never claim a certification you do not hold. A false line on a résumé is worse than a short one, and it takes one phone call to check.' },
      {
        check: {
          ask: 'Which sentence belongs in the cover note?',
          replies: [
            'This pack meets all legal and medical requirements',
            'This is a student draft; I would welcome your review of page 2 before anyone uses it',
            'I am certified to write emergency plans',
            'Please sign this to approve it as the official plan',
          ],
          right: 1,
          why: 'It is honest about its status and asks for review. The others claim approval or credentials that a student does not have.',
        },
      },
      { say: 'Now a résumé line. Start with a strong verb, say what you made and for whom, and add one real number or result.' },
      {
        say: 'Keep it to one or two lines, and be ready to explain every word in it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: wrote, built, tested, drafted',
            'Say what and for whom, in plain words',
            'Add one real number or result from your own tests',
            'No titles or certificates you do not hold',
            'Be ready to explain every word aloud',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Certified safety expert for youth sports',
            'Prevented injuries for 50 athletes',
            'Wrote a team safety pack and cut its AED round trip from 170 to 95 seconds by testing it',
            'Responsible for safety',
          ],
          right: 2,
          why: 'It says what you did and a measured number, and claims nothing you cannot explain. Those seconds are Jasper’s: use only numbers from your own tests. The others claim a title or an unprovable result.',
        },
      },
      { say: 'For a portfolio, put the cover note, pack and fix log in a folder or page. First remove children’s names, phone numbers and private details.' },
      { say: 'In an interview, tell it as a story, in four parts, in under ninety seconds. Interviewers remember a story far more than a list of duties.' },
      {
        say: 'The four parts are Situation, Task, Action and Result. Say “I” for the Action, and name one thing you would do next.',
        board: {
          title: 'A story in four parts',
          lines: [
            'Situation: the group and the problem, one sentence',
            'Task: what you needed to make or decide',
            'Action: what I did, step by step, in the first person',
            'Result: what changed, with a number if you have one',
            'Next: what you would do or learn next',
          ],
        },
      },
      { say: 'For next steps, the best is a hands-on CPR and AED class from the Red Cross or the American Heart Association. A card beats any claim.' },
      { say: 'Then the free CDC concussion course, your state’s coaching license or NFHS Learn courses, and SafeSport training if your club uses it.' },
      { say: 'Finally, hand it over. Offer, do not push: “Would you look at page 2 and tell me what I got wrong?” Many directors say yes and adopt a piece.' },
      {
        lab: {
          title: 'Review Jasper’s finished pack',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has finished the Riverside pack and wants a last read before he sends it. Check it like an editor.',
          steps: [
            {
              do: 'Read the cover note',
              see: 'It reads: “Here is the official Riverside emergency plan, approved by the board. I am a certified safety expert. Please start using it Monday.” Jasper has never been approved by anyone.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should the note say instead?',
              replies: [
                'Leave it; confidence helps',
                'Say it is a student draft for review, name what is in it, and ask for feedback on page 2',
                'Remove the cover note',
              ],
              right: 1,
              why: 'It must be true. A draft that asks for review is welcomed, while a false claim of approval can end the relationship.',
            },
            {
              do: 'Check the private details',
              ask: 'The fix log mentions “Dana, age 9, 555-0142.” What should Jasper do before sharing?',
              replies: [
                'Keep it; it adds detail',
                'Remove the child’s name, age and phone number, or ask a parent’s permission',
                'Print it in bold',
              ],
              right: 1,
              why: 'A child’s name and phone number are private. A portfolio is shared, so it carries no names of minors and no phone numbers that are not yours.',
            },
            {
              do: 'Choose the story’s opening',
              ask: 'Which is the best opening for the interview story?',
              replies: [
                'I am a natural leader and safety is my passion',
                'A 40-kid soccer league had no plan for a collapse, so I wrote one and tested it',
                'My coach told me to make this',
              ],
              right: 1,
              why: 'It starts with a real situation and a real action, and invites questions. Adjectives about yourself say nothing, and “I was told to” hides your own work.',
            },
          ],
          record: 'In your own words: what is the one claim in your pack you could not defend aloud?',
          after: 'Every line you cut makes the rest more believable. A short, true pack beats a long, polished one.',
        },
      },
      {
        note: {
          prompt: 'Write the one thing in your pack you are proudest of, and the one thing you would improve first.',
          example: 'Proudest: the AED time dropped from 170 to 95 seconds. Improve: ask a nurse to read page 2.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your pack. Start with a verb, say what and for whom, include one real number from your tests, and claim nothing you cannot defend.',
          starter: 'Certified safety expert who prevented injuries.',
          tests: [
            { name: 'About 20 to 60 words', words: [20, 60] },
            { name: 'Starts with a strong verb', uses: '^(Wrote|Built|Designed|Created|Tested|Developed|Drafted|Led|Organized)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions testing or review', uses: '\\b(tested|walk-through|reviewed|feedback)\\b', flags: 'i' },
            { name: 'No big claims', lacks: '\\b(certified|expert|licensed|guru|world-class|prevented)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Wrote” or “Built” and name what you made.',
            'Say for whom, and add one number you measured, like the AED’s seconds.',
            'Mention how you tested it, and keep titles like “expert” out.',
          ],
          solution: 'Wrote a three-page team safety pack (conduct agreement, emergency action plan and parent letter) for a 40-player youth soccer league and tested the plan in a walk-through, cutting the AED round trip from 170 to 95 seconds.',
          review: 'A good résumé line begins with a verb, says what and for whom, includes a number the student measured, mentions testing, and makes no claim to a title or an outcome the student cannot prove.',
          after: 'Every word in that line is something you can explain. That is the test of a résumé line that will survive an interview.',
        },
      },
      {
        code: {
          title: 'Your interview story',
          kind: 'write',
          prompt: 'Tell the project as a short story: the situation, the task, what you did, the result, and what you would do next. Use “I”.',
          starter: 'I made a pack and it was good.',
          tests: [
            { name: 'About 70 to 160 words', words: [70, 160] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Says what you did', uses: '\\bI (wrote|built|tested|asked|walked|timed|moved|changed|drafted)\\b', flags: 'i' },
            { name: 'Gives a result', uses: '\\b(result|now|cut|moved|changed|fixed|dropped|saved)\\b', flags: 'i' },
            { name: 'Says what is next', uses: '\\b(next|learned|would|plan to)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence of situation and one of task: the group, and what it lacked.',
            'Then what you did in the first person: wrote, tested, timed, asked.',
            'End with the result and one thing you would do next.',
          ],
          solution: 'A youth soccer league of forty kids had no plan for a medical emergency. I decided to write a three-page safety pack. I wrote a team agreement, an emergency plan for the park and a parent letter. I walked the plan through with a coach and timed the AED run at 170 seconds. I asked the director to move the AED, which cut the trip to 95 seconds. Now the league has a plan its volunteers can follow. Next I would like to take a hands-on CPR class and ask a nurse to review the plan.',
          review: 'A good story has a situation, a task, actions in the first person, a result with a number, and a next step. It is under ninety seconds when read aloud and claims nothing the student did not do.',
          after: 'Read it aloud and time it. If it is over ninety seconds, cut the first sentence and the last adjective.',
        },
      },
    ],
    recap: [
      'Finish as one dated PDF: title page, three pages, an honest cover note, and your fix log if asked.',
      'Be honest about status: a student draft for review. Never claim a certificate, approval or result you cannot prove.',
      'Name it on a résumé with a verb, what and for whom, and a number you measured. Remove children’s names before sharing.',
      'Tell it as Situation, Task, Action, Result, in under ninety seconds, then name your next step, starting with a hands-on CPR class.',
    ],
    words: [
      { term: 'cover note', means: 'a short message on top of a document that says what it is, what is in it and what you would like' },
      { term: 'portfolio', means: 'a small collection of work you can show, kept in a folder or on a page' },
      { term: 'résumé line', means: 'one short bullet that begins with a verb, says what you made and for whom, and gives a number' },
      { term: 'STAR story', means: 'a four-part way to tell a project: Situation, Task, Action, Result' },
      { term: 'certification', means: 'a credential from a recognized body, such as a CPR card, that you may claim only after you earn it' },
    ],
    homework: {
      deed: 'Finish your pack, write a résumé line and a story, and show it to someone',
      how: '1. Save the pack as one PDF with a title page, a cover note and a date. 2. Remove any child’s name, age and private phone number. 3. Write one résumé line with a number you measured. 4. Write and time your 90-second story. 5. Send the PDF to the person in charge of your group, or to a trusted adult, and ask for one correction. 6. Find a hands-on CPR and AED class near you and note its date and price. 35 minutes.',
      link: 'https://www.nfhslearn.com',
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
      'Remove him now, no return today, and follow the return-to-play steps with a professional’s clearance',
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
  {
    ask: 'Your top scorer mocks a younger teammate a second time, and your agreement says players encourage each other. What is the best first move?',
    replies: [
      'Bench him in front of the team',
      'Make the whole team run to teach him a lesson',
      'Say nothing, because he is the top scorer',
      'Talk to him privately: what you saw, the standard, what you expect; the agreed consequence if it repeats',
    ],
    right: 3,
    why: 'Private, specific and soon, then the written consequence applies to a star the same as anyone. Public shaming and team-wide punishments hurt the victim too.',
  },
  {
    ask: 'In a tabletop walk-through of your emergency plan, the helper does not know where to meet the ambulance. What does that mean?',
    replies: [
      'The helper should have read it more carefully',
      'The page is unclear about the entrance, so rewrite it and test again with someone new',
      'The plan is fine, since real emergencies are different',
      'The page needs to be longer',
    ],
    right: 1,
    why: 'A calm reader who stumbles shows where a frightened reader will fail. Fix the page and retest with a fresh person.',
  },
  {
    ask: 'A 16-year-old player sends you a private message asking, “Can I talk to you about something personal?” What is the best reply?',
    replies: [
      'Reply in the private chat so she feels trusted',
      'Delete it so no one sees it',
      'Offer to talk at practice with others in view, or in a group chat with a parent, and tell your AD',
      'Ignore it',
    ],
    right: 2,
    why: 'Keep the care and change the setting so contact is observable. Telling your director protects her and you, and a deleted message destroys a record.',
  },
  {
    ask: 'A concussed player is on Step 3 of the return-to-play ladder, and his headache comes back. What should happen?',
    replies: [
      'He goes back a step, and the clinician is told',
      'He moves on to Step 4 because he is nearly done',
      'He plays through it if the game is important',
      'He stops all activity for a month',
    ],
    right: 0,
    why: 'Returning symptoms send him back a step and call for his clinician. The ladder is a gate that each step must pass with no symptoms.',
  },
  {
    ask: 'A player weighs 160 pounds before a hot practice and 156 pounds after. What does the weight loss tell you?',
    replies: [
      'He lost 4%, which is far too much to fix',
      'He lost 0.4%, so there is nothing to worry about',
      'He lost 2.5%, which is over the 2% line, so he is dehydrated',
      'He lost 2.5%, which is under the 2% line, so he is fine',
    ],
    right: 2,
    why: '4 pounds ÷ 160 pounds = 0.025, or 2.5%. A loss of 2% or more signals dehydration, so he should be cooled and rehydrated before hard work.',
  },
  {
    ask: 'Lightning stops practice, and the last thunder you hear is at 3:48 PM. What is the earliest time play can restart?',
    replies: [
      '4:18 PM, if no more thunder comes',
      '4:00 PM, since the sky looks clear',
      '4:30 PM, to be safe',
      'As soon as the rain stops',
    ],
    right: 0,
    why: 'Wait 30 minutes from the last thunder. 3:48 plus 30 minutes is 4:18, and any new thunder restarts the count.',
  },
  {
    ask: 'You start as an assistant coach on Monday, and your background check is still pending. What should you do?',
    replies: [
      'Coach alone, since you have never had trouble',
      'Coach alone if a parent says it is fine',
      'Coach alone but tell no one it is pending',
      'Follow the club’s rule: wait for clearance, and help only alongside an already-cleared adult',
    ],
    right: 3,
    why: 'A pending check is not a cleared one. Ask the director how you may help meanwhile, and do not work alone with athletes until you are cleared.',
  },
  {
    ask: 'Which line belongs in an incident report?',
    replies: [
      'The other player was careless and probably caused a concussion',
      'At 10:20 Nia collided with another player, said her head hurt, and I removed her at 10:22',
      'Nobody was at fault and nothing needs to be done',
      'I am sure she will be fine by Monday',
    ],
    right: 1,
    why: 'Times, what the athlete said and what you did are facts. Blame, guesses and predictions are opinions that can hurt the player and you.',
  },
  {
    ask: 'A parent has complained about you to your athletic director. Which action counts as retaliation?',
    replies: [
      'Benching his son for a game to avoid more trouble',
      'Writing down what happened and gathering your records',
      'Replying only to your athletic director',
      'Treating his son exactly as before',
    ],
    right: 0,
    why: 'Punishing a player or family for complaining is retaliation, even when it feels like caution. Keep treating the player exactly as before and let the director handle contact.',
  },
  {
    ask: 'Which résumé line for the Team Safety Pack is honest and strong?',
    replies: [
      'Certified safety expert for youth sports',
      'Ran the safety department for a 40-kid league',
      'Wrote a three-page team safety pack and tested its emergency plan in a walk-through with a coach',
      'Prevented injuries for every athlete in the league',
    ],
    right: 2,
    why: 'It says what you did and how you checked it, and claims no title or result you could not prove. The others claim a credential, a job or an outcome you cannot back up.',
  },
];
