// EMGT 302 — Leading Technical Teams & Organizations. Professor Marisol Quispe, the Echo Room, in the
// Proving Works. Four lessons and the final test; the shape is written at the top of ./index.js.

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
      how: 'Pick a real task from a team, club, family or work: planning an event, a report, a chore. Write the outcome, the limits, what the person may decide alone, and the check-in. Then hand it off for real to one person, and note what they asked you.',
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
];

export const EXAM = [
  {
    ask: 'On a now-next-later roadmap, what does an item in the Later column tell a customer?',
    replies: ['It will ship on a fixed date next year', 'It has been cancelled', 'It is the team\'s top priority', 'It is a direction the team means to explore, not a promise of a date'],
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
];
