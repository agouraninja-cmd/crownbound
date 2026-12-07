// EMGT 302 — Leading Technical Teams & Organizations. Professor Marisol Quispe, the Echo Room, in the
// Proving Works. Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'emgt302-1',
    title: 'From engineer to manager',
    minutes: 13,
    goals: [
      'Say how the job changes when you lead engineers instead of only doing engineering',
      'Delegate a task with a clear outcome, limits and a check-in',
      'Plan the time a manager spends on one-on-ones',
    ],
    steps: [
      {
        say: 'Most engineers lead someone sooner or later. Today is the first step: what actually changes when you move from doing the work to leading it.',
        board: {
          title: 'From Engineer to Manager',
          lines: [
            'Your output becomes the team\'s output',
            'The job: clarity, context, support, removing blockers',
            'Delegate outcomes, not steps',
            'One-on-ones: the manager\'s main tool',
          ],
        },
      },
      { say: 'As an engineer you are rewarded for what you build. As a manager you are rewarded for what your team builds. That is a different job.' },
      { say: 'The common trap: the best engineer becomes manager, then keeps doing the best engineering. The team waits, and the manager burns out.' },
      {
        say: 'What does a manager do all day? Copy this list. None of it feels like engineering, and all of it is the work.',
        board: {
          title: 'What a technical manager does',
          lines: [
            'Sets direction: what matters, and why',
            'Makes the team\'s work visible and protected',
            'Hires, coaches, gives feedback',
            'Removes blockers others cannot',
            'Connects the team to the rest of the company',
          ],
        },
      },
      { say: 'Your calendar changes too. An engineer wants long, unbroken hours. A manager lives in short meetings. Both are real work. Plan for the switch.' },
      {
        check: {
          ask: 'A new manager spends most of her week fixing bugs herself, because she is faster than her team. What is the likely result?',
          replies: ['The team grows quickly', 'The company saves money', 'Nothing changes', 'The team stays dependent on her, and management work goes undone'],
          right: 3,
          why: 'She helps today and hurts tomorrow. The team does not learn, the real jobs of direction and coaching are skipped, and she becomes the bottleneck.',
        },
      },
      { say: 'The key skill is delegation. Handing off a task is not dumping it. A good hand-off leaves the person clear, able and trusted.' },
      {
        say: 'Here is a hand-off that works. Four parts. Copy them.',
        board: {
          title: 'A good delegation',
          lines: [
            'Outcome: what done looks like, and why it matters',
            'Limits: deadline, budget, what is not allowed',
            'Authority: what they may decide alone',
            'Check-in: when you will look, and how',
          ],
        },
      },
      {
        lab: {
          title: 'Delegating the test-rig build',
          at: 0,
          intro: 'Come to the demonstration table. Bea needs to hand a test-rig build to a junior engineer, Priya. Let us watch two ways to do it.',
          steps: [
            {
              do: 'Listen to the first hand-off',
              see: 'Bea says: "Build the rig. Use the old fixture. Wire it like last time. Ask me before changing anything." Priya nods, but looks unsure what the rig is for.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is missing from that hand-off?',
              replies: ['The outcome and why it matters, plus what Priya may decide alone', 'A longer deadline', 'More detailed wiring steps'],
              right: 0,
              why: 'It gave steps and no purpose. Priya cannot make a good choice without knowing the goal, and she cannot move without Bea\'s permission.',
            },
            {
              do: 'Listen to the second hand-off',
              see: 'Bea says: "We need to measure the speaker\'s output to within 1 dB by Friday. You can choose the fixture and wiring. Spend up to $200 without asking. Show me a plan on Wednesday."',
            },
            {
              do: 'Compare',
              ask: 'Why does the second hand-off work better?',
              replies: ['It is shorter', 'It names the outcome, limits, authority and a check-in, so Priya can decide for herself', 'It avoids giving a deadline'],
              right: 1,
              why: 'All four parts are there. Priya can act, make choices and know when to report. And she learns more than she would from step-by-step orders.',
            },
          ],
          record: 'In your own words: one task you could hand off, and what the outcome, limits, authority and check-in would be.',
          after: 'Delegate the outcome. Let the person find the route, and check in early enough to help.',
        },
      },
      { say: 'Delegation has levels: "do exactly this," or "recommend, I decide," or "decide, then tell me." Fit the level to the person and the risk.' },
      {
        check: {
          ask: 'A new hire is doing a risky production change for the first time. Which level of delegation fits best?',
          replies: ['Recommend a plan, and I will decide before anything runs', 'Decide and tell me afterward', 'No guidance at all', 'Do exactly what I did, step by step, forever'],
          right: 0,
          why: 'The risk is high and the experience is low, so keep the decision with you for now. As trust grows, move toward "decide, then tell me".',
        },
      },
      { say: 'Hand-offs also teach. When a person makes a call and it works, they grow. When it does not, you debrief it together, without blame.' },
      { say: 'The best tool for knowing your people is the one-on-one: a regular private meeting, usually weekly or every other week, mostly about them.' },
      {
        say: 'A one-on-one is their time, not a status report. Ask what is blocking them, how they feel about the work, and what they want to learn.',
        board: {
          title: 'The one-on-one',
          lines: [
            'Same time each week or two; never skip it lightly',
            'Their agenda first, yours second',
            'Ask: What is in your way? What do you want more of?',
            'Write down what you promise, and do it',
          ],
        },
      },
      {
        solve: {
          title: 'Time for one-on-ones',
          prompt: 'You manage 7 engineers. You hold a 30-minute one-on-one with each every week. How many hours a week is that in total?',
          answer: 3.5,
          unit: 'hours',
          hints: [
            'Total minutes: 7 people × 30 minutes.',
            '7 × 30 = 210 minutes. Divide by 60 to get hours.',
          ],
          solution: '7 × 30 min = 210 min. 210 ÷ 60 = 3.5 hours a week, about 9% of a 40-hour week.',
          after: 'Three and a half hours. That is a big chunk of a week, and still among the best-spent.',
        },
      },
      { say: 'Notice the math: ten reports at 30 minutes is five hours a week. Your span of control, the number of direct reports you have, has real limits.' },
      { pause: 'Questions? If you have been a lead, a captain or a group project coordinator, tell me what felt hardest to hand off.' },
      {
        note: {
          prompt: 'In your own words: what a manager does that an engineer does not, and why doing it yourself is not the answer.',
          example: 'A manager sets direction, removes blockers and coaches. Doing the work myself helps for a day, but the team learns nothing and I become the bottleneck.',
        },
      },
    ],
    recap: [
      'A manager is measured by the team\'s output, so the job is direction, support, coaching and removing blockers.',
      'Delegate the outcome with limits, authority and a check-in, and pick the level of control to fit the person and risk.',
      'The one-on-one is the main tool: regular, their agenda first, and you do what you promise.',
    ],
    words: [
      { term: 'delegation', means: 'giving someone responsibility for an outcome, with the authority to reach it' },
      { term: 'one-on-one', means: 'a regular private meeting between a manager and one report, mostly about the report' },
      { term: 'direct report', means: 'a person who answers directly to a given manager' },
      { term: 'bottleneck', means: 'a person or step that everything must pass through, slowing the whole team' },
      { term: 'blocker', means: 'something that stops a person from making progress on their work' },
      { term: 'span of control', means: 'the number of direct reports one manager has' },
    ],
    homework: {
      deed: 'Write a four-part delegation for a task you could hand to someone',
      how: 'Pick a real task from a team, club, family or work: planning an event, a report, a chore. Write the outcome, the limits, what the person may decide alone, and the check-in. Then hand it off in real life to one person, and note what they asked you.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'emgt302-2',
    title: 'Teams, communication and trust',
    minutes: 13,
    goals: [
      'Name the stages teams pass through and say what helps in each',
      'Run a technical meeting with an agenda, decisions and owned actions',
      'Give feedback that describes a situation, a behavior and its impact',
    ],
    steps: [
      {
        say: 'A team is more than a group of people. Today: how teams form, how they talk, and what builds the trust that lets them tell each other the truth.',
        board: {
          title: 'Teams, Communication and Trust',
          lines: [
            'Team stages',
            'Psychological safety',
            'Meetings that decide something',
            'Feedback: situation, behavior, impact',
          ],
        },
      },
      {
        say: 'Psychologist Bruce Tuckman mapped stages teams often pass through: a map, not a law. With Mary Ann Jensen he later added a fifth, adjourning.',
        board: {
          title: 'Tuckman\'s stages',
          lines: [
            'Forming: polite, unsure; needs clear goals and roles',
            'Storming: friction over how to work; needs honest talk',
            'Norming: habits settle; needs reinforcement',
            'Performing: smooth, trusting; needs autonomy',
          ],
        },
      },
      { say: 'Storming is not failure. A team that never disagrees may be hiding something. Keep the argument about the work, not the people.' },
      {
        check: {
          ask: 'Two engineers on a new team argue sharply about the design process. Which stage does this look like, and what is the best response?',
          replies: ['Forming; ignore it', 'Performing; praise it', 'Storming; bring it out, agree on how the team will decide', 'Adjourning; end the project'],
          right: 2,
          why: 'Friction over how to work is classic storming. Name the issue, let both be heard, and agree on a decision rule. Ignoring it lets it harden.',
        },
      },
      { say: 'Trust has a key ingredient: psychological safety, studied by Amy Edmondson of Harvard. People believe they will not be punished for speaking up.' },
      { say: 'Google studied its own teams, in Project Aristotle, and ranked safety first of five factors. Admitting mistakes early lets others fix them early.' },
      { say: 'A leader builds safety by example. Say "I was wrong about that." Thank the person who brings bad news. Never shoot the messenger.' },
      {
        lab: {
          title: 'Balancing a meeting like a mix',
          at: 2,
          intro: 'Come to the mixing desk. Teo is balancing a recording. A meeting is a mix of voices, and the same ideas apply.',
          steps: [
            {
              do: 'Raise one fader all the way',
              see: 'The loud vocal covers the guitar and the keys. You can hear the rest of the band is still playing, but you cannot hear what they add.',
            },
            {
              do: 'Compare to a meeting',
              see: 'Bea sketches it: one senior engineer talks for 25 of 30 minutes. The quiet new hire has a point about a bug, and nobody hears it.',
            },
            {
              do: 'Pick the leader\'s fix',
              ask: 'You run this meeting. What is the best move?',
              replies: ['Ask each person in turn for their view before the loudest speaks', 'Let it run, since the senior engineer knows most', 'End the meeting early'],
              right: 0,
              why: 'Like lowering the loud fader, you make room. Going around the table, or having people write ideas first, brings out information the team already holds.',
            },
            {
              do: 'Check the output',
              see: 'Teo brings up the quiet guitar. The mix opens up, and the song sounds fuller. A good team meeting does the same: more of the team\'s knowledge reaches the decision.',
            },
          ],
          record: 'In your own words: one way you could make room for a quiet person in your next group meeting.',
          after: 'A leader\'s job is to balance the mix, not to be the loudest channel.',
        },
      },
      { say: 'Trust also needs reliability. Do what you say, and say so when you cannot. Small kept promises add up faster than speeches.' },
      {
        say: 'Now the meeting itself. Most meetings fail because nobody knows why they are there. Copy this structure.',
        board: {
          title: 'A meeting that decides something',
          lines: [
            'Purpose: the decision or question, sent in advance',
            'Right people only; one person keeps time',
            'Decide, do not just discuss',
            'Notes: decisions, actions, an owner and a date each',
            'Send them the same day',
          ],
        },
      },
      { say: 'An action without an owner and a date is a wish. "We should look into the power supply" becomes "Marcus tests supply B by Thursday."' },
      { say: 'Communication also has a cost. Every added person adds links between people. Big groups spend their time keeping each other informed.' },
      {
        say: 'Count the links: with n people, there are n(n − 1) ÷ 2 pairs who might need to talk. Five people: 5 × 4 ÷ 2 = 10 links.',
        board: {
          title: 'Communication links',
          lines: [
            'links = n × (n − 1) ÷ 2',
            '5 people: 5 × 4 ÷ 2 = 10',
            '6 people: 6 × 5 ÷ 2 = 15',
            'Adding one person to 5 adds 5 links',
          ],
        },
      },
      {
        solve: {
          title: 'Links in a larger team',
          prompt: 'A project grows from 5 people to 9. How many pairs of people could need to communicate with each other on the team of 9?',
          answer: 36,
          unit: 'pairs',
          hints: [
            'Use n × (n − 1) ÷ 2 with n = 9.',
            '9 × 8 = 72. Half of that is the answer.',
          ],
          solution: 'links = 9 × 8 ÷ 2 = 72 ÷ 2 = 36. The team grew by 4 people but the links grew from 10 to 36, more than tripling.',
          after: 'Thirty-six. This is why big teams split into smaller ones with clear owners.',
        },
      },
      {
        say: 'Last tool: feedback. People can use feedback only when it is specific. A simple pattern is situation, behavior, impact. Copy it.',
        board: {
          title: 'Feedback: SBI',
          lines: [
            'Situation: when and where',
            'Behavior: what you saw or heard, not a guess at motive',
            'Impact: the effect on you, the team or the work',
            '"In Tuesday\'s review you interrupted Kim three times; she',
            'stopped sharing her results."',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best piece of feedback for a teammate who often misses deadlines?',
          replies: ['You are unreliable.', 'You clearly do not care about this team.', 'Try harder next time.', 'On the last two releases, your part arrived a day late, so the tests ran over the weekend.'],
          right: 3,
          why: 'It names the situation and behavior and the impact, and judges no motive. "Unreliable" and "do not care" are labels that put people on defense.',
        },
      },
      { say: 'Feedback looks back. Goals look ahead. A clear goal says what, by when, and how you will both know it is done.' },
      { say: '"Get better at design" is a wish. "Lead the power-module design review by March, with two peers saying they could follow it" is a goal.' },
      { pause: 'Questions? Feedback is the hardest part for most new leads, so try a sentence out loud if you like.' },
      {
        note: {
          prompt: 'Write one piece of feedback you could give someone, using situation, behavior and impact. Keep it about what you saw.',
          example: 'In yesterday\'s standup you said "that is wrong" about Sam\'s idea without a reason, and he went quiet for the rest of the meeting.',
        },
      },
    ],
    recap: [
      'Teams often move through forming, storming, norming and performing; storming is normal, and a leader keeps the debate on the work.',
      'Psychological safety lets people speak up; a good meeting has a purpose, a decision, and actions with owners and dates.',
      'With n people there are n(n − 1) ÷ 2 links; give feedback as situation, behavior, impact, and set goals with a what, a date and a measure.',
    ],
    words: [
      { term: 'psychological safety', means: 'the shared belief that you can speak up or admit a mistake without being punished' },
      { term: 'forming', means: 'the first team stage: people are polite and unsure of roles' },
      { term: 'storming', means: 'the stage where disagreements about how to work come out into the open' },
      { term: 'action item', means: 'a task from a meeting with a named owner and a due date' },
      { term: 'feedback', means: 'specific information about someone\'s work or behavior and its effect' },
      { term: 'SBI', means: 'situation, behavior, impact: a pattern for giving clear feedback' },
      { term: 'goal', means: 'what someone will achieve, by when, and how you will both know it is done' },
    ],
    homework: {
      deed: 'Run one 20-minute meeting with an agenda and written actions',
      how: 'Call a short meeting for a group you are in: a club, study group or project. Send the purpose and agenda a day ahead. Make sure every person speaks once. At the end write each decision and each action with an owner and a date, and send the notes the same day.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'emgt302-3',
    title: 'Negotiation and conflict',
    minutes: 13,
    goals: [
      'Separate positions from interests in a disagreement',
      'Find the zone of possible agreement and know your walk-away option',
      'Choose a conflict style to fit the situation',
    ],
    steps: [
      {
        say: 'Engineers negotiate all the time, over schedules, budgets and who owns what. Today: how to disagree well and still reach a deal.',
        board: {
          title: 'Negotiation and Conflict',
          lines: [
            'Positions vs interests',
            'Your best alternative: BATNA',
            'The zone of possible agreement',
            'Five ways people handle conflict',
          ],
        },
      },
      { say: 'Most arguments are fought over positions: what each side says it wants. Underneath are interests: why. Interests give you more room.' },
      {
        say: 'The classic example is two people who both want the only orange. One wants the juice. The other wants the peel for baking. Both can win.',
        board: {
          title: 'Positions and interests',
          lines: [
            'Position: "I need the orange."',
            'Interest: juice? peel? a snack?',
            'Positions clash; interests often fit together',
            'Ask "why?" and "what would that give you?"',
          ],
        },
      },
      { say: 'Stay calm and curious. Attack the problem, not the person. "The schedule does not work" opens a talk; "you are wrong" closes it.' },
      { say: 'This comes from Fisher and Ury\'s book Getting to Yes. Their advice: be soft on people, hard on the problem, and look for options both sides gain from.' },
      {
        check: {
          ask: 'The hardware lead says, "I need the full 12 weeks for testing." What question best finds her interest?',
          replies: ['Why are you so slow?', 'Can I have 8 weeks?', 'What would the extra time let you do that a shorter test would not?', 'Who told you 12?'],
          right: 2,
          why: 'It asks for the reason behind the number. She may need one specific test that can be run in parallel or by a vendor, which opens options a flat "no" never would.',
        },
      },
      {
        lab: {
          title: 'The schedule-or-scope negotiation',
          at: 0,
          intro: 'Come to the demonstration table. Bea and the test lead are in a standoff. Bea wants the product done in 8 weeks; the lead wants 12.',
          steps: [
            {
              do: 'Hear the positions',
              see: 'Bea: "Eight weeks or we lose the customer." The test lead: "Twelve weeks or I cannot sign off." They are repeating themselves louder each time.',
            },
            {
              do: 'Ask about interests',
              see: 'Asked why, Bea finds the customer wants a demo at a trade show in 8 weeks, not a finished product. The test lead needs safety tests done before shipping, not before a demo.',
            },
            {
              do: 'Find the deal',
              ask: 'Which proposal serves both sets of interests?',
              replies: ['Split the difference at 10 weeks for everything', 'Deliver a demo unit at 8 weeks; ship the finished product at 12 after full testing', 'Skip the safety tests'],
              right: 1,
              why: 'The customer gets the demo; the lead gets full testing before shipping. Splitting the difference at 10 satisfies neither, and skipping safety is not on the table.',
            },
            {
              do: 'Check the alternative',
              see: 'If talks fail, Bea\'s fallback is to use an older product at the show. That is her BATNA, her best alternative to a negotiated agreement. It is weak, so she needs a deal.',
            },
            {
              do: 'Think about leverage',
              ask: 'What happens to your power if you do not know your fallback option?',
              replies: ['It falls: you cannot tell a good offer from a bad one', 'It rises, because you can bluff', 'Nothing changes'],
              right: 0,
              why: 'Your BATNA is your walk-away line. Without it you may accept less than you could get elsewhere, or refuse a deal better than your alternative.',
            },
          ],
          record: 'In your own words: the interests behind the two positions, and the deal that served both.',
          after: 'The deal came from asking why. Positions fight; interests usually have a fit.',
        },
      },
      {
        say: 'Now some numbers. Each side has a limit. The seller will not go below their minimum; the buyer will not pay above their maximum. Copy this.',
        board: {
          title: 'Zone of possible agreement',
          lines: [
            'Vendor will accept at least $38,000 (their walk-away)',
            'You will pay at most $50,000 (yours)',
            'Zone: $38,000 to $50,000, a width of $12,000',
            'No zone = no deal; fix the problem or walk away',
          ],
        },
      },
      {
        solve: {
          title: 'The zone of agreement',
          prompt: 'A contractor will not accept less than $21,500 for a job. Your budget will not go above $26,000. How wide, in dollars, is the zone of possible agreement?',
          answer: 4500,
          unit: 'dollars',
          hints: [
            'The zone runs from the lower limit up to the upper limit.',
            '26,000 minus 21,500.',
          ],
          solution: 'The zone is $21,500 to $26,000. Width = 26,000 − 21,500 = $4,500. Any price in that range beats both sides walking away.',
          after: 'A $4,500 zone. Where you land inside it depends on information, preparation and patience.',
        },
      },
      { say: 'Prepare before you sit down. Know your interests, their likely ones, your walk-away, and two or three options you could offer.' },
      { say: 'The first number on the table pulls the final price toward it. That is anchoring. Do your homework on fair ranges, so you anchor with a reason.' },
      { say: 'Never reveal your walk-away number. Do reveal your reasons. Reasons can be tested, and good ones move a fair person.' },
      { say: 'Listen more than you talk. Say back what you heard: "So the real worry is the safety sign-off." People soften when they feel understood.' },
      { say: 'Not all conflicts are deals. Sometimes two people just clash. Researchers Thomas and Kilmann described five styles. Copy them.' },
      {
        say: 'There is no best style. Each fits some situations. The mistake is using one style for everything.',
        board: {
          title: 'Five conflict styles',
          lines: [
            'Competing: I win. For emergencies, safety',
            'Collaborating: solve it together. For big, shared goals',
            'Compromising: meet in the middle. When time is short',
            'Avoiding: leave it. For trivial or heated moments',
            'Accommodating: give way. When you are wrong or it matters little',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate wants a typo fixed in a comment; you think the code is fine. A launch is tomorrow. Which style fits best?',
          replies: ['Accommodating: fix the typo and move on', 'Competing, until you win', 'Avoiding by deleting the comment', 'Collaborating in a long meeting'],
          right: 0,
          why: 'The issue is small and time matters. Giving way costs a minute and keeps goodwill. Save collaboration for problems that are big enough to deserve the time.',
        },
      },
      { pause: 'Questions? Negotiations are easy to talk about and hard to do, so ask about a real one in your own life.' },
      {
        explain: {
          ask: 'Explain the difference between a position and an interest, and why asking about interests can unlock a deal.',
          look: ['position', 'interest', 'why', 'option', 'both'],
          model: 'A position is what someone says they want; an interest is the reason behind it. Two positions can clash while the interests fit together, so asking why reveals options where both sides gain.',
        },
      },
    ],
    recap: [
      'Positions clash, interests often fit; ask why and look for options both sides gain from.',
      'Know your BATNA, your best alternative; a deal is possible only inside the zone between the two sides\' limits.',
      'Five conflict styles (competing, collaborating, compromising, avoiding, accommodating) each fit some situations.',
    ],
    words: [
      { term: 'position', means: 'what a person says they want in a negotiation' },
      { term: 'interest', means: 'the reason or need behind a position' },
      { term: 'BATNA', means: 'best alternative to a negotiated agreement: what you will do if no deal is reached' },
      { term: 'zone of possible agreement', means: 'the range of outcomes both sides would prefer to walking away' },
      { term: 'anchoring', means: 'the pull of the first number named on later offers' },
      { term: 'collaborating', means: 'a conflict style that works with the other side to meet both sides\' needs' },
    ],
    homework: {
      deed: 'Prepare a real negotiation with positions, interests and a BATNA',
      how: 'Pick something you will really negotiate: a price, a deadline, a chore split, a job offer. Write your position and interest, guess the other side\'s two, your BATNA and your walk-away number. Then hold the conversation and write down which interest turned out to matter most.',
      link: 'https://www.pon.harvard.edu/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'emgt302-4',
    title: 'Strategy, innovation and roadmaps',
    minutes: 13,
    goals: [
      'Say what a strategy is and why choosing what not to do is part of it',
      'Score and rank projects with a simple prioritization formula',
      'Lay out a simple now-next-later technology roadmap',
    ],
    steps: [
      {
        say: 'A team that does everything does nothing well. Today: how a technical organization chooses what to build, and shows the plan to others.',
        board: {
          title: 'Strategy, Innovation and Roadmaps',
          lines: [
            'Strategy = choices, including what to leave out',
            'Prioritizing with a score',
            'Balancing now and future work',
            'A roadmap: now, next, later',
          ],
        },
      },
      { say: 'A strategy is not a wish list. It is a set of choices: where we will compete, what we will do, and, just as important, what we will not do.' },
      { say: 'Every yes costs a no, and what you give up is the opportunity cost. A team of eight can do only so much, so pick the work that matters most.' },
      { say: 'Strategy also answers "why us?" A team with no edge over the alternatives is just busy.' },
      {
        say: 'Start from three questions. If you cannot answer them, no roadmap will save you. Copy them.',
        board: {
          title: 'Three strategy questions',
          lines: [
            'Who are we building for?',
            'What problem of theirs do we solve better than others?',
            'What will we say no to, to stay focused?',
          ],
        },
      },
      {
        check: {
          ask: 'A team lists 14 projects and says "all are top priority." What is the real issue?',
          replies: ['The list is too short', 'The team is too small to list so many', 'They need a longer meeting', 'No choices have been made, so nothing is actually a priority'],
          right: 3,
          why: 'If everything is first, nothing is. Prioritizing means ranking, and ranking means some good ideas wait or die.',
        },
      },
      { say: 'To rank fairly, many teams score each idea. One common method is RICE. It stands for reach, impact, confidence and effort.' },
      {
        say: 'Reach is how many people it touches in a period. Impact is how much for each. Confidence is how sure you are. Effort is the cost in person-months.',
        board: {
          title: 'RICE score',
          lines: [
            'Reach: users per quarter',
            'Impact: 0.25 minimal, 0.5 low, 1 medium, 2 high, 3 massive',
            'Confidence: 100%, 80%, 50% (a guess)',
            'Effort: person-months',
            'RICE = Reach × Impact × Confidence ÷ Effort',
          ],
        },
      },
      {
        say: 'Example. Reach 2,000, impact 2, confidence 80%, effort 4 person-months. 2,000 × 2 × 0.8 = 3,200. Divide by 4: a score of 800.',
        board: {
          title: 'Worked example',
          lines: [
            'Project: faster setup wizard',
            '2,000 × 2 × 0.8 ÷ 4 = 800',
            'Higher score = more value for the cost',
            'A score is a conversation starter, not a verdict',
          ],
        },
      },
      {
        solve: {
          title: 'Score a project',
          prompt: 'Reach 1,500 users, impact 3, confidence 50%, effort 5 person-months. What is the RICE score?',
          answer: 450,
          hints: [
            'Multiply reach × impact × confidence: 1,500 × 3 × 0.5.',
            '1,500 × 3 × 0.5 = 2,250. Divide by the effort.',
          ],
          solution: 'RICE = 1,500 × 3 × 0.5 ÷ 5 = 2,250 ÷ 5 = 450. Low confidence (50%) cut the score in half, which is the point: a guess should count for less.',
          after: '450. Compare that to the 800 before, and you can see why the wizard goes first.',
        },
      },
      {
        check: {
          ask: 'Two projects have equal reach and impact. One has 100% confidence, the other 50%, same effort. Which scores higher on RICE?',
          replies: ['The 50% one', 'The 100% one, twice as high', 'They tie', 'It depends on the team\'s mood'],
          right: 1,
          why: 'Confidence multiplies the score. At 100% it is double the 50% one, because a sure thing is worth more than a guess.',
        },
      },
      { say: 'Scores can be gamed, so use them to start a discussion. If a high-scoring idea feels wrong, find out what the score missed.' },
      { say: 'Innovation needs room. If every hour goes to this quarter\'s features, the next big thing never gets built. Protect some future work.' },
      {
        say: 'A simple way to balance: three horizons. Keep the core healthy, build the next product, and plant seeds for later. Copy them.',
        board: {
          title: 'Three horizons',
          lines: [
            'Horizon 1: improve what pays the bills today',
            'Horizon 2: grow the next product or market',
            'Horizon 3: small bets on ideas that may matter later',
            'Mix decided by leaders, not left to chance',
          ],
        },
      },
      {
        lab: {
          title: 'Building a roadmap at the wall',
          at: 0,
          intro: 'Come to Bea\'s wall of charts. She has sticky notes for six projects and three columns: Now, Next and Later. We will place them.',
          steps: [
            {
              do: 'Read the six notes',
              see: 'Fix the crash on startup. Add Bluetooth pairing. Redesign the app. Cut manufacturing cost. Research a new sensor. Write the user guide.',
            },
            {
              do: 'Place the urgent one',
              ask: 'Which note goes in Now?',
              replies: ['Research a new sensor', 'Fix the crash on startup', 'Redesign the app'],
              right: 1,
              why: 'A crash on startup hurts every user today and costs trust. Work that protects the core product and is already understood belongs in Now.',
            },
            {
              do: 'Place the research',
              see: 'Bea moves "Research a new sensor" to Later. It is a seed with unclear payoff. It stays on the wall, so it is not forgotten, but it gets no promised date.',
            },
            {
              do: 'Place the rest',
              see: 'The user guide joins the crash fix in Now, since the next release needs it. Bluetooth pairing and the cost cut go in Next. The redesign goes to Later.',
            },
            {
              do: 'Explain the columns',
              ask: 'Why use Now, Next and Later instead of exact dates for everything?',
              replies: ['Because dates are illegal', 'Because the team dislikes calendars', 'Because the further out the work, the less certain it is, so a promise would mislead'],
              right: 2,
              why: 'A near item has a firm plan; a far item is a direction. Showing that honestly keeps customers and managers from taking a guess as a promise.',
            },
          ],
          record: 'In your own words: three things you would put in Now, Next and Later for a project of your own.',
          after: 'A roadmap shows choices and order, not a contract. Update it as you learn.',
        },
      },
      { say: 'Say the roadmap out loud to people outside the team. If they cannot repeat the top three items, the plan is not clear yet.' },
      { pause: 'Questions? If you have a project or club that wants to do ten things, bring it up and we will rank it.' },
      {
        note: {
          prompt: 'In your own words: what a strategy is, one thing you would say no to in your own life, and why.',
          example: 'A strategy is a set of choices. I would say no to a third club this year so I can do my two current ones well.',
        },
      },
    ],
    recap: [
      'A strategy is a set of choices, including what to leave out; every yes costs a no.',
      'RICE = reach × impact × confidence ÷ effort ranks projects; treat the score as the start of a discussion.',
      'Protect some future work (three horizons) and show the plan as Now, Next and Later, a direction, not a contract.',
    ],
    words: [
      { term: 'strategy', means: 'a set of choices about where to compete and what to do, and what not to do' },
      { term: 'roadmap', means: 'a plan showing what a team intends to work on and roughly in what order' },
      { term: 'prioritization', means: 'ranking work so the most valuable gets done first' },
      { term: 'RICE', means: 'a score: reach × impact × confidence ÷ effort' },
      { term: 'three horizons', means: 'a way to balance today\'s core work, the next product and long-shot bets' },
      { term: 'opportunity cost', means: 'the value of the best option you give up by choosing another' },
    ],
    homework: {
      deed: 'Rank six real projects with RICE and draw a now-next-later board',
      how: 'List six things you could work on in the next quarter: school, a side project, a club. Score each with reach, impact, confidence and effort, then compute RICE. Place them in Now, Next and Later columns on paper. Cross out the one you will say no to, and write why.',
    },
  },
  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'emgt302-5',
    title: 'Practice: delegating without taking it back',
    minutes: 13,
    goals: [
      'Spot reverse delegation and hand the next move back to its owner',
      'Write a complete delegation message for a realistic engineering task',
      'Budget the hours your one-on-ones and check-ins really cost',
    ],
    steps: [
      {
        say: 'Unit one gave you the four-part hand-off. Today we use it on harder cases, where delegation quietly comes undone.',
        board: {
          title: 'Practice: Delegation That Sticks',
          lines: [
            'The four parts: outcome, limits, authority, check-in',
            'Today: the traps that undo a hand-off',
            'A worked example, then you write one',
            'Then the hours it all costs',
          ],
        },
      },
      { say: 'The most common trap has a famous name. In 1974, Oncken and Wass wrote in Harvard Business Review about "the monkey on your back".' },
      {
        say: 'An engineer stops you in the hall: "We have a problem with the test data." You say, "Let me think about it." Whose move is it now?',
        board: {
          title: 'Reverse delegation',
          lines: [
            'Report: "We have a problem."',
            'Manager: "Let me think about it."',
            'The next move is now the manager\'s',
            'Fix: "What do you recommend? Bring it Thursday."',
          ],
        },
      },
      { say: 'It is now yours. Do that ten times a week and your team waits on you all day. Hand the next step back, with support, not a shrug.' },
      {
        check: {
          ask: 'An engineer says, "The supplier sent the wrong part. What should I do?" What reply keeps the task with her?',
          replies: ['"Leave it with me."', '"What are your options? Pick one and tell me by noon."', '"I will call the supplier myself."', '"Ask someone else."'],
          right: 1,
          why: 'It asks her to think and decide, and sets a time to report back. You stay available, but the next move is hers, and she learns to solve it.',
        },
      },
      { say: 'The second trap is the check-in that comes too late. If the first look is on the deadline, any mistake is already baked in.' },
      {
        say: 'Here is a worked example. The task: move the team\'s build server to a cloud service. Read it and find the four parts.',
        board: {
          title: 'Worked example',
          lines: [
            'Goal: builds run in the cloud by June 30, under 10 min',
            'Limits: up to $400 a month; no downtime on release days',
            'You decide: provider, setup, how to test it',
            'Check-ins: plan Monday, a trial build by June 12',
          ],
        },
      },
      { say: 'Notice two check-ins: an early one on the plan, and one on a first result. Early looks catch a wrong turn while it is cheap.' },
      { say: 'Notice also what is missing: no steps. It does not say which provider or how to set it up. That is the engineer\'s to work out.' },
      { say: 'Now you write one. Use a number for done, so you and the engineer will agree without a debate when it is done.' },
      {
        code: {
          title: 'Write a delegation message',
          kind: 'write',
          prompt: 'Your team must add automatic tests for the payment module. Write a short message handing it to Sam, a mid-level engineer. Include the outcome, a deadline, a limit, what Sam may decide, and a check-in.',
          starter: 'Hi Sam, could you look at the payment tests?',
          tests: [
            { name: 'About 40 to 130 words', words: [40, 130] },
            { name: 'Gives a deadline (by a day or date)', uses: '\\bby (monday|tuesday|wednesday|thursday|friday|the \\d|\\w+ \\d)', flags: 'i' },
            { name: 'Says what done looks like (a number or percent)', uses: '\\d+ ?(%|percent)', flags: 'i' },
            { name: 'Says what Sam may decide', uses: 'you (can|may|decide|choose|pick)', flags: 'i' },
            { name: 'Names a check-in', uses: 'check[- ]?in|show me|walk me through|review', flags: 'i' },
          ],
          hints: [
            'Start with the outcome: what will be true when this is done, as a number.',
            'Add one limit (hours, money, or what must not change) and say what Sam may choose alone.',
            'End with an early check-in: "Show me your plan by Wednesday."',
          ],
          solution: 'Hi Sam, I would like you to own the payment tests. Done means 80% of the payment module is covered by automatic tests that run on every pull request, by Friday the 14th. Keep it under three days of work and do not change the payment code itself. You can choose the test framework and how to structure the tests. Show me a short plan on Tuesday, and we will check in again Thursday.',
          review: 'Look for all four parts: a measurable outcome, a limit, clear authority and an early check-in. Praise a check-in before the deadline.',
          after: 'Outcome, limits, authority, check-in. Sam knows the goal and can move without asking you at every step.',
        },
      },
      { say: 'Now check your own hand-offs. Before you send one, read it as the other person would, knowing nothing you know.' },
      {
        say: 'Ask yourself these four questions every time.',
        board: {
          title: 'Check your hand-off',
          lines: [
            'Could they tell, alone, when it is done?',
            'Do they know what they must not do?',
            'Do they know what they may decide?',
            'Is the first check-in early enough to help?',
          ],
        },
      },
      { say: 'Delegation is not free. Every report, one-on-one and check-in takes your hours. Let us budget them honestly.' },
      {
        solve: {
          title: 'The real cost of one-on-ones',
          prompt: 'You lead 9 engineers. Each weekly one-on-one is 30 minutes, and you spend 10 more minutes preparing and writing notes for each. How many hours a week does this take?',
          answer: 6,
          unit: 'hours',
          hints: [
            'Each person costs 30 + 10 minutes a week.',
            '9 × 40 = 360 minutes. Divide by 60.',
          ],
          solution: 'Each person: 30 + 10 = 40 minutes. 9 × 40 = 360 minutes. 360 ÷ 60 = 6 hours a week, 15% of a 40-hour week.',
          after: 'Six hours. Prep counts too, and it is the part new managers forget.',
        },
      },
      {
        check: {
          ask: 'A manager with 14 reports has no time left for planning. Which fix makes most sense?',
          replies: ['Cancel all one-on-ones', 'Work evenings forever', 'Make one or two senior engineers leads, each with a few reports', 'Stop delegating'],
          right: 2,
          why: 'A span that wide crowds out the rest of the job. Growing leads spreads the coaching load and gives senior engineers a new step in their careers.',
        },
      },
      { pause: 'Questions? Think of a time someone handed you a task badly. Which of the four parts was missing?' },
      {
        note: {
          prompt: 'In your own words: what reverse delegation is, and the sentence you will use to hand the next move back.',
          example: 'It is when a problem lands on me because I said I would think about it. I will say: "What do you recommend? Tell me by Thursday."',
        },
      },
    ],
    recap: [
      'Reverse delegation hands the next move to you; ask "what do you recommend?" and set a time to report.',
      'A good hand-off names a measurable outcome, limits, authority and an early check-in.',
      'Read your hand-off as the other person would before you send it.',
      'Count one-on-ones with their prep; a span too wide calls for leads.',
    ],
    words: [
      { term: 'reverse delegation', means: 'when a task handed to a report drifts back to the manager' },
      { term: 'outcome', means: 'what will be true when the work is done, ideally measurable' },
      { term: 'check-in', means: 'a planned moment to look at progress together' },
      { term: 'team lead', means: 'a senior engineer who guides a few others while still doing technical work' },
    ],
    homework: {
      deed: 'Hand off one real task in writing and catch one reverse delegation',
      how: '1. Pick a real task you could hand to someone at work, school, a club or home. 2. Write the hand-off with all four parts, then read it as they would and fix any gap. 3. Send it. 4. During the week, notice one moment when a problem drifted back to you, and write the sentence you used, or should have used, to hand it back. Keep both in your notebook.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'emgt302-6',
    title: 'Practice: meetings and feedback that land',
    minutes: 13,
    goals: [
      'Work out what a recurring meeting costs and decide if it earns it',
      'Turn vague feedback into situation, behavior and impact',
      'Catch the common feedback mistakes before you speak',
    ],
    steps: [
      {
        say: 'Two skills from unit one, under real pressure: meetings that earn their cost, and feedback people can actually use.',
        board: {
          title: 'Practice: Meetings and Feedback',
          lines: [
            'A meeting has a price in hours',
            'Agenda, decisions, owned actions',
            'Feedback: situation, behavior, impact',
            'The mistakes that make feedback fail',
          ],
        },
      },
      { say: 'Start with a number. A meeting costs everyone in it their time. Multiply the people by the hours and by what an hour of their time costs.' },
      {
        say: 'Here is a worked example. Copy how it is built.',
        board: {
          title: 'Worked example: a status meeting',
          lines: [
            '6 engineers × 1 hour × $80 an hour = $480',
            'Held weekly, 48 weeks a year',
            '$480 × 48 = $23,040 a year',
            'Could a written update do the same job?',
          ],
        },
      },
      {
        solve: {
          title: 'What a stand-up costs',
          prompt: 'A daily stand-up has 8 people for 15 minutes, five days a week, 48 weeks a year. Their time costs $90 an hour. What does it cost in a year, in dollars?',
          answer: 43200,
          unit: 'dollars',
          hints: [
            'One stand-up: 8 people × 0.25 hours × $90.',
            'That is $180 a day. Multiply by 5 days and by 48 weeks.',
          ],
          solution: 'One meeting: 8 × 0.25 h × $90 = $180. A week: 180 × 5 = $900. A year: 900 × 48 = $43,200.',
          after: '$43,200 a year. Worth it if it unblocks people daily; not if it is a status report read aloud.',
        },
      },
      { say: 'That is not a reason to cancel every meeting. It is a reason to make each one decide something, and to drop the ones that do not.' },
      {
        check: {
          ask: 'A weekly meeting ends each time with "let\'s keep discussing". What is the best first fix?',
          replies: ['Make it longer', 'Invite more people', 'Hold it daily', 'Put the decision needed on the agenda and end with owners and dates'],
          right: 3,
          why: 'A meeting with no decision named drifts. State the decision up front, decide or name who will, and close with each action\'s owner and date.',
        },
      },
      { say: 'Now feedback. You learned situation, behavior, impact. The hard part is that our first draft is almost always vague or a judgment.' },
      {
        say: 'Watch a vague note become a useful one.',
        board: {
          title: 'From vague to useful',
          lines: [
            'Vague: "You need to be more of a team player."',
            'Situation: "In Tuesday\'s design review,"',
            'Behavior: "you cut off Ana twice before she finished."',
            'Impact: "She stopped talking, and we lost her data."',
          ],
        },
      },
      { say: 'Read the bottom three lines together. Each is a fact someone else in the room would agree on. That is the test of good feedback.' },
      { say: 'Mistake one: labels like "lazy" or "negative". People defend against a label. They can change a behavior.' },
      { say: 'Mistake two: the sandwich, praise then criticism then praise. People learn to wait for the "but". Give praise and correction each on its own.' },
      { say: 'Mistake three: waiting. Feedback a month late is history. Give it within a day or two, in private if it corrects, and ask for their side.' },
      {
        code: {
          title: 'Rewrite feedback with SBI',
          kind: 'write',
          prompt: 'A teammate has pushed code twice this week without running the tests, and the build broke both times. Rewrite this vague feedback as situation, behavior and impact, then ask for their view.',
          starter: 'You are careless with the build.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names when it happened', uses: 'monday|tuesday|wednesday|thursday|friday|this week|yesterday|today', flags: 'i' },
            { name: 'Describes what they did', uses: 'push|merg|commit', flags: 'i' },
            { name: 'Says the effect', uses: 'broke|failed|block|lost|wait', flags: 'i' },
            { name: 'Asks for their view', uses: '\\?' },
            { name: 'No labels', lacks: 'careless|lazy|sloppy|always', flags: 'i' },
          ],
          hints: [
            'Begin with when: "On Tuesday and again on Thursday..."',
            'Say what was seen, not what it means about them: "you pushed without running the tests."',
            'Name the effect, then ask a real question: "What got in the way?"',
          ],
          solution: 'On Tuesday and again on Thursday, you pushed changes to main without running the tests first. Both times the build broke, and four people waited about an hour before they could merge. I know the week has been busy. What got in the way of running the tests, and what would help?',
          review: 'Check for a specific time, an observed action with no label, a concrete effect on others, and a sincere question.',
          after: 'Nothing in it to argue with, and a real question at the end. That is feedback a person can use.',
        },
      },
      {
        check: {
          ask: 'Which piece of feedback is most likely to be acted on?',
          replies: ['"Great job, but your docs are bad, but great job."', '"In yesterday\'s handoff you skipped the setup steps; the new hire lost an hour."', '"You are not detail oriented."', '"Do better next time."'],
          right: 1,
          why: 'It names when, what was done and the effect, with no label and no sandwich. The person knows exactly what to change.',
        },
      },
      {
        say: 'Last, check your own draft before you say it. Run these four questions.',
        board: {
          title: 'Check your feedback',
          lines: [
            'Is there a label or a guess at motive? Cut it.',
            'Could they picture the exact moment?',
            'Is the impact real and specific?',
            'Does it end with a question?',
          ],
        },
      },
      { say: 'Praise gets the same care. "Good job" is pleasant. "Your test plan caught the bug before release" tells them what to keep doing.' },
      { pause: 'Questions? Which of the three mistakes do you make most? Most of us have a favorite.' },
      {
        explain: {
          ask: 'Explain why "you were rude in the meeting" works worse than describing the behavior and its impact.',
          look: ['label', 'behavior', 'impact', 'defend', 'change'],
          model: '"Rude" is a label, so the person defends against it and argues. Describing the behavior and its impact gives them something concrete they can see and change, without attacking who they are.',
        },
      },
    ],
    recap: [
      'A meeting costs people × hours × hourly cost; make each one decide something or drop it.',
      'Turn vague feedback into situation, behavior and impact, and end with a question.',
      'Avoid labels, the praise sandwich and waiting too long.',
    ],
    words: [
      { term: 'meeting cost', means: 'the number of people times the hours times what an hour of their time costs' },
      { term: 'stand-up', means: 'a short daily team meeting, usually 15 minutes, about progress and blockers' },
      { term: 'label', means: 'a word that judges a person, such as lazy or rude, rather than describing an act' },
      { term: 'feedback sandwich', means: 'criticism wrapped in praise; it tends to hide the message' },
    ],
    homework: {
      deed: 'Price one recurring meeting and give one piece of SBI feedback',
      how: '1. Pick a meeting you attend often (class group, club, work). Count people and length, estimate an hourly value, and work out its yearly cost. 2. Write one change that would make it decide more. 3. Write one piece of feedback (praise counts) as situation, behavior, impact and a question, and give it to the person within two days. 4. Note what they said.',
      link: 'https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'emgt302-7',
    title: 'Practice: negotiating more than one issue',
    minutes: 14,
    goals: [
      'Work out your real walk-away number from your BATNA',
      'Trade across several issues so both sides gain',
      'Help two teammates settle a conflict about the work',
    ],
    steps: [
      {
        say: 'Real negotiations are rarely about one number. Today: deals with several issues, and a conflict you help two people settle.',
        board: {
          title: 'Practice: Negotiation and Conflict',
          lines: [
            'From BATNA to a walk-away number',
            'Several issues: trade what you value less',
            'Mediating two teammates',
            'Mistakes: splitting every difference',
          ],
        },
      },
      { say: 'First, your walk-away number. It is not a feeling. It comes from your BATNA, priced in full, including the cost of switching.' },
      {
        say: 'Here is a worked example. Copy it.',
        board: {
          title: 'Worked example: the walk-away',
          lines: [
            'Vendor A is the one you want',
            'BATNA: Vendor B quotes $30,000',
            'Switching to B costs $4,000 in rework',
            'So A is worth up to $34,000 to you',
          ],
        },
      },
      {
        solve: {
          title: 'Your walk-away and the zone',
          prompt: 'Your BATNA is a second firm at $45,000, plus $5,000 to retrain the team on its tools. The firm you prefer will not go below $41,000. How wide, in dollars, is the zone of possible agreement?',
          answer: 9000,
          unit: 'dollars',
          hints: [
            'Your walk-away is the full cost of your BATNA: 45,000 + 5,000.',
            'Your walk-away is $50,000. The zone runs from $41,000 to $50,000.',
          ],
          solution: 'Walk-away = 45,000 + 5,000 = $50,000. The other side\'s floor is $41,000. Zone = 50,000 − 41,000 = $9,000.',
          after: '$9,000 of room, found by pricing the BATNA in full. Leave out the retraining and you would think the room was only $4,000.',
        },
      },
      { say: 'Now add issues. Suppose you also care about the delivery date and months of support. More issues sound harder. They usually make a deal easier.' },
      { say: 'Why? Because the two sides rarely value each issue the same. You trade what is cheap for you and dear to them, and they do the same.' },
      {
        say: 'Negotiators call this logrolling. Here is how it looks.',
        board: {
          title: 'Trading across issues',
          lines: [
            'You care most about: delivery by March',
            'Vendor cares most about: price',
            'You give: a little on price',
            'You get: March delivery and 12 months support',
          ],
        },
      },
      {
        check: {
          ask: 'Both sides want to split every issue down the middle. Why can that leave value on the table?',
          replies: ['It is illegal', 'Each side gives up half of what it cares about most, instead of trading', 'It always takes too long', 'Vendors never accept it'],
          right: 1,
          why: 'Splitting treats every issue as equally important to both. Trading lets each side win the issue it values most, so both end better off.',
        },
      },
      { say: 'To trade, you must know how much each issue matters to you. Rank them before you sit down, and guess their ranking too.' },
      { say: 'A rule for multi-issue talks: never settle one issue alone first. Put them on the table together, so you can still trade.' },
      { say: 'Now conflict inside your team. As a lead you will often sit between two good engineers who disagree. Let us practice at the table.' },
      {
        lab: {
          title: 'Mediating two engineers',
          at: 0,
          intro: 'Come to the demonstration table. Two engineers, Lin and Omar, disagree about the release, and Bea has asked you to help them settle it.',
          steps: [
            {
              do: 'Hear each side alone',
              see: 'Lin wants to ship Friday: a customer is waiting. Omar wants two more weeks: the error logging is not done, and he was paged at 3 a.m. last release.',
            },
            {
              do: 'Name the interests',
              ask: 'Which pair are the interests behind their positions?',
              replies: ['Lin wants to win; Omar is stubborn', 'Lin: keep the customer\'s trust. Omar: be able to find failures fast', 'Both want more time off'],
              right: 1,
              why: 'Interests are the needs underneath, said without blame. Labeling either person as stubborn would only start a fight.',
            },
            {
              do: 'Bring them together',
              see: 'You say each interest back so both hear it. Omar nods at "keep the customer\'s trust". Lin nods at "find failures fast". The room cools.',
            },
            {
              do: 'Look for options',
              ask: 'Which option serves both interests best?',
              replies: ['Ship Friday to the one customer with basic logging, and to everyone after logging is done', 'Toss a coin', 'Let the manager decide alone without asking'],
              right: 0,
              why: 'The waiting customer is served Friday, and the wide release waits for the logging. A staged rollout is a common real answer to this exact fight.',
            },
            {
              do: 'Close the loop',
              see: 'They agree. You write the decision, the two owners and the dates in the team channel, so no one remembers it differently next week.',
            },
          ],
          record: 'In your own words: what you did first, and why hearing each side alone helped.',
          after: 'You did not pick a winner. You found the need under each position and an option that met both, then wrote it down.',
        },
      },
      { say: 'Hearing each side alone first matters. People say more in private, and you walk into the joint talk knowing where the room is.' },
      {
        say: 'Before any negotiation, fill in a one-page plan. Copy it.',
        board: {
          title: 'One-page negotiation plan',
          lines: [
            'Issues, ranked: mine, and my guess at theirs',
            'My BATNA, priced in full, and my walk-away',
            'Their likely BATNA',
            'Two or three packages I could offer',
          ],
        },
      },
      {
        check: {
          ask: 'You have a strong BATNA and the other side does not know it. What is usually wise?',
          replies: ['Reveal your exact walk-away number', 'Threaten to leave at once', 'Pretend you have no options', 'Mention you have good alternatives, but keep your exact number private'],
          right: 3,
          why: 'Letting them know you have options gives you weight. Naming your exact limit hands them the best deal for themselves and costs you the zone.',
        },
      },
      { say: 'Check your own work after: did you trade, or only concede? Write what each side gave and got. If you only gave, plan better next time.' },
      { pause: 'Questions? Bring a real disagreement you are in, at work or at home, and we will find the interests together.' },
      {
        note: {
          prompt: 'In your own words: why several issues can make a deal easier, and one trade you could offer in a real negotiation of yours.',
          example: 'Each side values the issues differently, so we can trade. In my lease, I could sign for 18 months if the landlord keeps the rent the same.',
        },
      },
    ],
    recap: [
      'Your walk-away comes from your BATNA, priced in full, switching costs included.',
      'Put all issues on the table together and trade what you value less for what you value more.',
      'To settle a team conflict, hear each side alone, name the interests without blame, find an option and write it down.',
    ],
    words: [
      { term: 'walk-away point', means: 'the worst deal you will accept, set by your BATNA' },
      { term: 'logrolling', means: 'trading across issues so each side wins what it values most' },
      { term: 'package', means: 'an offer that covers several issues at once' },
      { term: 'mediation', means: 'a neutral person helping two sides reach their own agreement' },
      { term: 'staged rollout', means: 'releasing to a few users first, then to everyone once it is safe' },
    ],
    homework: {
      deed: 'Write a one-page plan for a real negotiation with three issues',
      how: '1. Choose a real negotiation coming up: a job offer, a group project split, a purchase, a schedule. 2. List at least three issues and rank them for you, then guess the other side\'s ranking. 3. Price your BATNA in full and write your walk-away. 4. Write two packages that trade a low-ranked issue for a high one. 5. If you hold the talk this week, note what was traded.',
      link: 'https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'emgt302-8',
    title: 'Practice: prioritizing when everything is urgent',
    minutes: 13,
    goals: [
      'Order work by the cost of delay divided by its duration',
      'Spot the common ways a priority score is gamed or misread',
      'Say no to a request in writing, with a reason and an option',
    ],
    steps: [
      {
        say: 'In unit one you ranked work with RICE. Today the harder case: every stakeholder says theirs is urgent, and the clock is running.',
        board: {
          title: 'Practice: Prioritizing Under Pressure',
          lines: [
            'Cost of delay: what waiting costs each week',
            'Divide by duration to choose the order',
            'How scores get gamed',
            'Saying no, in writing',
          ],
        },
      },
      { say: 'Cost of delay asks a sharp question: what do we lose each week this work is not done? Lost sales, penalties, a customer leaving.' },
      { say: 'When work must be done one piece after another, do first the job with the highest cost of delay divided by duration. Some teams call it CD3.' },
      {
        say: 'Here is a worked example. Two features, one team.',
        board: {
          title: 'Worked example: which first?',
          lines: [
            'A: costs $10k a week waiting, takes 2 weeks: 10 ÷ 2 = 5',
            'B: costs $24k a week waiting, takes 6 weeks: 24 ÷ 6 = 4',
            'A has the higher score, so A goes first',
            'Even though B costs more per week',
          ],
        },
      },
      { say: 'Why? While A is built, B waits 2 weeks. While B is built, A waits 6. A short job with a high cost should not sit behind a long one.' },
      {
        solve: {
          title: 'Total cost of the order',
          prompt: 'Use the worked example. A first: A is done at week 2, B at week 8. The cost of each is its weekly cost × the weeks until it is done. What is the total cost of delay, in dollars, if A goes first?',
          answer: 212000,
          unit: 'dollars',
          hints: [
            'A: $10,000 × 2 weeks. B: $24,000 × 8 weeks.',
            '20,000 + 192,000.',
          ],
          solution: 'A: 10,000 × 2 = $20,000. B: 24,000 × 8 = $192,000. Total = $212,000. B first would cost 24,000 × 6 + 10,000 × 8 = $224,000, so A first saves $12,000.',
          after: '$212,000, and $12,000 less than the other order. The scores told you that without the long sum.',
        },
      },
      {
        check: {
          ask: 'Job X costs $6k a week waiting and takes 3 weeks. Job Y costs $8k a week and takes 2 weeks. Which goes first?',
          replies: ['X, because it is longer', 'Either; it does not matter', 'Y, with a score of 4 against X\'s 2', 'X, because it started first'],
          right: 2,
          why: 'X: 6 ÷ 3 = 2. Y: 8 ÷ 2 = 4. Y scores higher, so it goes first. It is both shorter and more costly to leave waiting.',
        },
      },
      { say: 'Now the mistakes. Any score can be gamed. If people learn that big impact numbers win, every request arrives with a big impact number.' },
      {
        say: 'Watch for these when you check a priority list.',
        board: {
          title: 'How priority lists go wrong',
          lines: [
            'Everything is "priority 1"',
            'Inflated impact or confidence, no evidence',
            'Effort guessed by the requester, not the team',
            'The loudest voice skips the list',
          ],
        },
      },
      { say: 'The fixes: ask for evidence behind each number, have the team estimate effort, and keep one ranked list that everyone can see.' },
      { say: 'And remember: a score starts the conversation. If the ranking looks wrong to people who know the work, find out what the score missed.' },
      {
        check: {
          ask: 'A director asks to add a feature this sprint, which is already full. What is the best response?',
          replies: ['Show the ranked list and ask what should move out to make room', 'Say yes and ask the team to work weekends', 'Ignore the request', 'Say no and end the conversation'],
          right: 0,
          why: 'Capacity is fixed, so every yes moves something else out. Showing the list makes the trade visible and lets the director choose with you.',
        },
      },
      {
        say: 'Saying no well is a skill. A good no has four parts. Copy them.',
        board: {
          title: 'A good no',
          lines: [
            'Show you understand why it matters to them',
            'Give the reason: what it would push out',
            'Offer an option: later, smaller, or a swap',
            'Let them choose, and say the next step',
          ],
        },
      },
      { say: 'A no without an option leaves the other person stuck. A no with options turns you into a partner in their problem.' },
      { say: 'Now you write one. Keep it short; a busy sales lead reads the first two lines and decides.' },
      {
        code: {
          title: 'Say no, with a reason and an option',
          kind: 'write',
          prompt: 'The sales lead asks your team to build a custom report for one client this week. The sprint is full with a security fix. Write a short, polite reply that says no for now, gives the reason and offers an option.',
          starter: 'No, we are too busy.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Gives the reason', uses: 'because|since|security|full|committed', flags: 'i' },
            { name: 'Offers an option (later, smaller or a swap)', uses: 'next sprint|instead|could|smaller|by (monday|tuesday|wednesday|thursday|friday)|after', flags: 'i' },
            { name: 'Stays polite (thanks or understands)', uses: 'thank|understand|appreciate', flags: 'i' },
            { name: 'Ends with a question or next step', uses: '\\?|let me know|I will', flags: 'i' },
          ],
          hints: [
            'Open by showing you understand why the report matters to the client.',
            'Give the reason: the security fix fills the sprint and must ship first.',
            'Offer a choice: next sprint, a smaller version, or swap it for something else, and ask which.',
          ],
          solution: 'Thanks for bringing this, and I understand the client needs the report soon. This sprint is full because we are shipping a security fix that protects every customer, so we cannot start the report this week. We could build it first thing next sprint, or deliver a simpler export by Friday that covers the main numbers. Which would work better for the client?',
          review: 'Look for warmth, a clear reason tied to priority, and at least one real option. Praise a reply that lets the other person choose.',
          after: 'A no with a reason and an option is a yes to something. People remember that you helped them choose.',
        },
      },
      { pause: 'Questions? Who in your life asks you for things at the last minute? Think about how you could show them the trade-off.' },
      {
        explain: {
          ask: 'Explain why a short job with a high cost of delay should usually go before a long job, even one that costs more each week.',
          look: ['cost of delay', 'duration', 'wait', 'divide', 'order'],
          model: 'While a long job is built, everything behind it waits and keeps costing. A short, costly job done first stops its cost quickly and delays the long one only a little, so dividing cost of delay by duration gives the cheaper order.',
        },
      },
    ],
    recap: [
      'Cost of delay is what waiting costs each week; divide it by duration to choose what goes first.',
      'Priority scores get gamed: ask for evidence, let the team estimate effort and keep one visible list.',
      'Say no with a reason, the trade-off and an option the other person can choose.',
    ],
    words: [
      { term: 'cost of delay', means: 'the value lost each week a piece of work is not finished' },
      { term: 'CD3', means: 'cost of delay divided by duration, used to order work' },
      { term: 'capacity', means: 'how much work a team can really do in a period' },
      { term: 'stakeholder', means: 'anyone with an interest in the work or its result' },
      { term: 'trade-off', means: 'giving up one thing to get another' },
    ],
    homework: {
      deed: 'Order your own backlog by cost of delay and send one no with an option',
      how: '1. List five things you are being asked to do in the next month. 2. For each, estimate what waiting a week costs (money, grades, goodwill; a rough number is fine) and how many weeks it takes. 3. Divide and put them in order. 4. Pick one request you cannot fit now and reply in writing with the reason, the trade-off and an option. Save the list and the message.',
      link: 'https://blackswanfarming.com/cost-of-delay/',
    },
  },
  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'emgt302-9',
    title: 'On the job: onboarding a new engineer',
    minutes: 14,
    goals: [
      'Prepare a new engineer\'s first weeks with a checklist and a 30-60-90 plan',
      'Write goals as objectives and measurable key results, and score them',
      'Send a welcome email that sets clear first-month goals',
    ],
    steps: [
      {
        say: 'This unit is the job as managers do it today, one real case a lesson. First case: a new engineer starts on your team next Monday.',
        board: {
          title: 'On the Job: Onboarding',
          lines: [
            'Case: Jordan joins the firmware team Monday',
            'Before day one: a checklist',
            'The first three months: a 30-60-90 plan',
            'Goals: objectives and key results',
          ],
        },
      },
      { say: 'Jordan comes from another company and knows embedded C well. Your product, tools and people are all new to her. Her first weeks are yours to plan.' },
      { say: 'A new hire\'s first weeks shape how fast they help and whether they stay. A scramble on Monday morning tells her the team is not ready for her.' },
      {
        say: 'Most companies keep an onboarding checklist. Here is the part the manager owns before day one.',
        board: {
          title: 'Before day one',
          lines: [
            'Laptop, accounts and lab access ordered and working',
            'A buddy named: a peer for everyday questions',
            'A small first task she can ship in week one',
            'First one-on-one on the calendar',
          ],
        },
      },
      { say: 'The buddy matters. A new person asks a peer things she would never ask her manager, like where the test boards are kept.' },
      {
        say: 'Then a 30-60-90 day plan: what she should learn, contribute and own by each mark. Copy the shape.',
        board: {
          title: 'A 30-60-90 plan',
          lines: [
            'Day 30, learn: build, test and flash the firmware',
            'Day 60, contribute: fix three real bugs, review code',
            'Day 90, own: one feature from design to release',
            'Revisit it together in each one-on-one',
          ],
        },
      },
      { say: 'Many tech companies set team goals as OKRs: objectives and key results. Andy Grove used them at Intel, and John Doerr brought them to Google.' },
      {
        say: 'The objective says where you are going, in words. The key results say how you will know, in numbers.',
        board: {
          title: 'OKRs',
          lines: [
            'Objective: make firmware updates safe and fast',
            'KR1: update failures from 4% to under 1%',
            'KR2: update time from 9 minutes to 3',
            'KR3: 100% of releases tested on real boards',
          ],
        },
      },
      { say: 'Key results are often scored from 0 to 1 at the end of a quarter. On a stretch goal, many teams treat about 0.6 to 0.7 as a good result.' },
      {
        solve: {
          title: 'Scoring a key result',
          prompt: 'A key result: raise automatic test coverage from 40% to 80% this quarter. At the end of the quarter coverage is 64%. Score it from 0 to 1 as the share of the distance covered.',
          answer: 0.6,
          tolerance: 0.01,
          hints: [
            'Distance planned: 80 − 40. Distance covered: 64 − 40.',
            '24 ÷ 40.',
          ],
          solution: 'Planned gain = 80 − 40 = 40 points. Real gain = 64 − 40 = 24 points. Score = 24 ÷ 40 = 0.6.',
          after: '0.6. Short of the target, and for a stretch goal, a solid quarter.',
        },
      },
      {
        check: {
          ask: 'Which is a key result rather than an objective or a task?',
          replies: ['Make the product delightful', 'Cut average page load time from 3.2 s to 1.5 s', 'Hold a meeting about speed', 'Work harder on performance'],
          right: 1,
          why: 'A key result is measurable with a start and a target. The first is an objective, and the other two are tasks or wishes that say nothing about results.',
        },
      },
      { say: 'Two cautions. Do not tie OKRs straight to pay, or people set easy ones. And set few: three objectives done well beat ten half done.' },
      { say: 'Fairness counts here. Every new hire should get the same care, plan and buddy. In the U.S., requests for disability accommodations go through HR.' },
      { say: 'Now tell Jordan. A short welcome email before Monday makes the plan real and lets her arrive ready.' },
      {
        code: {
          title: 'The welcome email',
          kind: 'write',
          prompt: 'Write a welcome email to Jordan, who starts Monday. Say who her buddy is, what her first week holds, one measurable goal for her first 30 days, and when your first one-on-one is.',
          starter: 'Hi Jordan, welcome aboard! See you Monday.',
          tests: [
            { name: 'About 60 to 160 words', words: [60, 160] },
            { name: 'Names a buddy', uses: 'buddy', flags: 'i' },
            { name: 'Gives a 30-day goal', uses: '30 days|first month|by day 30', flags: 'i' },
            { name: 'Has a number in the goal or plan', uses: '\\d' },
            { name: 'Sets the one-on-one', uses: 'one-on-one|1:1|1-on-1', flags: 'i' },
          ],
          hints: [
            'Open warmly, then name the buddy and what they will help with.',
            'Describe the first week in a sentence: setup, a small first task.',
            'Give one measurable 30-day goal and the day and time of your first one-on-one.',
          ],
          solution: 'Hi Jordan,\n\nWelcome to the firmware team! We are glad you are joining us on Monday. Your buddy is Ana, who has been here three years and knows where everything lives. Your laptop and lab access are ready, and your first task is a small fix to the update logger that you can ship this week. By the end of your first 30 days, the goal is that you can build, test and flash the firmware on your own and have fixed two real bugs. Our first one-on-one is Monday at 2 p.m. Bring any questions.\n\nSee you soon',
          review: 'Check that the email is warm, names a buddy, gives a concrete first week, a measurable 30-day goal and the first one-on-one.',
          after: 'She will walk in knowing who to ask, what to do first and what success looks like. That is most of good onboarding.',
        },
      },
      {
        check: {
          ask: 'Three weeks in, Jordan is behind her 30-day goal because her lab access took two weeks to arrive. What should you do?',
          replies: ['Mark her as underperforming', 'Say nothing and hope she catches up', 'Adjust the plan with her, and fix the access process for the next hire', 'Give her task to someone else'],
          right: 2,
          why: 'The delay was the team\'s, not hers. Move the goal in your one-on-one, and fix the slow step so the next hire does not lose two weeks.',
        },
      },
      { pause: 'Questions? Think of the best first week you ever had at a job, team or school. What made it work?' },
      {
        note: {
          prompt: 'In your own words: the three things you would have ready before a new person\'s first day, and why each matters.',
          example: 'Working accounts, so day one is not wasted; a buddy, so they can ask small questions; a first small task, so they ship something early.',
        },
      },
    ],
    recap: [
      'Have accounts, a buddy, a first small task and the first one-on-one ready before day one.',
      'A 30-60-90 plan moves a new hire from learning to contributing to owning.',
      'OKRs pair a word objective with measurable key results, often scored 0 to 1.',
      'Tell the plan to the new hire in a welcome email, and adjust it when the team causes a delay.',
    ],
    words: [
      { term: 'onboarding', means: 'how a new hire is brought into a team, its tools and its work' },
      { term: 'buddy', means: 'a peer assigned to answer a new hire\'s everyday questions' },
      { term: '30-60-90 plan', means: 'goals for a new hire\'s first 30, 60 and 90 days' },
      { term: 'OKR', means: 'objectives and key results: a goal in words and the numbers that show progress' },
      { term: 'key result', means: 'a measurable outcome with a starting value and a target' },
      { term: 'stretch goal', means: 'a target set high on purpose, where partial success is expected' },
    ],
    homework: {
      deed: 'Write a 30-60-90 plan and one OKR for yourself or a newcomer',
      how: '1. Pick a real newcomer you could help (a new club member, a new coworker, a younger student) or yourself in a new role. 2. Write a 30-60-90 plan: learn, contribute, own. 3. Write one objective with two or three measurable key results. 4. Draft the welcome message you would send, and send it if it fits. Save the plan as one page.',
      link: 'https://www.whatmatters.com/faqs/okr-meaning-definition-example',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'emgt302-10',
    title: 'On the job: when a good engineer is struggling',
    minutes: 14,
    goals: [
      'Find out whether a performance problem is clarity, skill, will or something outside work',
      'Hold a fair performance conversation and agree on next steps',
      'Write the follow-up that records what was agreed',
    ],
    steps: [
      {
        say: 'Today\'s case is the one new managers dread. A strong engineer has slipped for six weeks, and the team has noticed.',
        board: {
          title: 'On the Job: A Struggling Engineer',
          lines: [
            'Case: Marcus missed three deadlines in six weeks',
            'Find the cause before the cure',
            'A fair, private conversation',
            'Write down what was agreed',
          ],
        },
      },
      { say: 'Marcus was one of your best. Now his reviews are late and he is quiet in meetings. The worst move is to wait and hope.' },
      {
        say: 'Before you judge, find the cause. Most performance problems fall into a few kinds. Copy them.',
        board: {
          title: 'Why people struggle',
          lines: [
            'Clarity: unsure what is expected',
            'Skill: the work changed, and he lacks a skill',
            'Will: lost interest, or a clash with someone',
            'Life: something outside work',
          ],
        },
      },
      { say: 'Each cause has a different answer: clearer goals, training, a new challenge, or time and support. The wrong answer can make it worse.' },
      { say: 'So ask before you act. Book a private half hour, not a hallway chat, and come with facts: dates, the work, the effect on the team.' },
      { say: 'Mind your lane. You are not a doctor or a counselor. If it is personal, offer support and point to HR or an employee assistance program.' },
      {
        check: {
          ask: 'Marcus tells you his father is seriously ill. What is the right response?',
          replies: ['Ask detailed questions about the illness', 'Tell the team so they understand', 'Ignore it and discuss deadlines only', 'Express care, ask what would help, and connect him with HR about leave and support'],
          right: 3,
          why: 'Show care and keep it private. HR knows the leave and support options, such as family leave, which in the U.S. may be protected by law. Do not pry or share.',
        },
      },
      {
        lab: {
          title: 'The performance conversation',
          at: 0,
          intro: 'Come to the demonstration table. Bea will play Marcus. You lead the conversation in a private room, and we will pause at each choice.',
          steps: [
            {
              do: 'Open the conversation',
              ask: 'Which opening is best?',
              replies: ['"You have been slacking."', '"Three reviews were late, and the release slipped. What is going on?"', '"HR asked me to talk to you."'],
              right: 1,
              why: 'It names facts and their impact, then opens the door. A label puts him on the defensive, and blaming HR gives away your own role.',
            },
            {
              do: 'Listen',
              see: 'Marcus pauses, then says the new cloud work is outside what he knows. He has been staying late to learn it and feels he is drowning.',
            },
            {
              do: 'Name the cause',
              ask: 'Which cause is this mostly?',
              replies: ['Skill: the work changed under him', 'Will: he does not care', 'Life outside work'],
              right: 0,
              why: 'His work moved to the cloud and his skills have not caught up yet. That calls for training and support, not pressure.',
            },
            {
              do: 'Agree on next steps',
              see: 'You agree: a two-week course on company time, pairing with Ana twice a week, reviews back on time from the 15th, and a check-in every Friday.',
            },
            {
              do: 'Close',
              see: 'You thank him for being honest and say you will send a short note of what you agreed today. He leaves looking lighter than when he came in.',
            },
          ],
          record: 'In your own words: what you would have done if you had skipped asking and gone straight to warnings.',
          after: 'Facts, then a question, then listening. The cause was skill, so the cure was support. The note comes next.',
        },
      },
      { say: 'Notice the order: facts, a question, then listening. Most of the useful words in that talk came from Marcus, not from you.' },
      { say: 'Not every case ends that well. If clear goals and real support do not help over weeks, the next step is usually more formal.' },
      {
        say: 'Many companies use a performance improvement plan, or PIP. It sets clear goals, support and a time frame, often 30 to 90 days.',
        board: {
          title: 'If it goes formal',
          lines: [
            'Talk to HR early, before any formal step',
            'Specific goals, support, a fair time frame',
            'Document facts: dates, work, what was agreed',
            'Same standard for everyone; no surprises',
          ],
        },
      },
      { say: 'Fairness is the rule. Hold everyone to the same standard, and make sure nothing in a review is news to them. Surprises mean you waited too long.' },
      { say: 'Write facts, never guesses about health or private life. Notes may be read later by HR or in a legal dispute, so keep them accurate and kind.' },
      {
        say: 'Now the follow-up. A short note the same day turns a talk into a shared record. Here is its shape.',
        board: {
          title: 'The follow-up note',
          lines: [
            'Thanks for the honest conversation',
            'What we agreed: support, goals, dates',
            'When we will check in',
            'Ask him to correct anything I got wrong',
          ],
        },
      },
      {
        code: {
          title: 'Write the follow-up',
          kind: 'write',
          prompt: 'Write the follow-up note to Marcus after the conversation in the lab. Thank him, list what you both agreed with dates, say when you will check in, and invite corrections.',
          starter: 'Marcus, please improve.',
          tests: [
            { name: 'About 50 to 150 words', words: [50, 150] },
            { name: 'Thanks him', uses: 'thank', flags: 'i' },
            { name: 'Lists the support (course or pairing)', uses: 'course|training|pair', flags: 'i' },
            { name: 'Gives a date or day', uses: '\\d|monday|tuesday|wednesday|thursday|friday', flags: 'i' },
            { name: 'Invites corrections', uses: 'correct|missed|wrong|anything I', flags: 'i' },
            { name: 'No labels', lacks: 'lazy|slacking|careless', flags: 'i' },
          ],
          hints: [
            'Start with thanks for his honesty.',
            'List the agreements: the course, pairing with Ana, reviews on time from the 15th.',
            'Set the Friday check-in and ask him to tell you if you got anything wrong.',
          ],
          solution: 'Hi Marcus,\n\nThank you for being so open today. Here is what we agreed. You will take the two-week cloud course on company time, starting Monday. You will pair with Ana on Tuesdays and Thursdays. From the 15th, code reviews come back within two working days. We will check in every Friday at 3 p.m. to see how it is going. If I got anything wrong or missed something, please tell me and I will fix the note.',
          review: 'Look for thanks, specific agreements with dates, a check-in, an invitation to correct, and a respectful tone with no labels.',
          after: 'Clear, kind and on the record. If anyone asks later what was agreed, this note answers.',
        },
      },
      {
        check: {
          ask: 'Why send the follow-up note the same day?',
          replies: ['To build a legal case against him', 'So both of you share one clear record while the talk is fresh', 'Because HR requires a note within an hour', 'To avoid talking to him again'],
          right: 1,
          why: 'Memories drift fast. A same-day note catches misunderstandings while they are small and shows him you meant what you said.',
        },
      },
      { pause: 'Questions? This is the hardest conversation in this class. Ask anything, including what to do if it goes badly.' },
      {
        explain: {
          ask: 'Explain why a manager should find the cause of a performance problem before choosing what to do about it.',
          look: ['cause', 'skill', 'clarity', 'support', 'wrong'],
          model: 'The same symptom, missed deadlines, can come from unclear goals, a missing skill, lost motivation or a personal crisis. Each needs a different answer, so treating it without knowing the cause can make it worse and is unfair.',
        },
      },
    ],
    recap: [
      'Find the cause first: clarity, skill, will or life outside work; each has a different answer.',
      'Open with facts and impact, ask, and listen; keep personal matters private and involve HR for support.',
      'If it goes formal, talk to HR early, set fair goals and time, and document facts only.',
      'Send a same-day follow-up note that lists what was agreed and invites corrections.',
    ],
    words: [
      { term: 'performance improvement plan', means: 'a formal plan with goals, support and a time frame for an employee who is falling short' },
      { term: 'employee assistance program', means: 'a confidential service, often offered by employers, for personal and work problems' },
      { term: 'documentation', means: 'a factual written record of events, dates and agreements' },
      { term: 'pairing', means: 'two engineers working on the same task together, often to share skill' },
      { term: 'HR', means: 'human resources: the team that handles employment policy, leave and people matters' },
    ],
    homework: {
      deed: 'Plan and write up a hard but fair conversation you need to have',
      how: '1. Pick a real situation where something is not going well with someone you work, study or live with. Keep it to a work or shared-task matter. 2. Write the facts and their impact, with no labels. 3. List the possible causes: clarity, skill, will, life. 4. Write your opening line and two questions. 5. Hold the talk if it is right to, then send or write a short note of what you agreed.',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'emgt302-11',
    title: 'On the job: the blameless postmortem',
    minutes: 14,
    goals: [
      'Run a blameless review of a failure, from timeline to root causes',
      'Measure an outage against a service level objective and its error budget',
      'Write an incident summary that stakeholders can trust',
    ],
    steps: [
      {
        say: 'Things break. What separates strong teams is what happens next. Today\'s case: your team\'s service went down for 47 minutes on Tuesday.',
        board: {
          title: 'On the Job: The Postmortem',
          lines: [
            'Case: the update service was down 47 minutes',
            'Blameless: fix systems, not people',
            'Timeline, causes, action items',
            'Tell the stakeholders plainly',
          ],
        },
      },
      { say: 'Customers\' devices could not download updates. Support got 300 tickets. Your director wants to know what happened and that it will not happen again.' },
      { say: 'The tool is the postmortem: a written review after an incident. Google\'s site reliability engineers made the blameless kind widely known.' },
      { say: 'Blameless means you assume people acted sensibly with what they knew at the time. You ask how the system let a normal mistake cause harm.' },
      {
        check: {
          ask: 'Why do strong teams run postmortems without blame?',
          replies: ['Because no one is ever responsible', 'To keep the meeting short', 'Because people who fear blame hide what happened, and the real causes stay hidden', 'Because HR requires it by law'],
          right: 2,
          why: 'Blame teaches people to cover up. When it is safe to say "I ran the command that did it", the team learns the true story and fixes the gap that allowed it.',
        },
      },
      {
        say: 'A postmortem document has a standard shape. Copy it.',
        board: {
          title: 'The postmortem document',
          lines: [
            'Summary and impact: who was hurt, how long',
            'Timeline: what happened, minute by minute',
            'Causes: what made it possible',
            'Action items: owner, date, priority',
          ],
        },
      },
      {
        say: 'Here is the timeline the team built from chat logs and alerts.',
        board: {
          title: 'Timeline, Tuesday',
          lines: [
            '14:02 config change deployed to all servers',
            '14:05 error rate jumps; alert fires',
            '14:20 on-call engineer links errors to the change',
            '14:49 change rolled back; service recovers',
          ],
        },
      },
      { say: 'Then the causes. Asking "why" several times, the five whys from Toyota, walks from the symptom to the gaps in the system.' },
      {
        say: 'The five whys for Tuesday. Copy how each answer leads to the next.',
        board: {
          title: 'Asking why',
          lines: [
            'Why down? A bad config reached every server.',
            'Why every server? No staged rollout for configs.',
            'Why 15 minutes to find it? Alert did not name the change.',
            'Why no check? Config changes skip automatic tests.',
          ],
        },
      },
      { say: 'Each answer is a gap in the system, not a person\'s fault. And each becomes an action item with an owner and a date.' },
      {
        check: {
          ask: 'Which is the best action item from this postmortem?',
          replies: ['Be more careful with configs', 'The engineer who ran the change should not deploy again', 'Discuss configs at a future meeting', 'Add automatic tests for config changes; owner Ana; due March 14'],
          right: 3,
          why: 'It fixes a gap in the system and has an owner and a date. "Be careful" changes nothing, and blaming the engineer teaches the team to hide mistakes.',
        },
      },
      { say: 'How bad was it? Many teams set a service level objective, an SLO: say, 99.9% of each 30-day month up. What is left over is the error budget.' },
      {
        solve: {
          title: 'The error budget',
          prompt: 'The update service has an SLO of 99.9% availability over a 30-day month. How many minutes of downtime does that allow in the month?',
          answer: 43.2,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'A 30-day month has 30 × 24 × 60 minutes.',
            '43,200 minutes × 0.001.',
          ],
          solution: 'A 30-day month = 30 × 24 × 60 = 43,200 minutes. Allowed down = 0.1% = 0.001 × 43,200 = 43.2 minutes. Tuesday\'s 47 minutes went past the whole budget.',
          after: '43.2 minutes. Tuesday spent the whole month\'s budget and more, so reliability work now comes before new features.',
        },
      },
      { say: 'Some incidents hurt people, not servers. In the U.S., OSHA requires employers to report a work death within 8 hours and a hospitalization within 24.' },
      { say: 'Last, tell people. Stakeholders want a short summary: what happened, the impact, the cause, what is fixed and what comes next. No jargon, no spin.' },
      {
        code: {
          title: 'The incident summary',
          kind: 'write',
          prompt: 'Write a short summary of Tuesday\'s outage for the director and the support team. Say what happened, how long and who was affected, the cause in plain words, what is already fixed and what comes next.',
          starter: 'There was an issue on Tuesday. It is fixed now.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Gives the length of the outage', uses: '47 minutes', flags: 'i' },
            { name: 'Says who was affected', uses: 'customer|device|user', flags: 'i' },
            { name: 'Names the cause', uses: 'config', flags: 'i' },
            { name: 'Says what comes next', uses: 'next|will|by (monday|tuesday|wednesday|thursday|friday|march)', flags: 'i' },
            { name: 'No blame on a person', lacks: 'fault|blame|careless', flags: 'i' },
          ],
          hints: [
            'Open with one sentence: what broke, when and for how long.',
            'Then the impact (customers, tickets) and the cause in plain words: a bad config change reached every server at once.',
            'End with what is fixed and the two or three changes coming, with dates.',
          ],
          solution: 'On Tuesday from 14:02 to 14:49, the update service was down for 47 minutes. Customers could not download firmware updates, and support received about 300 tickets. The cause was a configuration change that went to every server at once, with no automatic test to catch the error. We rolled it back and the service recovered fully. Next, we will add automatic tests for configuration changes by March 14, roll out configs to a few servers first by March 21, and make our alerts name the latest change. The full postmortem is linked here.',
          review: 'Look for plain facts, impact, a system cause with no person blamed, what is fixed, and dated next steps.',
          after: 'Plain, honest and forward-looking. People trust a team that tells them the truth fast.',
        },
      },
      { pause: 'Questions? Think of something that went wrong in a group you were in. Was the talk afterward about the system or about a person?' },
      {
        note: {
          prompt: 'In your own words: what makes a postmortem blameless, and why that finds better fixes.',
          example: 'It assumes people did their best with what they knew and asks how the system let a mistake cause harm. People share the truth, so the real gaps get fixed.',
        },
      },
    ],
    recap: [
      'A blameless postmortem asks how the system let a normal mistake cause harm, so people tell the truth.',
      'Build the timeline, ask why until you reach system gaps, and give each action item an owner and a date.',
      'An SLO sets the error budget: 99.9% over 30 days allows 43.2 minutes down.',
      'Tell stakeholders plainly: what happened, impact, cause, what is fixed and what is next.',
    ],
    words: [
      { term: 'postmortem', means: 'a written review of an incident: impact, timeline, causes and action items' },
      { term: 'blameless', means: 'focused on how the system failed, not on punishing a person' },
      { term: 'five whys', means: 'asking why repeatedly to trace a problem to its deeper causes' },
      { term: 'SLO', means: 'service level objective: a target for reliability, such as 99.9% available' },
      { term: 'error budget', means: 'the amount of failure an SLO allows in a period' },
      { term: 'rollback', means: 'undoing a change to return a system to its last working state' },
    ],
    homework: {
      deed: 'Write a blameless postmortem of one real thing that went wrong',
      how: '1. Choose something that went wrong for you or a group: a missed deadline, a lost file, an event that flopped. 2. Write the impact and a timeline. 3. Ask why five times, aiming at systems and habits, not people. 4. Write two or three action items, each with an owner and a date. 5. Share it with anyone involved, or keep it in your notebook.',
      link: 'https://sre.google/sre-book/postmortem-culture/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'emgt302-12',
    title: 'On the job: hiring fairly and asking for headcount',
    minutes: 14,
    goals: [
      'Run a structured interview with a scorecard',
      'Keep interview questions legal and fair',
      'Size a hiring funnel and make the case for a new role',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your team is overloaded, and you want to hire two engineers. First you must ask for them, then hire them well.',
        board: {
          title: 'On the Job: Hiring',
          lines: [
            'Structured interviews and scorecards',
            'Legal and fair questions',
            'Sizing the funnel',
            'The headcount request',
          ],
        },
      },
      { say: 'Many interviews are friendly chats where the interviewer picks whoever feels familiar. That is how bias sneaks in and good people get missed.' },
      { say: 'The fix is the structured interview: every candidate gets the same questions, scored against the same written scale.' },
      { say: 'Decades of research find structured interviews predict job performance better than casual ones, and they are fairer to every candidate.' },
      {
        say: 'Before any interview, write a scorecard. Copy the shape.',
        board: {
          title: 'A scorecard',
          lines: [
            'The role\'s outcomes for its first year',
            '4 to 6 skills that matter, each defined',
            'A 1 to 4 scale with examples for each skill',
            'Each interviewer scores alone, before discussing',
          ],
        },
      },
      { say: 'Scoring alone first matters. When people talk first, the loudest or most senior opinion pulls everyone else along.' },
      {
        check: {
          ask: 'Which interview question fits a structured interview for a firmware role?',
          replies: ['"Tell me about a time you tracked down a hard bug. What did you do?"', '"So, what do you do for fun?"', '"Where did you grow up?"', '"Do you have kids?"'],
          right: 0,
          why: 'It is about the job, asked of every candidate, and can be scored. The others are off topic, and asking about family or origin invites discrimination claims in the U.S.',
        },
      },
      {
        say: 'In the U.S., federal law, enforced by the EEOC, bars hiring choices based on traits like these. Many states add more. Copy the main ones.',
        board: {
          title: 'Do not ask about (U.S.)',
          lines: [
            'Age (40+), race, color, religion, national origin',
            'Sex, pregnancy, marriage or family plans',
            'Disability or medical history',
            'Allowed: "Can you do the job\'s essential tasks?"',
          ],
        },
      },
      { say: 'You may ask, "Are you legally authorized to work in the U.S.?" You may not ask where someone was born. When unsure, ask your recruiter or HR first.' },
      {
        check: {
          ask: 'A candidate mentions she is pregnant. What should the hiring team do with that?',
          replies: ['Ask when she plans to return after leave', 'Score her lower for availability', 'Ignore it entirely in the decision and score only job skills', 'Write it in the notes for HR'],
          right: 2,
          why: 'Pregnancy cannot be part of a U.S. hiring decision. Leave it out of the notes and the discussion, and judge her on the scorecard like everyone else.',
        },
      },
      { say: 'Now numbers. To hire two, you need many more candidates. A funnel shows the share that passes each stage. Work it backward from the hires you need.' },
      {
        solve: {
          title: 'Sizing the hiring funnel',
          prompt: 'You need 2 hires. Half of offers are accepted. 25% of on-site interviews lead to an offer. 40% of phone screens lead to an on-site. 10% of applicants get a phone screen. How many applicants do you need?',
          answer: 400,
          unit: 'applicants',
          hints: [
            'Offers = 2 ÷ 0.5. On-sites = offers ÷ 0.25.',
            '4 offers, 16 on-sites. Screens = 16 ÷ 0.4 = 40. Applicants = 40 ÷ 0.1.',
          ],
          solution: 'Offers = 2 ÷ 0.5 = 4. On-sites = 4 ÷ 0.25 = 16. Screens = 16 ÷ 0.4 = 40. Applicants = 40 ÷ 0.1 = 400.',
          after: '400 applicants and 16 on-site interviews for 2 hires. That is why hiring eats so much of a manager\'s time.',
        },
      },
      { say: 'Sixteen on-sites at four interviewers and an hour each is 64 hours of the team\'s time. Count it in your plan, or the hiring will starve the work.' },
      { say: 'But first you must get the roles approved. That request is a short business case to your director: the problem, the cost of doing nothing, the ask.' },
      {
        say: 'A headcount request often fits on one page. Copy the outline.',
        board: {
          title: 'The headcount request',
          lines: [
            'The problem, with numbers',
            'Cost of doing nothing',
            'The ask: roles, level, start date, cost',
            'What the hires will deliver, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Ask for two engineers',
          kind: 'write',
          prompt: 'Write a short request to your director for two firmware engineers. Your team has 40 open bugs, two releases slipped this year, and on-call has paged the same three people every week. Give the problem, the cost of doing nothing, the ask and what it will deliver.',
          starter: 'We need more people. Please approve.',
          tests: [
            { name: 'About 80 to 180 words', words: [80, 180] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Uses the numbers of the problem', uses: '40', flags: 'i' },
            { name: 'Says the cost of doing nothing', uses: 'without|if we do not|if we don.t|risk|otherwise', flags: 'i' },
            { name: 'Makes a clear ask', uses: 'two (firmware )?engineers|2 (firmware )?engineers', flags: 'i' },
            { name: 'Says what it will deliver', uses: 'deliver|will (cut|reduce|let|allow)|by (q[1-4]|the end)', flags: 'i' },
          ],
          hints: [
            'Paragraph one: the problem in numbers, 40 open bugs, two slipped releases, three people on call every week.',
            'Paragraph two: the cost of doing nothing, such as burnout, losing a senior engineer or more slipped releases.',
            'Paragraph three: the ask, two engineers and when, and what they will deliver by when.',
          ],
          solution: 'The firmware team has 40 open bugs, two releases slipped this year, and the same three engineers have been paged on call every week since spring.\n\nIf we do not add people, I expect more slipped releases and a real risk of losing one of those three to burnout. Replacing a senior engineer would cost us months.\n\nI am asking for two firmware engineers, one mid-level and one senior, starting next quarter. With them we will cut open bugs below 15 by the end of Q3, share on-call across five people, and ship both planned releases on time.',
          review: 'Look for numbers, a credible cost of inaction, a specific ask and measurable results with a date.',
          after: 'A director can say yes to that, because it shows the problem, the risk and what the money buys.',
        },
      },
      { pause: 'Questions? If you have ever been interviewed badly, tell me what the interviewer did. It is a good list of what not to do.' },
      {
        explain: {
          ask: 'Explain why a structured interview with a scorecard is fairer than an unstructured chat.',
          look: ['same questions', 'scorecard', 'bias', 'job', 'alone'],
          model: 'Every candidate gets the same job-related questions scored on the same scale, and interviewers score alone before talking. That keeps the decision on job skills and limits bias toward people who just feel familiar.',
        },
      },
    ],
    recap: [
      'Structured interviews ask every candidate the same job questions, scored on a written scorecard, alone first.',
      'In the U.S., keep away from age, race, religion, origin, sex, pregnancy, family plans and disability; ask HR when unsure.',
      'Work the hiring funnel backward from the hires you need, and count the team\'s interview hours.',
      'Ask for headcount with the problem in numbers, the cost of doing nothing, a clear ask and results by a date.',
    ],
    words: [
      { term: 'structured interview', means: 'an interview where every candidate gets the same questions scored on the same scale' },
      { term: 'scorecard', means: 'a written list of the skills a role needs, with a scale for rating each' },
      { term: 'EEOC', means: 'the U.S. Equal Employment Opportunity Commission, which enforces federal laws against job discrimination' },
      { term: 'hiring funnel', means: 'the stages from applicant to hire, and the share that passes each one' },
      { term: 'headcount', means: 'the number of approved roles on a team' },
      { term: 'business case', means: 'a short argument for spending money, showing the problem, cost and benefit' },
    ],
    homework: {
      deed: 'Write a scorecard and five structured questions for a real role',
      how: '1. Pick a real role: a job you want, a club officer, a volunteer spot. 2. Write the role\'s outcomes for its first year and four to six skills it needs. 3. Write a 1 to 4 scale for each skill. 4. Write five job-related questions you would ask every candidate, and check each against the do-not-ask list. Keep it as one page.',
      link: 'https://www.eeoc.gov/prohibited-employment-policiespractices',
    },
  },
  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'emgt302-13',
    title: 'Your project: plan a small team effort',
    minutes: 13,
    goals: [
      'Choose a real goal you can lead a small group to finish in two to four weeks',
      'Write a one-page team charter with a measurable goal, roles and a rhythm',
      'Check the plan\'s hours against the time the team really has',
    ],
    steps: [
      {
        say: 'For the last four lessons you lead something real. One small team, one clear goal, two to four weeks. You keep everything you make.',
        board: {
          title: 'EMGT 302 · Your Project: Plan It',
          lines: [
            'Lead 2 to 6 people to finish one real goal',
            '13 plan · 14 do · 15 check and improve · 16 show',
            'Today: choose it and write the charter',
          ],
        },
      },
      { say: 'Pick a group you belong to: a club, a study group, coworkers, volunteers, roommates. Pick a goal they already want, not one you impose.' },
      { say: 'Good examples: a club runs its first workshop, a study group builds an exam guide, a team cleans up its shared drive, volunteers run a food drive.' },
      { say: 'Keep it small, legal and safe. No money that is not yours to spend, nothing dangerous, and nothing that needs a license or a professional.' },
      { say: 'Our example: Rosa leads four classmates to build a shared study guide for a hard course, finished a week before the final exam.' },
      {
        say: 'Write it all on one page, a team charter. Copy its parts.',
        board: {
          title: 'The team charter',
          lines: [
            'Goal: what will be true, measured, and by when',
            'Why it matters to the group',
            'Who: each person\'s role (RACI)',
            'Rhythm: when you meet and how you talk',
            'Risks: what could stop you, and the plan',
          ],
        },
      },
      {
        check: {
          ask: 'Which project goal is best for this assignment?',
          replies: ['Make our club better', 'Our club runs a 2-hour beginner coding workshop for 15 people on May 3', 'Fix everything wrong with the course', 'Become the best study group in school'],
          right: 1,
          why: 'It is specific, measurable, dated and small enough for a few weeks. The others are wishes with no finish line, so no one could tell when they are done.',
        },
      },
      {
        say: 'For roles, use a RACI chart. For each task: who does it, who answers for it, who is asked, who is told.',
        board: {
          title: 'RACI for Rosa\'s guide',
          lines: [
            'R Responsible: does the work (one chapter each)',
            'A Accountable: owns the result; exactly one (Rosa)',
            'C Consulted: asked first (the teaching assistant)',
            'I Informed: kept up to date (the rest of the class)',
          ],
        },
      },
      { say: 'The key rule: one A per task. Two people accountable means nobody is. And you, the leader, will be the A for the whole project.' },
      { say: 'Next, hours. Plans fail most often because they need more time than people have. Count both before you promise a date.' },
      {
        solve: {
          title: 'Does the plan fit?',
          prompt: 'Rosa\'s team is 5 people. Over 3 weeks, each can give 3 hours a week. Her task list adds up to 52 hours. How many hours over the team\'s capacity is the plan?',
          answer: 7,
          unit: 'hours',
          hints: [
            'Capacity = people × weeks × hours a week.',
            '5 × 3 × 3 = 45 hours. Subtract from 52.',
          ],
          solution: 'Capacity = 5 × 3 × 3 = 45 hours. Plan = 52 hours. 52 − 45 = 7 hours over. Cut scope, add a week, or find help, before the work starts.',
          after: 'Seven hours over. Cheap to fix today, painful in week three.',
        },
      },
      {
        check: {
          ask: 'The plan is 7 hours over. Which fix keeps the date and the team\'s goodwill?',
          replies: ['Ask everyone to work more, unannounced', 'Cut the lowest-value part of the scope, agreed with the team', 'Do the extra 7 hours yourself in secret', 'Ignore it and hope'],
          right: 1,
          why: 'Scope is the honest lever. Cutting the least valuable part, together, keeps the date real. Secret overwork by anyone, the leader included, is how projects burn people out.',
        },
      },
      {
        say: 'Name your rhythm, then your risks. Here is Rosa\'s.',
        board: {
          title: 'Rhythm and risks',
          lines: [
            'Check-in: Sundays, 7 p.m., 15 minutes, by video',
            'Channel: one group chat; the plan in a shared doc',
            'Risk: midterms in week 2. Response: light week',
            'Risk: someone drops out. Response: pair up chapters',
          ],
        },
      },
      { say: 'A risk without a response is only a worry. Write what you will do if it happens, or what you will do now to make it less likely.' },
      { say: 'Last, the goal itself, in words your group would sign. Write yours now.' },
      {
        code: {
          title: 'Write your project goal',
          kind: 'write',
          prompt: 'Write the goal section of your own charter: the group, what will be true when you are done (with a number), the date, and why it matters to them.',
          starter: 'We will do something good together.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Has a date or deadline', uses: 'by |january|february|march|april|may|june|july|august|september|october|november|december|week', flags: 'i' },
            { name: 'Says why it matters', uses: 'so that|because|so we|so the|matters', flags: 'i' },
          ],
          hints: [
            'Name the group and what will exist when you are done.',
            'Put a number in it (people, pages, items, hours) and a date.',
            'Add one sentence that starts "This matters because..."',
          ],
          solution: 'Our five-person study group will write a shared 30-page study guide for Organic Chemistry, covering all 12 chapters, by May 1. Each chapter will have a summary, worked problems and practice questions. This matters because the final is worth 40% of our grade, and last term half the class said they had no good way to review.',
          review: 'Look for a named group, a measurable result, a date and a real reason the group cares.',
          after: 'Now everyone can tell when you are done. That one sentence will steer the next three lessons.',
        },
      },
      { pause: 'Questions? If you are not sure your project is the right size, describe it now and we will shrink or sharpen it together.' },
      {
        note: {
          prompt: 'In your own words: your project, your group, and the one risk most likely to stop you.',
          example: 'I will lead my robotics club\'s four new members to build a line-following robot by April 20. The biggest risk is parts arriving late, so I will order them this week.',
        },
      },
    ],
    recap: [
      'Choose a small, safe, real goal a group already wants, finishable in two to four weeks.',
      'Write a one-page charter: a measured, dated goal, why it matters, RACI roles, rhythm and risks.',
      'Give every task exactly one accountable person.',
      'Check planned hours against capacity before you start, and cut scope honestly if it does not fit.',
    ],
    words: [
      { term: 'team charter', means: 'a one-page agreement on a team\'s goal, roles, rhythm and risks' },
      { term: 'RACI', means: 'a chart of who is Responsible, Accountable, Consulted and Informed for each task' },
      { term: 'accountable', means: 'the one person who owns a result and answers for it' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
      { term: 'risk', means: 'something that could go wrong, with a plan for what you will do about it' },
    ],
    homework: {
      deed: 'Write your one-page team charter and get your group to agree to it',
      how: '1. Choose your group and a goal they want. 2. Write the charter: goal with a number and date, why it matters, a RACI for the main tasks, your meeting rhythm, and two or three risks with a response each. 3. List the tasks with hours and check them against your team\'s capacity; cut scope if needed. 4. Share the charter and ask each person to say yes or suggest a change. Save the agreed version.',
      link: 'https://asana.com/resources/raci-chart',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'emgt302-14',
    title: 'Your project: kick off and lead the work',
    minutes: 13,
    goals: [
      'Run a kickoff meeting that ends with owned tasks and dates',
      'Delegate each task with the four parts, at the right level',
      'Keep a leader\'s log and track progress honestly',
    ],
    steps: [
      {
        say: 'Your charter is agreed. Today you start the work: a kickoff meeting, clear hand-offs, and a simple way to see progress each week.',
        board: {
          title: 'EMGT 302 · Your Project: Do It',
          lines: [
            'A 30-minute kickoff that decides things',
            'Four-part hand-offs for every task',
            'A weekly check-in and a progress chart',
            'A leader\'s log, two minutes a day',
          ],
        },
      },
      { say: 'Everything from units one to three comes in now. A kickoff is a meeting with an agenda, decisions and owners. Keep it to half an hour.' },
      {
        say: 'Here is an agenda that works for a small project. Copy it.',
        board: {
          title: 'Kickoff agenda (30 min)',
          lines: [
            '5 min: the goal and why it matters',
            '10 min: tasks, and who wants which',
            '10 min: dates, the check-in rhythm, the channel',
            '5 min: read back owners and dates; questions',
          ],
        },
      },
      { say: 'Let people choose tasks where you can. People own what they picked. Fill gaps by asking, and match each task to someone\'s strength or growth.' },
      {
        check: {
          ask: 'At the kickoff, nobody volunteers for the dullest task. What is the best move?',
          replies: ['Quietly do it yourself every time', 'Say why it matters, then split it or rotate it, and give it an owner', 'Drop it from the plan', 'Assign it to the newest member without asking'],
          right: 1,
          why: 'Dull work still needs an owner. Explaining its value and sharing it fairly keeps it done without burning out the leader or loading one person.',
        },
      },
      { say: 'Then hand each task off with the four parts: outcome, limits, authority, check-in. Write them in the team channel so nobody remembers it differently.' },
      { say: 'Match control to person and risk, as in unit one: "recommend, I decide" for a new member on a key task, "decide, then tell me" for the trusted.' },
      { say: 'Now track. The simplest tool is a burn-up chart: work done each week against the total. A shared spreadsheet or a sticky-note board is enough.' },
      {
        say: 'Read Rosa\'s chart after week one.',
        board: {
          title: 'Rosa\'s guide after week 1',
          lines: [
            'Total: 12 chapters in 3 weeks',
            'Plan: 4 chapters a week',
            'Done after week 1: 3 chapters',
            'Behind by 1; ask why before pushing',
          ],
        },
      },
      {
        solve: {
          title: 'What pace is needed now?',
          prompt: 'Rosa\'s team must finish 12 chapters in 3 weeks. After week 1 they have finished 3. How many chapters a week must they finish in the 2 weeks left to make the date?',
          answer: 4.5,
          unit: 'chapters a week',
          hints: [
            'Chapters left = 12 − 3.',
            '9 chapters over 2 weeks.',
          ],
          solution: 'Left = 12 − 3 = 9 chapters. Weeks left = 2. Pace needed = 9 ÷ 2 = 4.5 chapters a week, above the 4 planned and the 3 actually done.',
          after: '4.5 a week, half again their week-one pace. Time for a real conversation, not a pep talk.',
        },
      },
      { say: 'When you are behind, ask why before you push. Unclear chapters? One person stuck? Find the blocker, then decide: help, cut scope or move the date.' },
      {
        check: {
          ask: 'One member has missed two check-ins and her chapter is not started. What do you do first?',
          replies: ['Reassign her chapter without telling her', 'Complain about her in the group chat', 'Ask her privately what is getting in the way, and what would help', 'Wait for the deadline'],
          right: 2,
          why: 'Talk first, privately, and look for the cause: clarity, skill, will or life. You may still move the work, but only after you understand, and with her.',
        },
      },
      {
        say: 'Keep a leader\'s log: two minutes a day. In lesson sixteen it becomes your story. Copy what goes in it.',
        board: {
          title: 'The leader\'s log',
          lines: [
            'Date, and one thing I did as a leader',
            'One decision, and why',
            'One thing I noticed about the team',
            'One thing I would do differently',
          ],
        },
      },
      { say: 'Write facts and feelings both. "Leo seemed quiet at the check-in" today may explain a missed chapter next week.' },
      { say: 'Last, the message that makes the kickoff stick. Post it within the hour, while everyone still remembers.' },
      {
        code: {
          title: 'Post the kickoff summary',
          kind: 'write',
          prompt: 'Write the message you post in the team channel right after your kickoff. List the goal, each person\'s task with a date, the check-in time and where the plan lives.',
          starter: 'Great meeting, everyone!',
          tests: [
            { name: 'About 50 to 160 words', words: [50, 160] },
            { name: 'Restates the goal', uses: 'goal', flags: 'i' },
            { name: 'Lists tasks with dates (at least three dates or days)', count: '\\d+(st|nd|rd|th)?\\b|monday|tuesday|wednesday|thursday|friday|saturday|sunday', min: 3, flags: 'i' },
            { name: 'Names the check-in', uses: 'check[- ]?in', flags: 'i' },
            { name: 'Says where the plan lives', uses: 'doc|sheet|spreadsheet|board|folder|drive|link', flags: 'i' },
          ],
          hints: [
            'Start with the goal in one line.',
            'Then one line a person: name, task, due date.',
            'End with the weekly check-in time and a link to where the plan lives.',
          ],
          solution: 'Thanks for a great kickoff! Our goal: a 30-page study guide covering all 12 chapters by May 1.\n\nAna: chapters 1 to 3 and the final edit, by April 28.\nLeo: chapters 4 to 6, by April 21.\nMia: chapters 7 to 9, by April 21.\nSam and Jo: chapters 10 to 12 and the practice questions, by April 24.\n\nOur check-in is every Sunday at 7 p.m. for 15 minutes. The plan and the chapter tracker are in the shared folder linked here.',
          review: 'Look for the goal, one owner and date per task, the check-in time and a link to the plan.',
          after: 'Everyone can see who owns what and by when. Most small projects that fail never had that one message.',
        },
      },
      { pause: 'Questions? Kickoffs feel awkward the first time. Ask about any part you are nervous to run.' },
      {
        explain: {
          ask: 'Explain why you should ask why a team is behind before pushing it to go faster.',
          look: ['cause', 'blocker', 'scope', 'date', 'push'],
          model: 'Being behind is a symptom. The cause may be an unclear task, a stuck person or too much scope. Pushing harder fixes none of those, while finding the blocker lets you help, cut scope or move the date.',
        },
      },
    ],
    recap: [
      'Run a 30-minute kickoff with an agenda, and end by reading back each owner and date.',
      'Hand off every task with outcome, limits, authority and a check-in, in writing.',
      'Track work done against the plan each week, and ask why before you push.',
      'Keep a two-minute daily leader\'s log; it becomes your story.',
    ],
    words: [
      { term: 'kickoff', means: 'the first meeting of a project, where goals, owners and dates are set' },
      { term: 'burn-up chart', means: 'a chart of work completed over time against the total planned' },
      { term: 'pace', means: 'how much work a team finishes in a set period' },
      { term: 'leader\'s log', means: 'a short daily record of what a leader did, decided and noticed' },
    ],
    homework: {
      deed: 'Run your project kickoff and post the owners-and-dates summary',
      how: '1. Hold a 30-minute kickoff (in person or by video) with the agenda from class. 2. Hand off each task with outcome, limits, authority and a check-in. 3. Post the summary in your group\'s channel. 4. Set up a simple tracker (a shared sheet or a board) showing work done against the plan. 5. Start your leader\'s log today and write in it each day this week.',
      link: 'https://www.atlassian.com/team-playbook/plays/project-kickoff',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'emgt302-15',
    title: 'Your project: check in and improve',
    minutes: 13,
    goals: [
      'Measure your project against its goal at the halfway point',
      'Gather honest, anonymous feedback from your team and read it fairly',
      'Make one or two changes and tell the team what you changed',
    ],
    steps: [
      {
        say: 'You are halfway. Today you check two things: is the work on track, and how is the team? Then you change something, and say so.',
        board: {
          title: 'EMGT 302 · Your Project: Check and Improve',
          lines: [
            'The work: progress against the goal',
            'The team: an anonymous pulse check',
            'Start, stop, continue',
            'You said, we did',
          ],
        },
      },
      { say: 'Start with the work. Put done next to planned, as in lesson fourteen. A gap is not a failure; a gap you do not see is.' },
      { say: 'If you are on track, say so to the team. Progress named out loud keeps people going through the dull middle of a project.' },
      { say: 'Then the team. People rarely tell their leader the hard thing face to face. A short anonymous form makes it safer to say.' },
      {
        say: 'Keep the form to five questions or fewer. Here are good ones; a free online form tool is plenty.',
        board: {
          title: 'A five-question pulse check',
          lines: [
            '1 to 5: I know what is expected of me',
            '1 to 5: I can raise a problem without worry',
            '1 to 5: Our check-ins are worth the time',
            'Start / stop / continue: one line each',
            'Anything else I should know?',
          ],
        },
      },
      { say: 'Say why you are asking and that you will share what you change. Then read every answer before you react, and do not try to guess who wrote what.' },
      {
        check: {
          ask: 'One answer on the form is sharp: "Check-ins drag and the leader talks too much." What is the best response?',
          replies: ['Find out who wrote it', 'Thank the team for honesty, and shorten the check-ins with others talking first', 'Explain why the check-ins are fine', 'Stop asking for feedback'],
          right: 1,
          why: 'Sharp feedback is a gift; it was hard to give. Hunting the writer ends honest feedback for good. Act on it visibly so people see it was worth saying.',
        },
      },
      {
        lab: {
          title: 'Reading the pulse check',
          at: 0,
          intro: 'Come to the demonstration table. Bea ran a pulse check with her five engineers. Let us read the results with her.',
          steps: [
            {
              do: 'Look at the scores',
              see: '"I know what is expected" averages 4.6. "I can raise a problem without worry" averages 2.8. "Check-ins are worth the time" averages 3.4.',
            },
            {
              do: 'Find the signal',
              ask: 'Which result should Bea act on first?',
              replies: ['Clear expectations, at 4.6', 'Raising problems without worry, at 2.8', 'Check-ins, at 3.4'],
              right: 1,
              why: 'Safety to raise problems is the lowest score and the most important. If people hide problems, every other plan is built on bad information.',
            },
            {
              do: 'Read the comments',
              see: 'Two people wrote "stop" next to "debating every bug in the check-in". One wrote "start" next to "a place to flag risks early, even half-formed".',
            },
            {
              do: 'Choose the changes',
              ask: 'Which pair of changes fits the evidence?',
              replies: ['Longer check-ins and a new rule against complaints', 'A risks-first slot, with thanks for each risk raised, and bug debates in their own thread', 'No change until next quarter'],
              right: 1,
              why: 'It answers both comments and the low score directly. Thanking people for bad news is how a leader raises safety, one meeting at a time.',
            },
          ],
          record: 'In your own words: which result you would act on first in your own project, and the change you would make.',
          after: 'Read the numbers, then the words, then pick one or two changes. More than that, and nothing changes well.',
        },
      },
      { say: 'Many teams run a short retrospective here too: fifteen minutes, three columns, start, stop, continue. Everyone writes before anyone speaks.' },
      {
        say: 'Now do the arithmetic on your own form. Here is how Rosa read hers.',
        board: {
          title: 'Rosa\'s pulse check, 5 answers',
          lines: [
            '"I can raise a problem": 4, 5, 2, 4, 3',
            'Average: add them, divide by 5',
            'Also count how many gave a 4 or 5',
            'Low scores: ask the group, not one person',
          ],
        },
      },
      {
        solve: {
          title: 'Average a pulse score',
          prompt: 'Five team members rated "I can raise a problem without worry" from 1 to 5: 4, 5, 2, 4 and 3. What is the average score?',
          answer: 3.6,
          tolerance: 0.01,
          hints: [
            'Add the five scores.',
            '4 + 5 + 2 + 4 + 3 = 18. Divide by 5.',
          ],
          solution: 'Sum = 4 + 5 + 2 + 4 + 3 = 18. Average = 18 ÷ 5 = 3.6. Three of the five gave a 4 or 5, so 60% agree.',
          after: '3.6, with one person at 2. Worth a word to the whole group about how to raise problems early.',
        },
      },
      { say: 'With so few people, one score moves the average a lot. Read it as a hint to follow up, not a verdict, and keep the answers anonymous.' },
      { say: 'Now improve the work too. If you are behind, choose now: cut the least valuable scope, get help, or move the date.' },
      { say: 'Whatever you choose, tell the people who depend on the result now, not on the last day. Early bad news is a favor; late bad news is a surprise.' },
      {
        say: 'Finally, close the loop. Tell the team what you heard and what you are changing. Copy the shape.',
        board: {
          title: 'You said, we did',
          lines: [
            'Thank you: 5 of 5 answered',
            'You said: check-ins drag, problems are hard to raise',
            'We will: 10-minute check-ins, risks first',
            'We will: debates move to their own thread',
          ],
        },
      },
      {
        check: {
          ask: 'Why tell the team what you changed after a feedback form?',
          replies: ['It is required by law', 'To prove the form was anonymous', 'So they see their feedback mattered, and keep giving it', 'To end the project early'],
          right: 2,
          why: 'Feedback that disappears teaches people not to bother. "You said, we did" shows it worked, and the next form gets more honest answers.',
        },
      },
      { pause: 'Questions? If your project is behind or the team is struggling, describe it and we will choose a change together.' },
      {
        note: {
          prompt: 'In your own words: what your pulse check showed, the one or two changes you are making, and why.',
          example: 'Expectations are clear, but only two of five feel safe raising problems. I will start check-ins with risks and thank whoever flags one.',
        },
      },
    ],
    recap: [
      'At the halfway point, compare done with planned, and decide early whether to cut scope, get help or move the date.',
      'Use a short anonymous pulse check, read it all before reacting, and never hunt for who wrote what.',
      'Act on the lowest important score with one or two changes.',
      'Close the loop with "you said, we did" so people keep telling you the truth.',
    ],
    words: [
      { term: 'pulse check', means: 'a short, often anonymous survey of how a team is doing' },
      { term: 'retrospective', means: 'a team meeting to look back at how work went and agree on changes' },
      { term: 'start, stop, continue', means: 'a simple retrospective format: what to begin, end and keep doing' },
      { term: 'closing the loop', means: 'telling people what was done with their input' },
    ],
    homework: {
      deed: 'Run a pulse check on your project team and post "you said, we did"',
      how: '1. Update your tracker: done against planned. 2. Make a five-question anonymous form with a free tool and send it to your team with a line on why. 3. Read every answer, average the scores and list the start, stop and continue comments. 4. Choose one or two changes, plus any change to scope or date. 5. Post "you said, we did" to the team, and note it in your leader\'s log.',
      link: 'https://www.atlassian.com/team-playbook/plays/retrospective',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'emgt302-16',
    title: 'Your project: finish, show it and grow',
    minutes: 13,
    goals: [
      'Close a project well: deliver, look back and thank the people who did it',
      'Tell your project as a STAR story and a résumé line with a number',
      'Choose what to learn next on the path to leading engineers',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the project, look back with the team, and turn what you did into a story you can tell an employer.',
        board: {
          title: 'EMGT 302 · Your Project: Finish and Show',
          lines: [
            'Deliver, then measure against the goal',
            'A final retrospective and real thanks',
            'Your STAR story and résumé line',
            'What to learn next',
          ],
        },
      },
      { say: 'First, deliver. Hand the result to the people it was for, and check it against the goal you wrote in lesson thirteen, number for number.' },
      {
        solve: {
          title: 'How close to the goal?',
          prompt: 'Rosa\'s goal was a guide covering 12 chapters. On the day, the team delivered 11 finished chapters. What percent of the goal was met? Round to one decimal place.',
          answer: 91.7,
          accept: ['91.67'],
          unit: '%',
          hints: [
            'Divide what was delivered by what was planned.',
            '11 ÷ 12 = 0.9167. Multiply by 100.',
          ],
          solution: '11 ÷ 12 = 0.9167, so 91.7% of the goal. Say it plainly, with what was cut and why: "11 of 12 chapters; we cut chapter 12 to finish on time."',
          after: '91.7%, on time. An honest number with a reason beats a fuzzy claim of success.',
        },
      },
      { say: 'Then a final retrospective, thirty minutes: what went well, what did not, what you would each do next time. Write it down and share it.' },
      { say: 'Then thank people, by name and for the specific thing they did. "Leo, your practice questions are why half the class used the guide."' },
      { say: 'Specific thanks costs nothing and people remember it for years. Do it in front of the group, and again in a private note to each person.' },
      {
        check: {
          ask: 'Which thank-you does the most good?',
          replies: ['"Thanks, team!"', '"Great job, everyone, as always."', '"Mia, you rewrote chapter 8 when the old notes were wrong, and it is the clearest one."', '"Thanks to me for leading."'],
          right: 2,
          why: 'It names the person and the exact thing they did, and why it mattered. Specific thanks is the same skill as specific feedback.',
        },
      },
      { say: 'If the work lives on, hand it off: who owns it now, where it lives, what is left. Then close the project so nobody wonders if it is still running.' },
      { say: 'Now make it yours. Employers ask, "Tell me about a time you led a team." Your answer is a STAR story, built from your leader\'s log.' },
      {
        say: 'Copy the four parts of STAR.',
        board: {
          title: 'A STAR story',
          lines: [
            'Situation: the group and the problem',
            'Task: what you were responsible for',
            'Action: what you did as the leader',
            'Result: numbers, and what you learned',
          ],
        },
      },
      { say: 'Most of the time goes on Action, and it says "I", not "we": I wrote the charter, I noticed we were behind, I changed the check-ins.' },
      {
        say: 'The résumé line is the same story in one sentence: a strong verb, what you led, and a number.',
        board: {
          title: 'From story to résumé line',
          lines: [
            'Weak: "Was part of a study group."',
            'Strong: "Led 5 classmates to write a 30-page',
            '  study guide in 3 weeks; 40 students used it."',
            'Verb + who + what + a number',
          ],
        },
      },
      {
        code: {
          title: 'Your STAR story',
          kind: 'write',
          prompt: 'Write the STAR story of your own project, as you would say it in an interview, in four short paragraphs: situation, task, action and result. End with one thing you learned.',
          starter: 'Situation:\n\nTask:\n\nAction:\n\nResult:',
          tests: [
            { name: 'About 120 to 260 words', words: [120, 260] },
            { name: 'Four paragraphs', paragraphs: [4, 4] },
            { name: 'Speaks of your own actions ("I")', count: '\\bI\\b', min: 3 },
            { name: 'Has a number in the result', uses: '\\d' },
            { name: 'Says what you learned', uses: 'learn', flags: 'i' },
          ],
          hints: [
            'Situation and task: two or three sentences each on the group, the problem and your job.',
            'Action: three or four things you did, each starting "I": I wrote, I asked, I changed.',
            'Result: the numbers against your goal, then "I learned that..."',
          ],
          solution: 'Situation: Our Organic Chemistry class had a hard final worth 40% of the grade, and many students had no good way to review.\n\nTask: I offered to lead four classmates in writing a shared study guide covering all 12 chapters in three weeks.\n\nAction: I wrote a one-page charter with goals, roles and a weekly check-in. I handed off chapters with clear dates. When we fell behind in week one, I asked each person what was in the way and cut one chapter. A pulse check showed people felt unsure raising problems, so I started check-ins with risks first.\n\nResult: We delivered 11 of 12 chapters on time, and 40 students used the guide. I learned that asking why we were behind worked far better than pushing harder.',
          review: 'Look for a clear situation and task, several specific "I" actions, a result with numbers, and an honest lesson learned.',
          after: 'That is a real answer to a real interview question, and it is true. Practice saying it aloud in about two minutes.',
        },
      },
      {
        say: 'What to learn next? A short list to start.',
        board: {
          title: 'Next steps for a future lead',
          lines: [
            'Read: The Manager\'s Path, Camille Fournier',
            'Read: Radical Candor, Kim Scott',
            'Read: Getting to Yes, Fisher and Ury',
            'Project management: PMI\'s CAPM, then the PMP',
            'Lead again: a lead role, a club office, a mentee',
          ],
        },
      },
      { say: 'The best teacher is the next team. Ask for small leadership jobs early: mentoring a new hire, running a meeting, leading a feature.' },
      {
        check: {
          ask: 'In an interview, a candidate describes a team project only with "we did" and "we decided". What is missing?',
          replies: ['Enough numbers about the team', 'A longer situation', 'Any mention of the team', 'What he himself did, so the interviewer can judge his part'],
          right: 3,
          why: 'Interviewers hire a person, not a team. Say "I" for your own actions, give the team credit for theirs, and show the result in numbers.',
        },
      },
      { pause: 'Questions? This is our last one. Ask about your project, your story, or the step from engineer to lead.' },
      {
        explain: {
          ask: 'Explain what you would do differently if you led this project again, and why.',
          look: ['next time', 'because', 'team', 'earlier', 'learned'],
          model: 'Next time I would check hours against capacity more carefully and run the pulse check in week one, because the team felt unsure raising problems earlier than I noticed, and we lost a chapter to it.',
        },
      },
    ],
    recap: [
      'Deliver, measure against the goal in numbers, and say plainly what was cut and why.',
      'Close with a retrospective, specific thanks by name and a clean hand-off.',
      'Tell it as a STAR story with "I" actions and numbers, and as a one-line résumé entry.',
      'Keep leading: read, take small leadership roles and learn from each team.',
    ],
    words: [
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'hand-off', means: 'passing ongoing work to a new owner with what they need to carry it on' },
      { term: 'CAPM', means: 'Certified Associate in Project Management, an entry-level certificate from PMI' },
      { term: 'PMP', means: 'Project Management Professional, PMI\'s certificate for experienced project managers' },
      { term: 'mentee', means: 'a person you guide and advise as they grow in their work' },
    ],
    homework: {
      deed: 'Deliver your project, thank your team and write your STAR story',
      how: '1. Deliver the result and measure it against your charter\'s goal. 2. Run a 30-minute retrospective and share the notes. 3. Thank each person by name for something specific. 4. Write your STAR story and one résumé line with a number. 5. Say the story aloud in two minutes and record it on your phone. Keep the charter, tracker, notes, story and recording together as your portfolio piece.',
      link: 'https://www.pmi.org/certifications/certified-associate-capm',
    },
  },
];

export const EXAM = [
  {
    ask: 'On a now-next-later roadmap, what does an item in the Later column tell a customer?',
    replies: ['It will ship on a fixed date next year', 'It has been canceled', 'It is the team\'s top priority', 'It is a direction the team means to explore, not a promise of a date'],
    right: 3,
    why: 'The further out the work, the less certain it is, so Later shows intent and order, not a date. Only near items get firm plans; a roadmap is not a contract.',
  },
  {
    ask: 'Which delegation gives the engineer the most to work with?',
    replies: ['Build the thing like last time', 'Response under 200 ms by the 15th. You pick the design, spend up to $300. Show me a plan Wednesday.', 'Get it done soon', 'Do whatever you think is best'],
    right: 1,
    why: 'It states the outcome, limits, authority and a check-in. The others are either all steps and no goal, or no limits and no check.',
  },
  {
    ask: 'A manager has 6 direct reports and holds a 45-minute one-on-one with each every week. How many hours a week is that?',
    replies: ['2.5', '3.5', '4.5', '6'],
    right: 2,
    why: '6 × 45 = 270 minutes, and 270 ÷ 60 = 4.5 hours a week.',
  },
  {
    ask: 'A team that never disagrees is described as polite and calm. What might be hiding?',
    replies: ['People may not feel safe to say what they really think', 'Perfect performance', 'A shortage of work', 'A good manager'],
    right: 0,
    why: 'Silence can mean low psychological safety. Healthy teams argue about the work, openly, and still trust each other.',
  },
  {
    ask: 'What makes a meeting\'s action item useful?',
    replies: ['A long description', 'A named owner and a due date', 'The names of everyone who attended', 'A promise to discuss it again'],
    right: 1,
    why: 'An action without an owner and a date has no one to ask and nothing to check. "Marcus tests supply B by Thursday" is something a team can follow up.',
  },
  {
    ask: 'An hour before a demo, a teammate is about to push a change that disables a safety interlock on the test rig. Which conflict style fits?',
    replies: ['Accommodating: let it go, to keep goodwill', 'Avoiding: stay out of it', 'Compromising: disable it for half the demo', 'Competing: stop the change firmly, and talk it through afterward'],
    right: 3,
    why: 'Safety is the case for competing: act firmly when being wrong is costly and there is no time. Giving way, staying out or meeting halfway all leave the hazard in place.',
  },
  {
    ask: 'Which feedback follows the situation, behavior, impact pattern?',
    replies: ['You are careless with details.', 'Be more careful.', 'In Monday\'s demo, the slides had two wrong numbers, and the client questioned the whole analysis.', 'I think you did not prepare because you were bored.'],
    right: 2,
    why: 'It names the situation and what was seen and the effect. It does not guess at motives or attach a label.',
  },
  {
    ask: 'Two engineers each insist on the same shared test bench on Tuesday. What is the best first step toward a deal?',
    replies: ['Ask each what they need it for and when, looking for a fit', 'Give it to whoever is more senior', 'Toss a coin', 'Ban both from the bench'],
    right: 0,
    why: 'Their positions clash, but their interests may not: one may need only two hours, or another bench may work. Asking why reveals options.',
  },
  {
    ask: 'A supplier will not sell below $14,000. You can pay at most $17,500. What is the width of the zone of possible agreement?',
    replies: ['$1,750', '$7,000', '$31,500', '$3,500'],
    right: 3,
    why: 'The zone runs from $14,000 to $17,500, a width of $3,500. A price inside that range beats both sides walking away.',
  },
  {
    ask: 'A project has reach 800, impact 2, confidence 100% and effort 2 person-months. A second has reach 3,000, impact 1, confidence 50%, effort 5. Which scores higher by RICE?',
    replies: ['The second, 300 against 800', 'The first, 1,600 against 300', 'The first, 800 against 300', 'They tie'],
    right: 2,
    why: 'First: 800 × 2 × 1 ÷ 2 = 800. Second: 3,000 × 1 × 0.5 ÷ 5 = 300. The first wins: its higher impact, full confidence and lower effort outweigh the second\'s larger reach.',
  },
  {
    ask: 'An engineer says, "The vendor\'s part failed. What should I do?" Which reply avoids reverse delegation?',
    replies: ['"What options do you see? Pick one and tell me by 3 p.m."', '"Leave it with me and I will get back to you."', '"I will email the vendor myself."', '"Just wait and see if it happens again."'],
    right: 0,
    why: 'It keeps the next move with the engineer and sets a time to report. The others take the problem onto the manager\'s back or ignore it.',
  },
  {
    ask: 'A weekly 1-hour meeting has 10 people whose time costs $70 an hour. Held 48 weeks a year, what does it cost in a year?',
    replies: ['$3,360', '$33,600', '$700', '$6,720'],
    right: 1,
    why: 'One meeting: 10 × 1 × $70 = $700. A year: 700 × 48 = $33,600. Worth it only if the meeting decides things a written update could not.',
  },
  {
    ask: 'Job P costs $12k a week while waiting and takes 4 weeks. Job Q costs $9k a week and takes 1 week. By cost of delay ÷ duration, which goes first?',
    replies: ['P, because it costs more per week', 'P, because it is longer', 'Q, with a score of 9 against P\'s 3', 'Neither; they tie'],
    right: 2,
    why: 'P: 12 ÷ 4 = 3. Q: 9 ÷ 1 = 9. Q goes first: it is short and costly to leave waiting, so it stops its cost quickly and delays P only a week.',
  },
  {
    ask: 'Your BATNA is another firm at $60,000 plus $6,000 to switch. The firm you prefer will not go below $57,000. How wide is the zone of possible agreement?',
    replies: ['$3,000', '$6,000', '$66,000', '$9,000'],
    right: 3,
    why: 'Your walk-away is the full cost of the BATNA: 60,000 + 6,000 = $66,000. The zone runs from $57,000 to $66,000, a width of $9,000.',
  },
  {
    ask: 'A key result aimed to cut build time from 20 minutes to 10. At quarter\'s end it is 14 minutes. Scored as the share of the distance covered, what is the score?',
    replies: ['0.6', '0.4', '0.7', '1.4'],
    right: 0,
    why: 'Planned drop = 20 − 10 = 10 minutes. Real drop = 20 − 14 = 6 minutes. Score = 6 ÷ 10 = 0.6, a good result on a stretch goal.',
  },
  {
    ask: 'A strong engineer starts missing deadlines after his work moved to a new technology. What should his manager do first?',
    replies: ['Start a formal improvement plan at once', 'Talk privately, ask what is in the way, and listen for the cause', 'Move his work to others without telling him', 'Mention it in his yearly review only'],
    right: 1,
    why: 'Find the cause first: here it is likely skill, which calls for training and pairing. Jumping to formal steps or silence is unfair and usually makes it worse.',
  },
  {
    ask: 'A service has an SLO of 99.9% availability over a 30-day month. About how many minutes of downtime does its error budget allow?',
    replies: ['4.3 minutes', '432 minutes', '43.2 minutes', '99.9 minutes'],
    right: 2,
    why: 'A 30-day month has 43,200 minutes, and 0.1% of that is 43.2 minutes. An outage past that spends the whole month\'s budget.',
  },
  {
    ask: 'Which action item from a blameless postmortem is best?',
    replies: ['Remind everyone to be careful', 'Do not let the on-call engineer deploy again', 'Talk about it next quarter', 'Add a staged rollout for config changes; owner Lee; due April 4'],
    right: 3,
    why: 'It closes a gap in the system and has an owner and a date. Reminders change nothing, and punishing a person teaches the team to hide mistakes.',
  },
  {
    ask: 'In a U.S. job interview, which question may an interviewer ask?',
    replies: ['"Are you legally authorized to work in the U.S.?"', '"How old are you?"', '"Are you planning to have children?"', '"What country were you born in?"'],
    right: 0,
    why: 'Work authorization may be asked. Age, national origin and family plans (tied to sex and pregnancy) are off limits under federal law the EEOC enforces.',
  },
  {
    ask: 'Two people are each marked Accountable for the same task on a RACI chart. What is the likely problem?',
    replies: ['Too few people are informed', 'No one truly owns the result, so each may assume the other will', 'The task will finish early', 'The chart has too many consulted people'],
    right: 1,
    why: 'RACI allows exactly one Accountable per task. Shared accountability blurs ownership, and things fall between the two people.',
  },
];
