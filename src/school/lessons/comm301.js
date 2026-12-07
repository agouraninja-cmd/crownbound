// COMM 301 — Organizational Communication. Professor Naledi Mthembu, the Media Studio
// (the Herald House). How information moves inside a workplace, culture and the
// message about a change, speaking to customers and the public, and a crisis.
// Its stations: 0 the demonstration table (a message passed down four layers; two
// customer notices), 1 the microphone booth (Kofi: a change announcement, then a
// first statement in a crisis, recorded and played back), 2 the data wall (Elise:
// a complaint log read for its pattern). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm301-1',
    title: 'How information flows in an organization',
    minutes: 13,
    goals: [
      'Name the four directions information travels and the informal grapevine',
      'Say where a message is likely to get lost and why',
      'Pick the right channel for a message and count the links in a team',
    ],
    steps: [
      {
        say: 'Welcome to the Media Studio. I am Professor Mthembu. This class is about the place most of you will work: an organization.',
        board: {
          title: 'COMM 301 · Lesson 1: How information flows',
          lines: [
            'Formal and informal channels',
            'Down, up, sideways, across',
            'Where messages get lost',
            'Choosing the channel; counting the links',
          ],
        },
      },
      { say: 'Before I ran communications for a hospital, I worked in radio. Radio taught me one thing: a message is only as good as the path it travels.' },
      { say: 'At the hospital, I once watched a schedule change reach the night nurses through the lunchroom a day before it reached them by email.' },
      {
        say: 'Every organization has two sets of paths. The formal ones are drawn on the org chart. The informal ones are who actually talks to whom.',
        board: {
          title: 'Two kinds of channels',
          lines: [
            'Formal: the org chart, memos, meetings, the intranet',
            'Informal: lunch tables, hallway talk, group chats',
            'Both carry real information',
            'The informal path is usually faster',
          ],
        },
      },
      {
        say: 'On the formal side, information moves in four directions. Learn the names. You will use them for the rest of your career.',
        board: {
          title: 'Four directions',
          lines: [
            'Downward: leaders to staff (goals, policies, decisions)',
            'Upward: staff to leaders (problems, results, ideas)',
            'Horizontal: peers to peers, same level',
            'Diagonal: across both level and department',
          ],
        },
      },
      { say: 'Downward is the one leaders are good at. Upward is the one that breaks. People hold back bad news from the person who decides their raise.' },
      {
        check: {
          ask: 'A dishwasher tells the kitchen manager that the dish machine has been leaking since Monday. Which direction is this?',
          replies: ['Downward', 'Upward', 'Horizontal', 'Diagonal'],
          right: 1,
          why: 'The dishwasher is lower on the chart and is telling someone above. Upward messages are how leaders learn about problems early, if staff feel safe sending them.',
        },
      },
      { say: 'Now the informal path. The grapevine is the web of casual talk. It is fast and full of feeling, often right on the gist and wrong on details.' },
      { say: 'The grapevine fills any silence. When leaders say nothing about layoffs or a move, people do not wait. They guess, and the guess spreads.' },
      {
        say: 'Even a formal message can fail on the way down. Each layer shortens it, and each layer drops something. Come to the table and watch it happen.',
      },
      {
        lab: {
          title: 'A message passed down four layers',
          at: 0,
          intro: 'Come to the demonstration table. I have four cards. Each is what one person told the next about the same delivery change.',
          steps: [
            {
              do: 'Read the director’s original',
              see: 'It says: "Deliveries move from Tuesday to Thursday starting June 3, because the loading dock is being repaved. Please tell your crews, and call every customer who has a Tuesday slot."',
            },
            {
              do: 'Read what the manager passed on',
              see: 'It says: "Deliveries are moving to Thursday starting June 3 for dock work. Tell your crews." The reason survives. The job of calling customers is gone.',
            },
            {
              do: 'Read what the supervisor told the driver',
              see: 'It says: "Heads up, deliveries are moving to Thursday soon." The start date has vanished. "Soon" could mean tomorrow or next month.',
            },
            {
              do: 'Check the last card',
              ask: 'What went missing first, and what was the cost?',
              replies: [
                'The reason, so people were annoyed',
                'The word "please", so people were offended',
                'The action: no one now owns calling customers',
              ],
              right: 2,
              why: 'The first layer dropped the one instruction that required someone to do something. Reasons can be lost and the job still works. A lost action means customers show up Tuesday to no truck.',
            },
          ],
          record: 'In your own words: what could the director have written so that the action could not be dropped?',
          after: 'Name a person, name the task and put a date on it. Then it survives a hand-off.',
        },
      },
      {
        say: 'Four things go wrong again and again. Filtering trims bad news. Distortion is the telephone game. Overload buries it. Silos keep groups apart.',
        board: {
          title: 'Where messages get lost',
          lines: [
            'Filtering: bad news trimmed on the way up',
            'Distortion: each retelling changes it',
            'Overload: too many messages, so none are read',
            'Silos: teams that do not share what they know',
          ],
        },
      },
      { say: 'The fixes are plain. Say the action and the date. Put it in writing. Ask the receiver to say it back. And reward people who bring bad news early.' },
      {
        say: 'Part of the job is choosing the channel. A rule of thumb: the more sensitive or complicated the message, the richer the channel should be.',
        board: {
          title: 'Pick the channel by the job',
          lines: [
            'Quick fact, low stakes: chat message',
            'Details someone will need later: email or shared doc',
            'Sensitive or confusing: a call or a face-to-face talk',
            'Big change: say it live, then follow up in writing',
          ],
        },
      },
      {
        check: {
          ask: 'A manager must tell an employee that her position is being cut. Which first channel is best?',
          replies: ['A group chat message, so everyone hears at once', 'A short email, so there is a record', 'A private conversation, with a written follow-up after', 'A note on the break-room board'],
          right: 2,
          why: 'Hard news about a person needs a human voice and a private place. The written follow-up then gives the details she will not remember from the shock.',
        },
      },
      {
        say: 'One more piece of arithmetic. In a group of n people, the two-person links number n times (n minus 1), divided by 2. More people, many more paths.',
        board: {
          title: 'Links in a group',
          lines: [
            'links = n × (n − 1) ÷ 2',
            '4 people: 4 × 3 ÷ 2 = 6 links',
            '6 people: 6 × 5 ÷ 2 = 15 links',
            'Double the team, and the links more than quadruple',
          ],
        },
      },
      {
        solve: {
          title: 'Links in a department',
          prompt: 'A department has 8 people and they all talk to each other. Using links = n × (n − 1) ÷ 2, how many two-person links are there?',
          answer: 28,
          unit: 'links',
          hints: [
            'n is 8. Compute n − 1 first.',
            '8 × 7 = 56. Now divide by 2.',
          ],
          solution: 'links = 8 × (8 − 1) ÷ 2 = 8 × 7 ÷ 2 = 56 ÷ 2 = 28. Four people have 6 links; eight have 28. This is why big teams need meetings, shared documents and a clear owner.',
          after: 'Twenty-eight paths, and each one can carry a different version of the facts. That is why growing teams write things down.',
        },
      },
      {
        note: {
          prompt: 'Think of the last time something changed at a job, school or club. Sketch how you heard about it, step by step.',
          example: 'I heard from a friend in the hall. The email came two days later. The coach never said it to us.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up the day: information moves in four directions, it leaks at every hand-off, and you choose the channel on purpose.' },
    ],
    recap: [
      'Information moves downward, upward, horizontally and diagonally, through formal channels and the informal grapevine.',
      'Messages get lost by filtering, distortion, overload and silos. Name the action, the owner and the date to make one survive.',
      'Match the channel to the job: chat for quick facts, writing for details, a human voice for sensitive news.',
      'The number of links in a group of n people is n × (n − 1) ÷ 2, so growing teams need structure.',
    ],
    words: [
      { term: 'formal channel', means: 'an official path for messages, such as a memo, a meeting or the org chart' },
      { term: 'grapevine', means: 'the informal network of casual talk that spreads news fast and often loosely' },
      { term: 'upward communication', means: 'messages from lower levels to higher ones: problems, results and ideas' },
      { term: 'filtering', means: 'a sender trimming or softening a message, often bad news, before passing it on' },
      { term: 'silo', means: 'a group or department that does not share information with others' },
      { term: 'channel', means: 'the medium a message travels by, such as email, chat, a call or a meeting' },
    ],
    homework: {
      deed: 'Map how news travels in one real group you belong to',
      how: 'Pick a team, club, class or job. List five messages it receives in a normal month (a schedule change, a deadline, a policy). For each one write who sends it, the channel, who hears it last and what could get lost. Then circle the one weak spot and write one sentence for how to fix it. Twenty minutes is plenty.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm301-2',
    title: 'Culture, change and internal messages',
    minutes: 14,
    goals: [
      'Describe a culture at three levels and spot a gap between what it says and does',
      'Name what people ask when a change is announced',
      'Write a plain, honest message about a change',
    ],
    steps: [
      {
        say: 'Today we deal with two big things that determine how work feels: culture and change. And the way you write about them decides how people take them.',
        board: {
          title: 'COMM 301 · Lesson 2: Culture, change, messages',
          lines: [
            'What culture is, and how it shows',
            'What people want to know when things change',
            'A plain change message',
            'Say it honestly, and more than once',
          ],
        },
      },
      { say: 'Culture sounds soft. It is not. Culture is how people behave when the boss is not watching, and communication is how it gets passed on.' },
      {
        say: 'A simple way to look at it comes from the scholar Edgar Schein. He described culture at three levels, from what you can see to what drives it.',
        board: {
          title: 'Three levels of culture (Schein)',
          lines: [
            'Artifacts: what you can see (dress, office, slogans)',
            'Espoused values: what the group says it believes',
            'Basic assumptions: what people really act on',
            'The deepest level is rarely written down',
          ],
        },
      },
      { say: 'Here is the trap. A poster says "Safety first." But a supervisor who praises the crew for skipping checks to hit the number teaches the real rule.' },
      { say: 'People learn the real culture from what is rewarded, what is ignored and what is joked about. They watch actions, not posters.' },
      {
        check: {
          ask: 'The wall says "We value honesty." An employee who reported an error got a cold shoulder; the one who hid it got a promotion. What is the real culture?',
          replies: ['Honesty, because the wall says so', 'Neutral, since nothing was written down', 'Cannot tell without a survey', 'Hiding mistakes pays; honesty costs'],
          right: 3,
          why: 'Actions are the best evidence. Rewards and punishments tell people what the group really values, whatever the poster says.',
        },
      },
      { say: 'Communication builds culture through the stories people repeat, rituals like the Monday huddle, and the words everyone uses.' },
      { say: 'Now change. When people hear a change is coming, most of them are quietly asking the same few questions. Your message has to answer them.' },
      {
        say: 'Notice that "How do we feel about it?" is not on the list. People first want to know what it means for their own day.',
        board: {
          title: 'What people ask about a change',
          lines: [
            'What is changing, exactly?',
            'Why?',
            'What does it mean for me, and when?',
            'What is not changing?',
            'What is still undecided, and where do I ask?',
          ],
        },
      },
      {
        say: 'Here is a skeleton you can reuse. Facts first, in the first two lines. Then the reason, then what it means for the reader, then the open questions.',
        board: {
          title: 'The change message',
          lines: [
            '1. What changes and when (the first two lines)',
            '2. Why, in one honest sentence',
            '3. What it means for you; what stays the same',
            '4. What is not decided yet, and when you will know',
            '5. Who to ask, and how',
          ],
        },
      },
      { say: 'Say what you do not know. "We have not decided who covers weekends. You will hear by Friday." That builds more trust than any cheerful phrase.' },
      { say: 'Avoid spin. If it is bad news, do not call it exciting. People notice, and the next message you send is believed a little less.' },
      {
        say: 'Time to hear how a message sounds. Kofi has the booth set up. We will record an announcement and play it back.',
      },
      {
        lab: {
          title: 'Record a change announcement',
          at: 1,
          intro: 'Come into the booth. Kofi will record you reading an announcement that the Friday team meeting is moving to Wednesday. Then we listen.',
          steps: [
            {
              do: 'Read the first draft aloud',
              see: 'You read: "We are thrilled to announce an exciting evolution of our meeting cadence to better leverage synergies." Kofi plays it back. It sounds like a poster. No one could say what changed.',
            },
            {
              do: 'Listen for what is missing',
              ask: 'Which answers is a listener still missing after that announcement?',
              replies: [
                'Only the speaker’s name',
                'What changes, when, and what it means for me',
                'Only how long the speech was',
              ],
              right: 1,
              why: 'The draft has no day, no time and no reason. A listener has to guess, and guessing is how worry starts.',
            },
            {
              do: 'Record a plain version',
              see: 'You read: "Starting next week, the team meeting moves from Friday to Wednesday at 10. Client calls take Fridays. Updates stay the same. Questions to me by Friday." Twenty seconds, all facts.',
            },
            {
              do: 'Listen once more',
              ask: 'Why did the second version work better?',
              replies: [
                'It was louder',
                'It used bigger words',
                'It led with the change and answered what people ask',
              ],
              right: 2,
              why: 'The listener hears the news at once, then the reason and the impact. Plain facts also sound sincere.',
            },
          ],
          record: 'In your own words: what changed between the first reading and the second, and how did each one make you feel?',
          after: 'Read your message aloud before you send it. If it sounds like a poster, rewrite it.',
        },
      },
      {
        say: 'One more rule. People miss it the first time. Say it live, send it in writing, and repeat it. Leaders tire of a message before staff have heard it.',
      },
      {
        say: 'Also: most people want big news about their own job from their own manager first. Brief managers before the announcement so they can answer questions.',
      },
      {
        check: {
          ask: 'A company is changing its vacation policy. Which plan is strongest?',
          replies: [
            'Brief managers, announce live, follow in writing, and repeat it',
            'Post it on the intranet and say nothing else',
            'Email the whole company on a Friday at 5 PM',
            'Wait until someone asks',
          ],
          right: 0,
          why: 'Managers are ready for questions, the live talk carries the tone, and the written copy is the reference. Repeating it reaches the people who missed it.',
        },
      },
      {
        code: {
          title: 'Announce a change',
          kind: 'write',
          prompt: 'Your team’s shift change starts next Monday: the morning shift moves from 8 to 7 to meet a new delivery time. Weekend shifts stay the same. Write the announcement to staff in 4 to 8 sentences. Say what changes, when, why, what stays, and who to ask.',
          starter: 'We are excited to announce some changes to our scheduling to better serve our valued customers going forward.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives the start (Monday, next week, starting)', uses: '\\b(monday|next week|starting|starts|beginning)\\b', flags: 'i' },
            { name: 'Gives the reason (because, so that, to meet)', uses: '\\b(because|so that|to meet|since)\\b', flags: 'i' },
            { name: 'Says what stays the same', uses: '\\b(stay|stays|same|unchanged|not change)\\b', flags: 'i' },
            { name: 'Says who to ask', uses: '\\b(ask|questions|contact|talk to|see me)\\b', flags: 'i' },
            { name: 'No buzzwords or hype', lacks: 'excited|thrilled|synerg|leverage|streamline|valued customers|going forward', flags: 'i' },
          ],
          hints: [
            'Open with the fact in the first two lines: who, what, when. "Starting Monday, the morning shift moves from 8 to 7."',
            'Add one honest reason, then what is unchanged (weekends), then a line saying who to ask and by when.',
          ],
          solution: 'Starting next Monday, the morning shift moves from 8 to 7. This affects every weekday morning crew. We are changing it because the new delivery truck arrives at 7 and we need hands on the dock. Weekend shifts stay the same, and so do your hours per week. If the new start time is a problem for you, please see me by Thursday so we can find a fix together. I know this is early for some of you, and I appreciate your flexibility.',
          review: 'Does the message lead with the change and its date, give one honest reason, say what stays the same, and name where to ask, in plain words with no hype?',
          after: 'Notice the order: the news, the reason, what stays. It takes a minute to write and saves a week of rumors.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a poster of company values not good evidence of a company’s culture?',
          look: ['rewarded', 'behavior', 'actions', 'say'],
          model: 'A poster shows what a group says it values. Culture is what people actually do, so look at what gets rewarded and what gets punished. If the actions disagree with the poster, the actions are the culture.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: watch what is rewarded, answer what people are really asking, and put the news first.' },
    ],
    recap: [
      'Culture has three levels: artifacts, espoused values and basic assumptions. What gets rewarded tells you the truth.',
      'People facing a change ask: what, why, what it means for me, what stays, and what is undecided.',
      'Write a change message with the facts first, one honest reason, what stays the same and who to ask.',
      'Say it more than once and more than one way; brief managers first. Never spin bad news.',
    ],
    words: [
      { term: 'organizational culture', means: 'the shared habits, values and assumptions that shape how people in a group behave' },
      { term: 'artifact', means: 'a visible sign of a culture, such as dress, space, slogans and rituals' },
      { term: 'espoused values', means: 'the values a group says it holds, which may differ from what it does' },
      { term: 'basic assumptions', means: 'the unspoken beliefs people actually act on' },
      { term: 'change message', means: 'an announcement that says what is changing, why, and what it means for the reader' },
      { term: 'spin', means: 'putting a message in a flattering light by hiding or stretching the truth' },
    ],
    homework: {
      deed: 'Write and test a real change message with a friend',
      how: 'Pick a real small change in your life: a new study group time, a house rule, a club meeting day. Write the message in 5 to 8 sentences using the five-part skeleton from class. Read it to a friend or a coworker and ask them three things: What changes? What stays? Where would you ask? Fix any answer they got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm301-3',
    title: 'Communicating with customers and the public',
    minutes: 14,
    goals: [
      'Tell the groups outside an organization apart and what each needs',
      'Read a complaint log for the pattern behind it',
      'Reply to an upset customer with acknowledgement, action and a date',
    ],
    steps: [
      {
        say: 'Last time we looked at messages to your own people. Today we go outside the building: customers, neighbors, regulators and the public.',
        board: {
          title: 'COMM 301 · Lesson 3: Customers and the public',
          lines: [
            'The groups outside the building',
            'One voice, inside and out',
            'Reading complaints for patterns',
            'Answering an upset customer',
          ],
        },
      },
      { say: 'At the hospital, patients were not the only outsiders. We also spoke to families, neighbors, inspectors and reporters. Each needed something else.' },
      {
        say: 'We call each outside group a public or a stakeholder. They are not one audience. Treat them as different people with different questions.',
        board: {
          title: 'Outside groups',
          lines: [
            'Customers or clients: what do I get, and what do I do?',
            'Neighbors and community: how does this affect me?',
            'Regulators: are you following the rules?',
            'The press: what is the news, and who can I quote?',
            'Investors or donors: is it working?',
          ],
        },
      },
      { say: 'The first rule: be the same organization everywhere. What you tell customers must match what you tell staff. Today, people compare notes in minutes.' },
      { say: 'That also means employees are part of your public face. Everyone with a phone is a possible spokesperson. Good organizations train for that.' },
      { say: 'The second rule: write for the reader’s need first. Customers do not care about your process. They care what happens to them and what to do next.' },
      {
        say: 'Here is a test for any customer message. If the reader stops after the first two lines, will they know what to do?',
        board: {
          title: 'A good customer message',
          lines: [
            'Lead with what the reader needs to know or do',
            'Plain words, no jargon or legal fog',
            'Say what you do not know yet, and when you will',
            'A named person and a way to reach them',
            'A date for the next step',
          ],
        },
      },
      {
        lab: {
          title: 'Two notices about the same problem',
          at: 0,
          intro: 'Come to the table. A water utility has put out two notices about the same problem. Read both as a resident.',
          steps: [
            {
              do: 'Read notice A',
              see: 'It begins: "Pursuant to ongoing infrastructure assessments, the Utility wishes to inform stakeholders that certain service parameters may be impacted." You still cannot tell if the water is safe.',
            },
            {
              do: 'Read notice B',
              see: 'It begins: "Boil your tap water before drinking until further notice. A water main break affected your street. Use bottled water if you can." Then the date of the next update and a phone number.',
            },
            {
              do: 'Compare their first two lines',
              ask: 'Which notice serves a resident who reads only the first two lines?',
              replies: ['Notice A, because it sounds official', 'Notice B, because it says what to do', 'Neither, since both are too long'],
              right: 1,
              why: 'B leads with the action and the cause. A hides a possible health matter inside fog. Remember: advice on boiling comes from your health department.',
            },
          ],
          record: 'In your own words: why do organizations sometimes write like notice A, and what would you say to the writer?',
          after: 'Official does not have to mean unreadable. The most official-sounding notice is the one a person can act on.',
        },
      },
      {
        check: {
          ask: 'A bank changes its fees. Which opening line would a customer need most?',
          replies: [
            'We value your relationship and are committed to excellence.',
            'Pursuant to the terms of your agreement, fees may be modified.',
            'On March 1, basic checking’s monthly fee goes from $5 to $8, unless you keep $500.',
            'Banking is changing, and so are we.',
          ],
          right: 2,
          why: 'It gives the date, the amount, the change and the way out. Every other option sounds friendly or official but tells the customer nothing to act on.',
        },
      },
      { say: 'Tone matters as much as content. A customer who is already angry reads every word looking for a brush-off, so give none.' },
      {
        check: {
          ask: 'A town posts a notice that the pool is closed this week. Which first line serves residents best?',
          replies: [
            'The pool is closed Monday to Sunday for repairs. It reopens next Monday at 6 AM.',
            'The Parks Department is committed to community wellness.',
            'Due to circumstances, services may be affected.',
            'Residents are advised to remain flexible.',
          ],
          right: 0,
          why: 'It says what is closed, why, and when it ends. A reader who stops after one line still knows what to do.',
        },
      },
      { say: 'Complaints are information. Each is a customer telling you something is broken, which most never bother to do. Let us read a complaint log.' },
      {
        lab: {
          title: 'Reading a complaint log',
          at: 2,
          intro: 'Come to the data wall. Elise has pinned up one month of complaints from a small online shop. Her job is to find the pattern.',
          steps: [
            {
              do: 'Read the tally',
              see: 'The wall shows 74 complaints in all: unclear instructions 31, late delivery 24, billing error 9, damaged item 7, rude staff 3.',
            },
            {
              do: 'Find the biggest group',
              ask: 'Which category is the largest?',
              replies: ['Late delivery', 'Unclear instructions', 'Billing error'],
              right: 1,
              why: 'Thirty-one is the highest count. Late delivery, at 24, is second.',
            },
            {
              do: 'Decide what the pattern means',
              ask: 'Thirty-one customers could not follow the instructions. What is the best response?',
              replies: [
                'Reply to each one and wait for next month',
                'Rewrite the instruction sheet, and tell customers it changed',
                'Remove the product from the store',
              ],
              right: 1,
              why: 'The problem sits in the message, not in 31 separate customers. Fix the source once and the complaints stop, which is the point of reading them as data.',
            },
            {
              do: 'Check against the person behind it',
              see: 'Elise says: "The numbers tell me where to look. Then I call two of the customers, because a count never tells me what was confusing."',
            },
          ],
          record: 'In your own words: what is the difference between answering a complaint and learning from it?',
          after: 'Do both. Answer the person, then fix the cause.',
        },
      },
      {
        solve: {
          title: 'Share of complaints',
          prompt: 'The log shows 31 complaints about unclear instructions out of 74 in all. What percent of the complaints is that, to the nearest whole number?',
          answer: 42,
          tolerance: 0.6,
          unit: 'percent',
          hints: [
            'Divide the part by the whole: 31 ÷ 74.',
            '31 ÷ 74 is about 0.419. Multiply by 100.',
          ],
          solution: '31 ÷ 74 = 0.4189. Times 100 is 41.9, which rounds to 42 percent. A single cause behind four in ten complaints is a pattern, not bad luck.',
          after: 'Percentages let you compare months of different size. Four in ten is easy to say to a boss.',
        },
      },
      { say: 'Putting things right is called service recovery. It takes four moves. Acknowledge what happened. Apologize if at fault. Act, and say when. Follow up.' },
      {
        say: 'And avoid three habits: arguing about policy first, copying a form letter, and the non-apology, "sorry if you were upset."',
        board: {
          title: 'Answering a complaint',
          lines: [
            'Acknowledge: say back what went wrong',
            'Apologize: if it was your fault, say so plainly',
            'Act: what you will do, and by when',
            'Follow up: do it, and tell them',
            'Skip: "policy", form letters, "sorry if you were upset"',
          ],
        },
      },
      {
        code: {
          title: 'Answer a customer',
          kind: 'write',
          prompt: 'Maya ordered a lamp. It arrived cracked, and she got a form letter that said "Please review our return policy." Write the reply, 4 to 7 sentences: acknowledge, apologize, say what you will do and by when.',
          starter: 'Thank you for contacting us. Per our policy, damaged items must be reported within the stated window.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names the problem (the lamp, cracked, damaged)', uses: '\\b(lamp|cracked|damaged|broken)\\b', flags: 'i' },
            { name: 'Apologizes plainly', uses: '\\b(sorry|apologize|apologise)\\b', flags: 'i' },
            { name: 'Says what you will do (replace, refund, send)', uses: '\\b(replace|replacement|refund|send|ship)\\b', flags: 'i' },
            { name: 'Gives a time (days, by, within, today)', uses: '\\b(within|by|today|tomorrow|days?|business)\\b', flags: 'i' },
            { name: 'No policy talk or non-apology', lacks: '\\bpolicy\\b|if you were|inconvenience|your fault', flags: 'i' },
          ],
          hints: [
            'Say back what happened: "Your lamp arrived cracked, and the form letter did not help."',
            'Then be specific: "We will send a new lamp today" and a date for when it arrives.',
          ],
          solution: 'Maya, I am sorry. Your lamp arrived cracked, and the form letter you got did not help. We are sending a replacement today by priority shipping, and you do not need to return the broken one. It should reach you within three business days. If it does not, reply to this email and I will personally track it down.',
          review: 'Does the reply acknowledge the specific problem, apologize plainly, commit to a specific action with a time, and avoid policy talk and non-apologies?',
          after: 'That is a message a customer keeps. A sincere apology and a date turn a complaint into trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a complaint log more useful when you look for patterns than when you only answer each one?',
          look: ['pattern', 'cause', 'fix', 'source'],
          model: 'Answering fixes one person’s problem. A pattern points to a cause that is making many people unhappy, so fixing it once, such as a confusing instruction sheet, stops the whole group of complaints.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the order: what the reader needs first, a human voice, and a date. Then do what you said.' },
    ],
    recap: [
      'Outside groups, such as customers, neighbors, regulators and the press, each need different things from you. Say the same truth to all of them.',
      'Lead a message with what the reader must know or do, in plain words, with a name, a way to reach a person and a date.',
      'A complaint log is data. Count the categories to find the cause, then fix the source, not just each case.',
      'Answer a complaint by acknowledging it, apologizing if at fault, acting and following up. Skip policy talk and non-apologies.',
    ],
    words: [
      { term: 'stakeholder', means: 'any person or group affected by an organization or able to affect it' },
      { term: 'public', means: 'a group of people connected to an organization, such as customers or neighbors' },
      { term: 'plain language', means: 'writing the reader can understand and use on the first reading' },
      { term: 'non-apology', means: 'a statement that sounds like an apology but accepts no fault, such as "sorry if you were upset"' },
      { term: 'complaint log', means: 'a record of complaints sorted by type, used to find patterns' },
      { term: 'service recovery', means: 'the steps an organization takes to put things right after it has failed a customer' },
    ],
    homework: {
      deed: 'Rewrite one confusing real notice in plain language',
      how: 'Find a real confusing message you received: a terms update email, a bill notice, a school or work policy. Rewrite its first four lines so a reader knows what changed and what to do. Keep it under 120 words. Show the rewrite to someone who has not seen the original and ask them what they would do next.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm301-4',
    title: 'Crisis communication',
    minutes: 14,
    goals: [
      'Say what to do in the first hour of a crisis',
      'Match the response to how much the organization is to blame',
      'Write a first statement that says only what is confirmed',
    ],
    steps: [
      {
        say: 'This is the lesson I wish someone had given me before my first hard night at the hospital. Crises come. What matters is what you do in the first hour.',
        board: {
          title: 'COMM 301 · Lesson 4: Crisis communication',
          lines: [
            'What a crisis is',
            'The first hour',
            'Facts, honesty and apology',
            'A holding statement',
          ],
        },
      },
      { say: 'A crisis is a sudden event that threatens people, trust or the work itself, while the public is watching. A fire, a data leak, an accident, a scandal.' },
      { say: 'The first hour is rarely calm. I once had a patient-safety event reach the local news before I finished my first coffee. I was glad of a plan.' },
      {
        say: 'Three questions drive the first hour, in this order. Notice that "how do we look?" is not one of them.',
        board: {
          title: 'The first hour',
          lines: [
            '1. Are people safe? Protect them first.',
            '2. What do we know for sure? Confirm facts.',
            '3. Who must hear it first? Tell them directly.',
            'Pick one spokesperson. Keep a timeline.',
          ],
        },
      },
      { say: 'Tell your own people early, ideally before the public. They will be asked about it at the grocery store, and they should not learn it from a headline.' },
      {
        check: {
          ask: 'A fire alarm clears a community center. A visitor says it was a kitchen fire. Fire crews have not given a cause. What do you say?',
          replies: [
            'It was a kitchen fire, we believe',
            'No comment',
            'Nothing is wrong; it was a false alarm',
            'The building was evacuated at 2 PM; the cause is not yet known; we will update by 4',
          ],
          right: 3,
          why: 'State what is confirmed and say what is not known, with a time for the next update. A guess can be wrong, and "no comment" sounds like hiding.',
        },
      },
      { say: 'This is the rule that saves careers: say only what is confirmed, and say what you do not know. Then give a time you will update, and keep it.' },
      {
        say: 'In 1982, after people died from poisoned Tylenol capsules in the Chicago area, Johnson & Johnson pulled the product nationwide to protect the public.',
        board: {
          title: 'Principles that hold up',
          lines: [
            'Put people ahead of reputation',
            'Be first, be honest, be human',
            'Confirmed facts only; name the unknowns',
            'One voice; update on a promised schedule',
            'Own the fault, say what you will change',
          ],
        },
      },
      { say: 'That case is taught because the company acted for people first and spoke openly, and it was trusted for it. Silence and denial do the opposite.' },
      {
        say: 'How much responsibility the public thinks you carry should shape your response. Researcher Timothy Coombs grouped crises by that, and it is useful.',
        board: {
          title: 'Match the response to the blame (Coombs)',
          lines: [
            'Victim: a storm, a rumor, a hack on a careful firm',
            'Accidental: a technical failure no one meant',
            'Preventable: human error or misconduct by the firm',
            'More blame calls for a stronger apology and fix',
          ],
        },
      },
      { say: 'In a preventable crisis, an apology must be plain: "This was our mistake." Skip "mistakes were made," because it names no one and no action.' },
      {
        say: 'Now go to the booth. Kofi has a facts sheet from a small online shop. You will record the first statement, and we will see what it does.',
      },
      {
        lab: {
          title: 'Record the first statement',
          at: 1,
          intro: 'Come into the booth. Kofi has a facts sheet. A shop learned that a customer file with email addresses was open on the web for two days.',
          steps: [
            {
              do: 'Read the facts sheet',
              see: 'Confirmed: a file of customer email addresses was publicly reachable for two days. It is now locked. Not included: passwords and payment data. Cause: still under review. Rumor from a customer post: "they sold our data."',
            },
            {
              do: 'Choose what goes in the statement',
              ask: 'Which belongs in the first statement?',
              replies: [
                'The confirmed facts, and that the cause is under review',
                'The rumor, to answer it',
                'A guess about which employee caused it',
              ],
              right: 0,
              why: 'Only confirmed facts go in. The rumor is not confirmed, and a guess about a person is unfair and may be wrong.',
            },
            {
              do: 'Record your first take',
              see: 'You say: "We are sorry for any inconvenience." Kofi plays it back and winces. The leak was not an inconvenience; it was the shop’s own file, and "any inconvenience" sounds like a form letter.',
            },
            {
              do: 'Fix the apology',
              ask: 'Which sentence is best?',
              replies: [
                'Mistakes were made.',
                'We are sorry. Your email address was public for two days. The file is now locked.',
                'We are sorry if anyone was concerned.',
              ],
              right: 1,
              why: 'It apologizes plainly with "we," says what happened to the reader’s data and what was done, and claims nothing about the cause. The others dodge with the passive voice or "if."',
            },
            {
              do: 'Add the next update time and the advice',
              see: 'You add: "We will update everyone by Friday at noon. Until then, be careful with any email asking you to click a link." Kofi nods. "That is what a customer can act on."',
            },
          ],
          record: 'In your own words: why did the first take fail even though every word was polite?',
          after: 'A first statement is short: what happened, what we know, what we are doing, what you should do, when you will hear more.',
        },
      },
      {
        say: 'Here is the shape of that statement. Write it as a template now, so that the next time a crisis starts you only fill in the blanks.',
        board: {
          title: 'The holding statement',
          lines: [
            'What happened (confirmed only)',
            'Who is affected, and what to do',
            'What we are doing now',
            'What we do not know yet',
            'When you will hear from us next',
          ],
        },
      },
      {
        check: {
          ask: 'A crisis starts at 9 AM. Reporters call at 10. Your team still has few facts. What is the best move?',
          replies: [
            'Wait until every fact is known before saying anything',
            'Ask each employee to answer calls as they see fit',
            'Release a short holding statement now and a time for the next update',
            'Deny the story until it is proved',
          ],
          right: 2,
          why: 'Silence leaves a vacuum that rumor fills. A short, true holding statement and a promised update keep you in the story without guessing.',
        },
      },
      {
        code: {
          title: 'Write a holding statement',
          kind: 'write',
          prompt: 'A small shop left a file of customer email addresses open on the web for two days. It is fixed. No passwords or payment data were in it. The cause is under review. Write a holding statement of 4 to 7 sentences.',
          starter: 'We are sorry for any inconvenience. Mistakes were made. We take your privacy very seriously.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says what happened (email addresses, two days)', uses: 'email addresses', flags: 'i' },
            { name: 'Says what was not involved (passwords, payment)', uses: '(no|not|neither).{0,40}(password|payment)', flags: 'i' },
            { name: 'Apologizes plainly', uses: '\\b(sorry|apologize|apologise)\\b', flags: 'i' },
            { name: 'Tells readers what to do (watch, be careful, do not click)', uses: '\\b(watch|careful|do not click|suspicious|ignore)\\b', flags: 'i' },
            { name: 'Promises an update', uses: '\\b(update|hear from us|next)\\b', flags: 'i' },
            { name: 'No non-apology or empty phrases', lacks: 'inconvenience|mistakes were made|if anyone|seriously|no comment', flags: 'i' },
          ],
          hints: [
            'Start with the confirmed facts: what was exposed, for how long, and that it is now locked.',
            'Say what was not exposed, apologize with "we", tell readers what to watch for, and give a time for the next update.',
          ],
          solution: 'A file of customer email addresses was open on the web for two days. We found it and have locked it. No passwords or payment details were in it. We are sorry that your email addresses were open to the public. Please be careful with any email that asks you to click a link or share information. We are still reviewing how this happened, and we will update you by Friday at noon.',
          review: 'Does the statement give only confirmed facts, say what was not involved, apologize plainly with "we", tell readers what to do, and promise an update, with no non-apology?',
          after: 'Short, true and specific. In a crisis, that is already most of the job.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask first in a crisis, and the one thing you would never say. Keep it to your own words.',
          example: 'Is anyone hurt? What do we actually know? Who has to hear it first? I would never say "no comment."',
        },
      },
      { pause: PAUSE },
      { say: 'Prepare before it is needed: a contact list, a named spokesperson and a few templates. And when it comes, you will be glad you did.' },
    ],
    recap: [
      'In a crisis, first protect people, then confirm facts, then tell the people who need to hear it directly.',
      'Say only what is confirmed, say what you do not know yet, and promise an update time you will keep.',
      'Match the response to the blame: the more the organization is at fault, the plainer and stronger the apology and the fix.',
      'A holding statement covers what happened, who is affected, what you are doing, what is unknown and the next update.',
    ],
    words: [
      { term: 'crisis', means: 'a sudden event that threatens people, trust or operations while the public is watching' },
      { term: 'holding statement', means: 'a short first statement of confirmed facts, issued while more is learned' },
      { term: 'spokesperson', means: 'the one person chosen to speak for an organization in a crisis' },
      { term: 'confirmed fact', means: 'something verified by a reliable source, as opposed to a rumor or guess' },
      { term: 'non-apology', means: 'words that sound sorry but accept no responsibility, such as "mistakes were made"' },
      { term: 'crisis plan', means: 'a prepared list of contacts, roles, templates and steps for a crisis' },
    ],
    homework: {
      deed: 'Make a one-page crisis card for a real club or job',
      how: 'Pick a group you belong to. On one page write: who speaks for it, who decides, five phone numbers or emails to reach first, and a fill-in-the-blank holding statement using the five parts from class. Share it with one other member and ask if they can follow it at 2 AM.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm301-5',
    title: 'Auditing how one team’s information really flows',
    minutes: 13,
    goals: [
      'Trace a real set of messages and count where they pass through',
      'Spot a bottleneck from numbers instead of a feeling',
      'Write findings with a number, a cause and one fix',
    ],
    steps: [
      {
        say: 'Welcome back. In the first unit you learned how information moves. Now we practice. Today you audit a team, the way a consultant would.',
        board: {
          title: 'COMM 301 · Lesson 5: A communication audit',
          lines: [
            'Trace real messages, not opinions',
            'Count who they pass through',
            'Find the bottleneck and its cost',
            'Write the finding: number, cause, fix',
          ],
        },
      },
      { say: 'Someone will say, "Communication here is bad." That sentence is useless. You cannot fix it, and you cannot tell if you did.' },
      {
        say: 'An audit replaces that feeling with evidence. You follow a sample of real messages and record a few facts about each one.',
        board: {
          title: 'A message trace: what to record',
          lines: [
            'Who sent it and who needed to act',
            'The channel it used',
            'Every person it passed through',
            'How long until the right person had it',
            'Whether anything was lost or wrong',
          ],
        },
      },
      { say: 'A sample is a small, fair slice. Twenty messages from one ordinary week beat two dramatic stories. Pick a normal week, not the worst one.' },
      { say: 'Our case is a dental clinic with nine staff. Elise, the data reporter, helped me log twenty messages from one week. Let us go read the wall.' },
      {
        lab: {
          title: 'Read a week of message traces',
          at: 2,
          intro: 'Come to the data wall. Elise pinned up the clinic’s log: twenty messages, who handled each, and how long each took.',
          steps: [
            {
              do: 'Read the summary row',
              see: 'Twenty messages were traced. Fourteen passed through Dana, the office manager. Three went straight between hygienists. Three went by the group chat.',
            },
            {
              do: 'Read the delay column',
              see: 'Messages that passed through Dana took 2 days on average to reach the person who had to act. The direct ones took about an hour.',
            },
            {
              do: 'Decide what the pattern means',
              ask: 'What is the best reading of these numbers?',
              replies: [
                'Dana is a poor worker who should be replaced',
                'Most messages route through one person, so she is a bottleneck',
                'Hygienists should stop talking to each other',
              ],
              right: 1,
              why: 'The numbers describe the path, not the person. Seventy percent of messages wait in one place. Any single person in that spot would slow things down.',
            },
            {
              do: 'Pick a fix to try',
              ask: 'Which fix goes after the cause?',
              replies: [
                'A rule that messages needing action go straight to the person who acts, with Dana copied',
                'A reminder poster that says "Communicate!"',
                'A longer weekly meeting about communication',
              ],
              right: 0,
              why: 'The cause is the route. Sending action messages straight to the person who acts removes the wait, and copying Dana keeps her informed.',
            },
          ],
          record: 'In your own words: why is it unfair to blame Dana, and why does the log help you say so?',
          after: 'Good. The log lets you describe a problem as a path and keep people out of the blame.',
        },
      },
      {
        say: 'Notice what you just did. You did not guess. You counted, you compared a delay, and you chose a fix that matches the cause.',
        board: {
          title: 'From numbers to a finding',
          lines: [
            'Count: 14 of 20 messages went through one person',
            'Compare: 2 days against 1 hour',
            'Cause: the route, not the person',
            'Fix: send action messages straight to the doer',
          ],
        },
      },
      {
        say: 'Here are mistakes I see in first audits. People trace only the loud cases, count too few messages, or name a person instead of a path.',
        board: {
          title: 'Mistakes in a first audit',
          lines: [
            'Tracing only the loud, dramatic cases',
            'A sample too small to trust (three messages)',
            'Naming a person instead of a path',
            'A fix with no number to measure again',
          ],
        },
      },
      { say: 'Be careful with other people’s messages. Trace the path and the delay, not the private words. Ask permission, and never copy what is personal.' },
      { say: 'Also write down your method: which week, how many messages, how you chose them. Someone else should be able to repeat it and get your count.' },
      {
        check: {
          ask: 'Which sample gives the fairest picture of how a team really communicates?',
          replies: [
            'The three messages everyone complains about',
            'Twenty messages from one ordinary week',
            'Only messages sent on the busiest day of the year',
            'Only messages from the manager',
          ],
          right: 1,
          why: 'A fair sample is ordinary and big enough to show a pattern. Loud cases and the busiest day show the extremes, and one sender shows only one view.',
        },
      },
      { say: 'Another mistake is reporting a fix with no way to check it. Always say what number you will measure again, and when.' },
      {
        solve: {
          title: 'The share through one person',
          prompt: 'Of 20 traced messages, 14 passed through Dana. What percent of the sample passed through her?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Divide the part by the whole: 14 ÷ 20.',
            '14 ÷ 20 = 0.7. Turn that into a percent.',
          ],
          solution: '14 ÷ 20 = 0.70, which is 70 percent. Seven out of ten messages pass through one desk. When you report it, give both forms: "14 of 20, or 70 percent."',
          after: 'Seventy percent through one desk is a number a director can act on.',
        },
      },
      {
        check: {
          ask: 'An audit report says only, "Communication is poor and morale is low." What is the main weakness?',
          replies: [
            'It is too short',
            'It gives no measured evidence and no fix to test',
            'It mentions morale',
            'It does not name a person',
          ],
          right: 1,
          why: 'A finding must be specific enough to check. Without a count, a cause and a fix, nobody can act, and nobody can tell later whether it worked.',
        },
      },
      {
        say: 'Now you write the finding for the clinic owner. Owners are busy. Give the number first, then the cause, then one fix and a date to check it.',
      },
      {
        code: {
          title: 'Write the finding',
          kind: 'write',
          prompt: 'Write a note of 4 to 6 sentences to the clinic owner. Report that 14 of 20 traced messages passed through the office manager and took 2 days, against 1 hour for direct ones. Say the cause is the route, not the person. Suggest one fix and a date to recheck.',
          starter: 'Communication at the clinic is poor, and Dana is the problem.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the count (14 of 20, or 70 percent)', uses: '\\b(14 of 20|14 out of 20|70 percent|70%)', flags: 'i' },
            { name: 'Gives the two delays (2 days, an hour)', uses: '2 days[\\s\\S]*hour|hour[\\s\\S]*2 days', flags: 'i' },
            { name: 'Names the cause as the route or path', uses: '\\b(route|path|process|routing)\\b', flags: 'i' },
            { name: 'Suggests a fix and a date to recheck', uses: '\\b(recheck|measure|trace|review|check)\\b[\\s\\S]*\\b(in|by|after|on)\\b', flags: 'i' },
            { name: 'Does not blame a person', lacks: 'the problem is dana|dana is the problem|her fault|lazy|incompetent', flags: 'i' },
          ],
          hints: [
            'Open with the finding and its numbers: "In a week of traced messages, 14 of 20 passed through one person and took 2 days."',
            'Then say the cause is the route, name one fix, and give a date to trace another twenty messages.',
          ],
          solution: 'In a week of traced messages, 14 of 20 passed through the office manager and took 2 days to reach the person who had to act. Messages sent directly took about an hour. The cause is the route, not the person, because any desk that handles 70 percent of messages will build a queue. I suggest that messages needing action go straight to the person who acts, with the manager copied. We can trace another twenty messages in four weeks to check whether the delay has fallen.',
          review: 'Does the note lead with the counted finding and both delays, say the cause is the route and not a person, suggest one fix and name a date to measure again?',
          after: 'That note can be read in thirty seconds and acted on the same day.',
        },
      },
      {
        note: {
          prompt: 'Think of a group you know where one person handles most of the messages. What might it cost, and who would find out first?',
          example: 'Our club treasurer answers every question. Members wait days, and new members feel ignored before they ask the right person.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: trace a fair sample, count the routes, blame the path and not the person, and name how you will measure again.' },
    ],
    recap: [
      'An audit replaces "communication is bad" with a traced sample: who sent, who acted, the path, the delay and what was lost.',
      'Counting shows bottlenecks. Fourteen of twenty messages through one desk is 70 percent, and a delay of days against an hour.',
      'Describe a problem as a route, not a person, and choose a fix that matches the cause.',
      'Write the finding with the number first, one fix and a date to measure again.',
    ],
    words: [
      { term: 'communication audit', means: 'a study of how information really moves in a group, based on a sample of real messages' },
      { term: 'message trace', means: 'a record of one message: sender, path, channel, delay and what was lost' },
      { term: 'bottleneck', means: 'a point where many messages must pass, slowing them all' },
      { term: 'sample', means: 'a small, fair slice of the whole, used to judge the whole' },
      { term: 'root cause', means: 'the underlying reason for a problem, as against its symptoms' },
    ],
    homework: {
      deed: 'Trace 10 real messages you received and find one bottleneck',
      how: '1. Open your own inbox, texts or group chats and pick 10 messages you received in the last two weeks that asked you to do something. Use only your own messages. 2. In a table write for each: who sent it, the channel, how many people it passed through, how long until you saw it, and whether anything was wrong or missing. 3. Count the channels and the delays. 4. Write three sentences: your finding with a number, the cause, and one fix. Keep the table to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm301-6',
    title: 'Change messages that survive hard questions',
    minutes: 14,
    goals: [
      'Answer a hard question honestly when you do not have the whole answer',
      'Write a reply that answers first and keeps no false promises',
      'Plan how many sessions and reminders a change needs',
    ],
    steps: [
      {
        say: 'In lesson two you wrote a change announcement. Announcements are the easy half. Today we practice the harder half: the questions that come after.',
        board: {
          title: 'COMM 301 · Lesson 6: Hard questions',
          lines: [
            'The questions behind the question',
            'Answer first, then explain',
            'What to say when you do not know',
            'Never promise what you cannot control',
          ],
        },
      },
      { say: 'Our case. A warehouse is moving from paper pick sheets to handheld scanners on October 7. Forty-six workers. Training is two hours a person.' },
      { say: 'Every worker will ask questions. Some are practical, like where to charge the scanner. Some are really about fear: will this cost me my job?' },
      {
        say: 'When you hear a hard question, find the worry under it. A person asking whether scanners track speed is really asking whether they will be punished.',
        board: {
          title: 'The question behind the question',
          lines: [
            '"Do the scanners track my speed?" means "Will I be punished?"',
            '"Is this the first step to cutting jobs?" means "Am I safe?"',
            '"Why wasn\'t I asked?" means "Do I matter?"',
          ],
        },
      },
      {
        say: 'Then answer in this order: the plain answer first, then the reason, then what happens next. Do not make people wait through a speech for the word yes.',
        board: {
          title: 'The order of a good answer',
          lines: [
            '1. The plain answer: yes, no or "I don\'t know yet"',
            '2. The reason, in a sentence or two',
            '3. What happens next, and by when',
          ],
        },
      },
      { say: 'A worried question is not an attack. People who ask are trusting you enough to say it out loud. The ones who stay silent are the ones to worry about.' },
      {
        say: 'Let us practice out loud. Kofi will record your answers in the booth, and you will hear how each one lands.',
      },
      {
        lab: {
          title: 'Answer three hard questions',
          at: 1,
          intro: 'Step into the booth. A worker will ask three hard questions about the scanners. Kofi records you, then plays it back.',
          steps: [
            {
              do: 'Answer: "Will you track how fast I work?"',
              see: 'You say: "Don’t worry about it, it’s just a new tool." Kofi plays it back. It sounds like a brush-off. The worker would walk away more worried.',
            },
            {
              do: 'Try a direct answer',
              see: 'You say: "Yes. The scanner records scan times. The reports are used for training in the first 60 days, not for discipline." On playback it is calm and clear.',
            },
            {
              do: 'Answer: "Are jobs going away?"',
              ask: 'Nothing in the plan cuts jobs, but you cannot speak for next year’s budget. Which answer is honest?',
              replies: [
                '"No one will ever lose a job here. I promise."',
                '"This plan cuts no jobs. I can’t speak for future budgets. I’ll tell you what I hear."',
                '"I can’t discuss that."',
              ],
              right: 1,
              why: 'It says what you know, what you do not, and what you will do. A promise you cannot keep is the fastest way to lose trust later.',
            },
            {
              do: 'Answer: "Why wasn’t I asked first?"',
              ask: 'Which opening shows respect?',
              replies: [
                '"Management decided, so that is that."',
                '"Fair question. It was decided first, but training is still open to your input."',
                '"We did ask. You must not have been listening."',
              ],
              right: 1,
              why: 'It admits the truth and points to where the person can still have a say. Blaming the listener ends the conversation.',
            },
          ],
          record: 'In your own words: what makes "Don’t worry about it" a worse answer than "Yes, and here is how it is used"?',
          after: 'Direct, honest and specific. Practice saying it before you have to.',
        },
      },
      {
        say: 'Three habits keep you out of trouble. Answer yes or no first. Say what you do not know. And never promise past what you control.',
        board: {
          title: 'Three habits for hard questions',
          lines: [
            'Answer first: yes, no or "I don\'t know yet"',
            'Then the reason, in one or two sentences',
            'Say what you will do and by when',
            'Never promise what is not yours to promise',
          ],
        },
      },
      {
        check: {
          ask: 'A worker asks, "Will the new system change my hours?" You do not know yet. What is the best reply?',
          replies: [
            '"No, your hours will stay the same."',
            '"That is not for me to say."',
            '"I don’t know yet. The schedule team decides, and I will tell you by Friday what I learn."',
            '"Try not to think about it."',
          ],
          right: 2,
          why: 'It admits the gap, names who decides and gives a date. The first reply could turn into a broken promise and the others leave the person with nothing.',
        },
      },
      { say: 'Now the planning side. A change reaches people over time. You need enough training sessions for everyone, and more than one reminder.' },
      { say: 'Count the people first. Shift workers, people on leave and new hires are the ones a plan forgets. Add a make-up session for them.' },
      { say: 'Then repeat the message three ways: live at a meeting, in writing, and a short reminder near the date. People need to hear a change more than once.' },
      {
        check: {
          ask: 'Two weeks before launch, you announce a change once, in one email. What is the biggest risk?',
          replies: [
            'The email is too short',
            'Many people will miss it, so some will hear first on launch day',
            'Managers will be too well informed',
            'People will have too much time to prepare',
          ],
          right: 1,
          why: 'One message through one channel reaches only part of a group. Repeating it live, in writing and again near the date is what gets everyone.',
        },
      },
      {
        solve: {
          title: 'How many training sessions?',
          prompt: 'There are 46 workers. A training room seats 12 at a time. How many sessions are needed so that every worker attends one?',
          answer: 4,
          unit: 'sessions',
          hints: [
            'Divide 46 by 12. You will get a decimal.',
            '46 ÷ 12 is about 3.8. A part of a session still needs a whole session.',
          ],
          solution: '46 ÷ 12 = 3.83. Three sessions seat 36 people, which leaves 10 out. You need a fourth session, so the answer is 4. Always round a headcount up.',
          after: 'Four sessions, and a make-up day for people on leave.',
        },
      },
      {
        code: {
          title: 'Answer a worried worker',
          kind: 'write',
          prompt: 'A worker emails: "Will the scanners be used to track how fast I work?" The facts: scanners record scan times; supervisors review pick-rate reports weekly for training; no discipline comes from the reports in the first 60 days. Reply in 3 to 6 sentences. Answer first, give the facts, say what is not decided, and say where to ask more.',
          starter: 'Thank you for your question. Please do not worry about the scanners.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Answers directly (yes, they do, the scanners record)', uses: '\\b(yes|they do|the scanners record|scanners do record)\\b', flags: 'i' },
            { name: 'Gives the 60 days', uses: '60[ -]?days?', flags: 'i' },
            { name: 'Says what is training, not discipline', uses: '\\btraining\\b', flags: 'i' },
            { name: 'Says where to ask more (ask, see, talk to, contact)', uses: '\\b(ask|see me|talk to|contact|questions)\\b', flags: 'i' },
            { name: 'No brush-offs or promises', lacks: "don'?t worry|do not worry|nothing to worry|trust me|i promise|never", flags: 'i' },
          ],
          hints: [
            'Begin with the plain answer: "Yes, the scanners record scan times."',
            'Next give the use (weekly reports for training), the 60 days with no discipline, and where to bring questions.',
          ],
          solution: 'Yes, the scanners record scan times. Supervisors review pick-rate reports once a week, and they use them for training. For the first 60 days, nothing in those reports is used for discipline. What happens after that has not been decided, and I will tell you as soon as it is. If you want to go through your own numbers, come and talk to me any day this week.',
          review: 'Does the reply answer yes or no first, give the real facts including the 60 days, say honestly what is not decided, tell the worker where to ask, and avoid brush-offs and promises?',
          after: 'The reader can repeat your answer to a coworker without distorting it. That is the test.',
        },
      },
      {
        note: {
          prompt: 'Recall a time someone dodged a hard question you asked. What did they say, and what would a straight answer have sounded like?',
          example: 'My manager said "we will see." A straight answer would have been "I don’t know yet, but I will tell you Friday."',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: the plain answer first, the honest gap second, and a date for what you will do about it.' },
    ],
    recap: [
      'A hard question has a worry under it. Hear the worry, then answer the question.',
      'Answer yes, no or "I don’t know yet" first. Then the reason, then what happens next and by when.',
      'Do not promise what you do not control, and do not brush people off with "don’t worry."',
      'Plan the logistics too: round headcounts up, and repeat the message more than once.',
    ],
    words: [
      { term: 'brush-off', means: 'a reply that dismisses a worry without answering it' },
      { term: 'honest gap', means: 'a plain statement of what you do not yet know, with a date for when you will' },
      { term: 'rollout', means: 'the stages by which a change reaches everyone it affects' },
      { term: 'make-up session', means: 'an extra session for people who missed the first one' },
    ],
    homework: {
      deed: 'Write honest answers to the 3 hardest questions about a real change',
      how: '1. Pick a real change you know about at school, work, a club or home. 2. Write the three hardest questions people would ask about it. 3. For each, write an answer of one to three sentences: the plain answer first, the reason, and what you will do and by when. Mark any answer where you do not know and say so. 4. Read them aloud once and fix any that sound like a brush-off. Keep the page.',
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm301-7',
    title: 'Complaint patterns and replies that fix things',
    minutes: 14,
    goals: [
      'Find the few causes behind most complaints',
      'Turn a complaint count into a fix for the source',
      'Reply to a customer with an apology, an action, a date and an honest limit',
    ],
    steps: [
      {
        say: 'Lesson three taught you to read a complaint log and answer one customer. Now we do both on harder material, and we check our own work.',
        board: {
          title: 'COMM 301 · Lesson 7: Complaint patterns',
          lines: [
            'Counting to find the vital few',
            'Fixing the source, not each case',
            'The reply with an honest limit',
            'Checking your reply before you send it',
          ],
        },
      },
      { say: 'Here is a rule that surprises people. A few causes usually make up most of the complaints. Find them first, and your work cuts down fast.' },
      {
        say: 'The case: an online shop got 200 complaints last month. Elise sorted them into categories and pinned the counts to the wall.',
        board: {
          title: 'Complaints in one month: 200',
          lines: [
            'Late delivery: 78',
            'Wrong item: 46',
            'Damaged in transit: 30',
            'Billing error: 26',
            'Rude staff: 12   ·   Other: 8',
          ],
        },
      },
      { say: 'Check the total yourself. 78 plus 46 is 124, plus 30 is 154, plus 26 is 180, plus 12 is 192, plus 8 is 200. Always add before you trust a table.' },
      {
        lab: {
          title: 'Read the wall for the cause',
          at: 2,
          intro: 'Come to the data wall. Elise added a second layer to the late-delivery count: which carrier handled each parcel.',
          steps: [
            {
              do: 'Read the late-delivery breakdown',
              see: 'Of the 78 late deliveries, 61 were handled by one carrier on one regional route. The other 17 were spread across four carriers.',
            },
            {
              do: 'Work out the share',
              ask: 'About what share of late deliveries came from that one route?',
              replies: ['About 22 percent', 'About 61 percent', 'About 78 percent'],
              right: 2,
              why: '61 ÷ 78 is about 0.78, so roughly 78 percent. It is easy to pick 61 because that is the number on the card; the share needs a division.',
            },
            {
              do: 'Choose the response',
              ask: 'What is the best next step?',
              replies: [
                'Apologize to every customer and change nothing',
                'Raise it with the carrier; give those customers a firm date or a cancel option',
                'Stop recording delivery complaints',
              ],
              right: 1,
              why: 'Fix the source and help the people affected. An apology with no change repeats next month.',
            },
          ],
          record: 'In your own words: why is it better to ask which carrier than to just count late deliveries?',
          after: 'A second layer of detail turned a vague problem into one route to fix.',
        },
      },
      {
        say: 'This idea has a name, the Pareto principle: a small number of causes produce most of the effects. It is a guide, not a law, so always count.',
        board: {
          title: 'The vital few',
          lines: [
            'Sort categories from largest to smallest',
            'Add them up from the top, as a running share',
            'Stop when you pass about 80 percent',
            'Work on those categories first',
          ],
        },
      },
      {
        solve: {
          title: 'How many categories reach 80 percent?',
          prompt: 'Using the counts on the board (78, 46, 30, 26, 12, 8 out of 200), how many categories, from the largest, does it take to account for at least 80 percent of all complaints?',
          answer: 4,
          unit: 'categories',
          hints: [
            '80 percent of 200 is 160. Add from the top until you pass 160.',
            '78 + 46 = 124. Add the third, then check whether it reaches 160.',
          ],
          solution: '80 percent of 200 is 160. 78 + 46 = 124, which is 62 percent. Adding 30 gives 154, which is under 160. Adding 26 gives 180, which is over. So four categories, 180 of 200, or 90 percent.',
          after: 'Four of six categories cover ninety percent. Late delivery and wrong item alone are 62 percent.',
        },
      },
      {
        say: 'Counting tells you where to work. Now the reply. Here is the shape of a good one: acknowledge, apologize if you were at fault, act, give a date.',
        board: {
          title: 'The shape of a good reply',
          lines: [
            'Acknowledge what happened, in the customer’s terms',
            'Apologize plainly if you were at fault',
            'Act: say exactly what you are doing',
            'Date: when it will happen, and an honest limit',
          ],
        },
      },
      { say: 'Add one more part when it matters: an honest limit. If you cannot refund a loss, say so kindly and early. A false hope is a second complaint.' },
      { say: 'Keep the apology short and true. Say what went wrong in your own words, once. A long apology makes it about you, and the customer wants the fix.' },
      { say: 'Name one person who owns the follow-up. A complaint with no owner is a complaint answered once and forgotten.' },
      { say: 'Read a draft as the customer would. Did you say what you will do? When? Did you promise only what you control? Fix any no before you send.' },
      { say: 'Last, keep the log. Add this complaint to your count, so that next month you can see whether the fix at the source worked.' },
      {
        check: {
          ask: 'A log shows 10 complaints last month about a confusing form and 4 this month, after a rewrite. What is the fair conclusion?',
          replies: [
            'The rewrite worked perfectly',
            'The rewrite probably helped; check whether the number of forms sent stayed similar',
            'The log is wrong because complaints should not fall',
            'Complaints about forms no longer matter',
          ],
          right: 1,
          why: 'A drop is good evidence, but a fair reading compares like with like. If far fewer forms went out, the drop could be partly volume.',
        },
      },
      {
        check: {
          ask: 'A customer’s package arrived crushed. Which reply opening is strongest?',
          replies: [
            'We apologize for any inconvenience this may have caused.',
            'I am sorry your order arrived damaged. I am sending a replacement today.',
            'Damage in transit is covered by the carrier’s policy.',
            'Please review our returns page for instructions.',
          ],
          right: 1,
          why: 'It names the problem, takes responsibility and states an action in the first two lines. The others are non-apologies or send the customer away.',
        },
      },
      {
        code: {
          title: 'Reply with an honest limit',
          kind: 'write',
          prompt: 'A customer’s crushed gift arrived two days before her event. Facts: a replacement ships Tuesday and arrives Thursday; the shop will refund her $9.95 shipping; it cannot refund event costs. Reply in 4 to 7 sentences. Apologize, say what you are doing and when, and say kindly what you cannot do.',
          starter: 'We apologize for any inconvenience. Per our policy, damaged items must be reported within 14 days.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Apologizes plainly (I am sorry, I’m sorry, sorry)', uses: '\\b(i am sorry|i’m sorry|i\'m sorry|we are sorry|we’re sorry)\\b', flags: 'i' },
            { name: 'Names the replacement and the days (Tuesday, Thursday)', uses: 'tuesday[\\s\\S]*thursday|thursday[\\s\\S]*tuesday', flags: 'i' },
            { name: 'Offers the shipping refund', uses: '\\brefund', flags: 'i' },
            { name: 'Says plainly what it cannot do', uses: '\\b(can’t|can\'t|cannot|unable|not able)\\b', flags: 'i' },
            { name: 'No non-apology or policy talk', lacks: 'inconvenience|per our policy|sorry if|as per', flags: 'i' },
          ],
          hints: [
            'Open with the apology and the damage: "I am sorry your gift arrived crushed."',
            'Give the replacement and its days, the shipping refund, then one honest sentence about the event costs you cannot cover.',
          ],
          solution: 'I am sorry your gift arrived crushed, especially so close to your event. I am shipping a replacement on Tuesday, and it should reach you on Thursday. I am also refunding your $9.95 shipping charge today. I cannot refund the costs of the event itself, and I want you to hear that from me now. If Thursday will not work, please write back and I will see what else we can do.',
          review: 'Does the reply apologize plainly without hedging, state the replacement with its days, offer the refund, and say clearly and kindly what the shop cannot do?',
          after: 'The reply keeps its promises small and exact. That is what makes it believable.',
        },
      },
      {
        note: {
          prompt: 'Think of a complaint you made or wanted to make. What reply would have fixed it? Which part, apology, action or date, mattered most?',
          example: 'A late pizza. I wanted a time and a credit. I did not care about the apology as much as the new time.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you send any reply, read it as the customer. Is the action clear? Is the date there? Did you promise only what you control?' },
    ],
    recap: [
      'A few categories cause most complaints. Sort, add a running total, and work on those first, but always count to check.',
      'Break the biggest category down one more layer. One carrier on one route explained most late deliveries.',
      'A good reply acknowledges, apologizes when at fault, acts, gives a date and states any honest limit.',
      'Check the total, then check the reply as the customer would read it.',
    ],
    words: [
      { term: 'Pareto principle', means: 'the idea that a small number of causes often produce most of the effects' },
      { term: 'running total', means: 'a sum built up category by category, from the largest down' },
      { term: 'breakdown', means: 'a count split by a second factor, such as carrier or route, to find a cause' },
      { term: 'honest limit', means: 'a plain statement of what you cannot do, given early and kindly' },
    ],
    homework: {
      deed: 'Count 15 real complaints or gripes and find the vital few',
      how: '1. Use 15 real complaints from any real source you can read: reviews of a local business, a class or club feedback list, or your own gripes from the last month. 2. Give each one a category. 3. Count the categories and list them from largest to smallest with a running total. 4. Write the top two with their share of the 15, and one fix aimed at the source of the top one. Keep the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm301-8',
    title: 'Crisis statements under pressure',
    minutes: 14,
    goals: [
      'Say only what is confirmed, and say what you are doing next',
      'Answer reporters’ questions you cannot yet answer',
      'Write a holding statement with a time for the next update',
    ],
    steps: [
      {
        say: 'In lesson four you learned the first hour. Today you practice it under pressure, with a phone ringing and not enough facts.',
        board: {
          title: 'COMM 301 · Lesson 8: Statements under pressure',
          lines: [
            'Confirmed, unconfirmed, unknown',
            'Answering a reporter honestly',
            'Next-update times you can keep',
            'A holding statement, written fast',
          ],
        },
      },
      { say: 'Our case. At 4:10 on a Tuesday, a ceiling panel falls in a community center gym. Two children have bumps. The building is closed. Cause unknown.' },
      {
        say: 'First, sort what you hold into three piles. Do this on paper in the first ten minutes. It keeps you from saying something you will have to take back.',
        board: {
          title: 'Three piles',
          lines: [
            'Confirmed: a panel fell at 4:10; two children checked',
            'Unconfirmed: a leak caused it (a visitor said so)',
            'Unknown: the cause; whether other panels are loose',
            'Say the first pile. Never state the second as fact.',
          ],
        },
      },
      {
        say: 'The second pile is the dangerous one. A guess in your mouth becomes a fact in a headline. "We are looking into the cause" is honest and enough.',
        board: {
          title: 'Words that keep you safe',
          lines: [
            '"We have confirmed that…"',
            '"We do not yet know…"',
            '"We are doing…"',
            '"We will update at…"',
          ],
        },
      },
      { say: 'Write the statement before you are asked for it. A calm draft written at 4:30 beats a panicked one written at 6.' },
      { say: 'Say it the same way to everyone: reporters, parents, staff. If different groups hear different stories, one of the stories is wrong, and they compare.' },
      { say: 'Tell the people closest to it first. Parents should hear about their children from you, not from a news alert. Call them before you post.' },
      {
        say: 'Time to practice. The phone rings in the booth. Kofi is the reporter this time.',
      },
      {
        lab: {
          title: 'The reporter’s call',
          at: 1,
          intro: 'Pick up the phone in the booth. Kofi plays a reporter with three questions. We play it back after each.',
          steps: [
            {
              do: 'Answer: "Was anyone seriously hurt?"',
              ask: 'The nurse says two children have bruises and no one needs the hospital. Which answer is best?',
              replies: [
                '"No one was hurt."',
                '"A nurse checked two children for bruises. No one has needed hospital care."',
                '"I can’t comment on injuries."',
              ],
              right: 1,
              why: 'It states exactly what is confirmed and no more. "No one was hurt" is false, and "no comment" sounds like hiding something.',
            },
            {
              do: 'Answer: "What caused it? Was it a leak?"',
              ask: 'You do not know the cause. What do you say?',
              replies: [
                '"Yes, it looks like a leaking roof."',
                '"It is too early to say. An inspector comes tonight, and we will share the findings."',
                '"We will not discuss causes."',
              ],
              right: 1,
              why: 'You do not repeat a guess. You say what you will do and when the answer should arrive.',
            },
            {
              do: 'Answer: "When can I tell readers more?"',
              see: 'You say: "We will update at 7 tonight, and again tomorrow morning." Kofi plays it back: it sounds calm and specific. Now keep both times.',
            },
          ],
          record: 'In your own words: what is the difference between "I don’t know yet" and "no comment," and why does it matter to the reader?',
          after: 'Specific, calm, and a time you can keep. That is a crisis voice.',
        },
      },
      {
        say: 'You just promised an update at 7. Treat that time like a contract. A missed update does more harm than a short one. No news? Say so at 7.',
      },
      {
        say: 'Do not promise a time you cannot meet. Better to say "by 9" and send at 8:40 than the reverse. Early beats late.',
        board: {
          title: 'A promise you can keep',
          lines: [
            'Pick the next update time before you hang up',
            'Add a margin: say 9, aim for 8:40',
            'Send it even with no news, and say so',
            'Name the next time again',
          ],
        },
      },
      { say: 'One more safety rule. Check with your leaders, and with the lawyer when the law may apply, before you speak. Never lie to protect yourself.' },
      {
        check: {
          ask: 'A parent calls and says, "Is it true the building has been unsafe for years?" You do not know. What is your reply?',
          replies: [
            '"That is not true."',
            '"I don’t have that. The inspector will review the building. I will share what is found."',
            '"I can’t talk about it."',
            '"Lots of buildings have problems."',
          ],
          right: 1,
          why: 'You cannot deny what you do not know. State what you do not know and when the answer is expected, and keep your word.',
        },
      },
      {
        check: {
          ask: 'It is 6:45. You promised a 7 PM update but still have no new facts. What should you do?',
          replies: [
            'Wait until you have news and skip 7',
            'Send one at 7: what you have done, no new findings yet, and the next update time',
            'Send a statement that the problem is solved',
            'Turn off the phone until morning',
          ],
          right: 1,
          why: 'Keeping the promised time builds trust even without news. A short, honest update that names the next time is far better than silence.',
        },
      },
      {
        solve: {
          title: 'Families still to reach',
          prompt: 'The center has 212 families. By 6 PM, 148 have been reached by phone. What percent of families are still to be reached? Round to the nearest whole percent.',
          answer: 30,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'First find how many are left: 212 − 148.',
            '64 are left. Divide 64 by 212, then turn it into a percent.',
          ],
          solution: '212 − 148 = 64 families left. 64 ÷ 212 = 0.302, which is about 30 percent. Giving the number helps you plan: three in ten families still need a call.',
          after: 'Thirty percent is a real list of names. Plan who calls whom.',
        },
      },
      {
        code: {
          title: 'Write the holding statement',
          kind: 'write',
          prompt: 'Write the first public statement, 3 to 6 sentences. Facts: a ceiling panel fell at 4:10 PM in the gym; two children were checked by a nurse for bruises; parents were called; the building is closed until an inspector clears it; the cause is not known. Say what is known, what is not, what you are doing, and when the next update comes.',
          starter: 'There is nothing to worry about. A small problem occurred in the gym and no one was hurt.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'States what happened and the time (4:10)', uses: '4:10', flags: 'i' },
            { name: 'Says what is not yet known', uses: '\\b(not (yet )?known|do not (yet )?know|don’t (yet )?know|don\'t (yet )?know|too early|investigat)', flags: 'i' },
            { name: 'Says what the center is doing (closed, inspector)', uses: '\\b(closed|inspector|inspection|checked)\\b', flags: 'i' },
            { name: 'Gives a time for the next update', uses: '\\b(update|updates)\\b[\\s\\S]*(\\d|tonight|tomorrow|morning)', flags: 'i' },
            { name: 'No false comfort or guesses', lacks: 'nothing to worry|no one was hurt|everyone is fine|no comment|probably|leak', flags: 'i' },
          ],
          hints: [
            'Say what happened and when first: a panel fell at 4:10 PM, and the two children were checked.',
            'Then what is unknown, what you are doing, and a clear time for your next update.',
          ],
          solution: 'At 4:10 this afternoon, a ceiling panel fell in the community center gym. Two children were checked by a nurse for bruises, and their parents have been called. The building is closed until an inspector has cleared it. We do not yet know what caused the panel to fall. We will share an update by 7 tonight and again tomorrow morning.',
          review: 'Does the statement give only confirmed facts with the time, say honestly that the cause is unknown, say what is being done, name a next-update time, and avoid false comfort and guesses?',
          after: 'That statement is something you could hand to a reporter and defend line by line.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a guess about the cause do more damage than saying "I don’t know yet"?',
          look: ['fact', 'guess', 'headline', 'trust', 'correct'],
          model: 'A guess becomes a fact the moment someone repeats it, and it can be wrong. Retracting it costs trust. "I don’t know yet, and here is when I will" is true, so it never has to be taken back.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you hit send: is every claim confirmed, does it say what you are doing, and is the next time one you can keep? Then send it.' },
    ],
    recap: [
      'Sort what you hold into confirmed, unconfirmed and unknown. Say only the confirmed pile.',
      'Answer a question you cannot yet answer with what you are doing and when the answer should come, not a guess or "no comment."',
      'A promised update time is a contract. Keep it even when you have no news.',
      'A holding statement gives what happened and when, what is unknown, what you are doing, and the next update time.',
    ],
    words: [
      { term: 'confirmed fact', means: 'something you have verified yourself or from a source you trust' },
      { term: 'speculation', means: 'a guess about a cause or outcome that is not yet confirmed' },
      { term: 'no comment', means: 'a reply that refuses to answer and often sounds like hiding something' },
      { term: 'update cadence', means: 'the schedule on which you promise new information during a crisis' },
      { term: 'holding statement', means: 'a short first statement that says what is known and when more will come' },
    ],
    homework: {
      deed: 'Write a 4-sentence holding statement for a pretend crisis at a real place',
      how: '1. Pick a real place you know (your school, a club, a workplace, a shop). 2. Invent a plausible small incident and write down what you would know in the first hour. Sort it into confirmed, unconfirmed and unknown. 3. Write a holding statement of three to five sentences from the confirmed pile only: what happened and when, what is unknown, what is being done, and a next-update time. 4. Read it aloud and cross out any guess. Keep it on paper or in a private file. Do not post it, send it or show it as news, because it is invented. This is practice only.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm301-9',
    title: 'The manager’s briefing kit',
    minutes: 14,
    goals: [
      'Build a kit that lets managers explain a change in their own words',
      'Plan who hears what, and in what order',
      'Reach staff who do not read email',
    ],
    steps: [
      {
        say: 'Unit three is about the job itself: how people paid to do this work do it today. We start with the most common task, rolling out a change.',
        board: {
          title: 'COMM 301 · Lesson 9: The briefing kit',
          lines: [
            'The request, as it really arrives',
            'Managers first, then everyone',
            'The kit: talking points, FAQ, dates',
            'Reaching people who do not read email',
          ],
        },
      },
      { say: 'Here is the request, as it would land on your desk. The HR director writes: "We launch a new time-off system on the first. Can you announce it?"' },
      { say: 'You work in internal communications at a 120-person logistics company. Most of your colleagues are on the warehouse floor and the delivery trucks.' },
      { say: 'The tools of the trade are plain. An email, a chat channel such as Slack or Teams, the intranet page, a short meeting, and a printed sheet.' },
      {
        say: 'The most useful thing you can make is not the announcement. It is the kit that managers carry into their own team huddles.',
        board: {
          title: 'The manager’s briefing kit',
          lines: [
            'One page of talking points, in plain words',
            'A short FAQ with the hard questions answered',
            'The dates: when, until when, and who decides',
            'A way for managers to send unanswered questions up',
          ],
        },
      },
      { say: 'Why managers? People trust their own supervisor first. A manager who says "I don’t know" has a bad day. One who says nothing has a worse one.' },
      {
        say: 'Order matters. Managers hear first, with time to read and ask. Then staff hear, live and from their manager. Then the written version lands.',
        board: {
          title: 'Who hears what, and when',
          lines: [
            'Day 1: the sponsor and the managers, with the kit',
            'Day 3: managers tell their own teams, in person',
            'Day 3: the written notice follows the same day',
            'Day 10: a reminder and the "what we heard" update',
          ],
        },
      },
      { say: 'Two standards apply here. Never let staff learn of a change about their own job from a public post first. And always say who to ask.' },
      { say: 'A warning on ethics. Do not tell managers to say things that are not true, such as "this is just a pilot" when it is permanent. People remember.' },
      {
        say: 'Let us look at a real draft timeline. Come to the table. The HR director sent me this plan, and I want to know if it works.',
      },
      {
        lab: {
          title: 'Fix the rollout order',
          at: 0,
          intro: 'Come to the demonstration table. The HR director’s plan is laid out on cards, one for each step.',
          steps: [
            {
              do: 'Read the draft timeline',
              see: 'It says: "Monday 9:00 AM, email to all 120 staff. Monday 10:00 AM, managers are briefed." The managers hear an hour after everyone else has read it.',
            },
            {
              do: 'Spot the problem',
              ask: 'What goes wrong with this order?',
              replies: [
                'Managers face questions with no answers prepared',
                'The email is sent too early in the day',
                'Too many people receive the email',
              ],
              right: 0,
              why: 'Staff will ask their managers within minutes of reading. A manager who has not yet been briefed has nothing to say, and trust drops on day one.',
            },
            {
              do: 'Open the kit folder',
              see: 'It has talking points and a list of dates. There is no FAQ and no way for managers to send up questions they cannot answer.',
            },
            {
              do: 'Choose the missing piece',
              ask: 'Which addition helps the most?',
              replies: [
                'A longer email',
                'A shared place where managers log unanswered questions, and you answer them in 48 hours',
                'A second email to HR',
              ],
              right: 1,
              why: 'Questions you cannot answer today are normal. A visible route for them, with a deadline, turns "I don’t know" into "I’ll find out by Wednesday."',
            },
          ],
          record: 'In your own words: how would you reorder the plan, and what would each manager have in hand on Monday?',
          after: 'Managers first, with a kit and a way to ask upward. That one change prevents most rollout trouble.',
        },
      },
      {
        say: 'Next, who is on the list. Email works for people at desks. In a place like this, plan a second route for everyone else.',
        board: {
          title: 'Reaching people without email',
          lines: [
            'Team huddles at the start of a shift',
            'A printed sheet on the break-room board',
            'A text or a recorded phone message, if staff opt in',
            'Ask each manager: who does not read email?',
          ],
        },
      },
      {
        solve: {
          title: 'The share email misses',
          prompt: 'The company has 120 employees. 14 of them, on the loading dock and trucks, have no company email. What percent of the company would an email alone miss? Round to one decimal.',
          answer: 11.7,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the people missed by the total: 14 ÷ 120.',
            '14 ÷ 120 is about 0.117. Turn it into a percent.',
          ],
          solution: '14 ÷ 120 = 0.1167, which is 11.7 percent. That is about one employee in nine. A plan that says "we emailed everyone" has not reached them.',
          after: 'One in nine is enough to start a rumor. Plan for them from the beginning.',
        },
      },
      {
        check: {
          ask: 'Which item belongs in a manager’s one-page talking points?',
          replies: [
            'What is changing, the date, why, what stays, and who to ask',
            'The full text of the vendor’s contract',
            'A list of managers who disagree',
            'A guess about whether jobs will change',
          ],
          right: 0,
          why: 'Talking points are the same five parts as any change message, short enough to say aloud. Contracts and guesses do not help a manager answer their team.',
        },
      },
      {
        check: {
          ask: 'A manager says, "I was told to read this out, but I do not understand the reason." What does this show about the kit?',
          replies: [
            'The manager is not suited to the job',
            'The kit needs a plain reason that a manager can explain in their own words',
            'The staff are too busy to listen',
            'The change should not happen',
          ],
          right: 1,
          why: 'A manager who cannot explain the reason cannot answer questions. Fix the kit and test it on a manager before you send it to all of them.',
        },
      },
      {
        say: 'Now you write to the HR director. Do not just do the task. Show your plan in a note short enough to approve in one read.',
      },
      {
        code: {
          title: 'Recommend a rollout plan',
          kind: 'write',
          prompt: 'Write a note of 4 to 7 sentences to the HR director. The new time-off system launches on the 1st. Recommend a plan: who hears first, the kit you will give them, how you will reach the 14 employees with no email, and where questions go.',
          starter: 'Thanks for the request. I will send an email to all staff on Monday morning as discussed.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Says managers hear first', uses: 'manager[\\s\\S]*\\b(first|before|ahead)\\b|\\b(first|before|ahead)\\b[\\s\\S]*manager', flags: 'i' },
            { name: 'Names the kit (talking points, FAQ)', uses: '\\b(talking points|faq|kit|one-page)\\b', flags: 'i' },
            { name: 'Reaches staff with no email (huddle, printed, posted, text)', uses: '\\b(huddle|printed|print|posted|break room|text|team lead)\\b', flags: 'i' },
            { name: 'Says where questions go', uses: '\\b(question|questions)\\b', flags: 'i' },
            { name: 'No jargon', lacks: 'synerg|leverage|touch base|circle back|buy-in', flags: 'i' },
          ],
          hints: [
            'Lead with the recommendation: managers hear first, with a kit, a few days before everyone else.',
            'Then say how the 14 staff with no email are reached, and where managers send questions they cannot answer.',
          ],
          solution: 'I recommend that managers hear about the new time-off system first, three days before the rest of the company. Each will get a one-page set of talking points, a short FAQ and the key dates. They will explain the change to their teams in person, and the written notice will go out the same day. For the 14 employees with no company email, I will post a printed sheet in the break room and ask each supervisor to cover it in the shift huddle. Managers can send any question they cannot answer to a shared sheet, and I will reply within 48 hours.',
          review: 'Does the note recommend that managers hear first with a kit of talking points and an FAQ, say how staff with no email are reached, say where questions go, and stay short and plain?',
          after: 'A plan a director can approve in one read is a plan that gets done.',
        },
      },
      {
        note: {
          prompt: 'Think of a change you heard about from a boss, coach or teacher. Did they explain it well? What would have helped them?',
          example: 'Our coach moved practice and only said "new time." A one-line reason and a place to ask would have helped.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: brief managers first, give them a kit, and plan a second route for everyone who does not read email.' },
    ],
    recap: [
      'A briefing kit holds one page of talking points, a short FAQ, the dates, and a route for managers to send questions up.',
      'Managers hear first with time to ask. Then teams hear from their own manager, with the written notice the same day.',
      'Plan a second route for staff without email: huddles, printed sheets and opt-in texts.',
      'Do not tell managers to say what is untrue. Fix the kit until a manager can explain the reason in their own words.',
    ],
    words: [
      { term: 'briefing kit', means: 'the pages a manager is given to explain a change: talking points, an FAQ and key dates' },
      { term: 'talking points', means: 'a short list of what to say, in plain words a manager can use aloud' },
      { term: 'sponsor', means: 'the leader who owns a change and answers for it' },
      { term: 'huddle', means: 'a short team meeting, often at the start of a shift' },
      { term: 'intranet', means: 'a company’s private website for staff' },
    ],
    homework: {
      deed: 'Make a one-page briefing kit for a real change someone near you faces',
      how: '1. Pick a real change at a school, club, job or in your family (a new schedule, a new rule, a new tool). 2. Make a one-page kit: five lines of talking points (what changes, when, why, what stays, who to ask), an FAQ with three questions, and a list of dates. 3. Give it to one person who would have to explain the change and ask them what is unclear. 4. Fix the page. Keep the final page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm301-10',
    title: 'A communication plan in a spreadsheet',
    minutes: 14,
    goals: [
      'Build a plan with audiences, messages, channels, owners and dates',
      'Work back from a launch date to when each message must go',
      'Find the gaps in a plan before the launch does',
    ],
    steps: [
      {
        say: 'Most communication plans live in a spreadsheet, usually Excel or Google Sheets. It is not glamorous. It is how a team knows who does what, by when.',
        board: {
          title: 'COMM 301 · Lesson 10: The plan sheet',
          lines: [
            'One row per audience and message',
            'Owner and date on every row',
            'Working backward from the launch',
            'Finding gaps before launch finds them',
          ],
        },
      },
      { say: 'Our case. A city recreation department moves class registration from paper forms to an online system on January 15. You lead communications.' },
      { say: 'Who is affected? Parents, seniors in daytime classes, part-time instructors, volunteers, and the city council, which funds the program.' },
      {
        say: 'A plan sheet has the same columns almost everywhere. Learn them and you can read any plan you are handed.',
        board: {
          title: 'The plan sheet: its columns',
          lines: [
            'Audience: who, and what they need to know',
            'Message: the one thing they must remember',
            'Channel: how they will really get it',
            'Owner: one named person',
            'Date: when it goes, and a done column',
          ],
        },
      },
      {
        say: 'Before you write anything, ask each audience three questions. What do they need to know? What do they need to do? How do they really hear news?',
        board: {
          title: 'Three questions for every audience',
          lines: [
            'What must they know?',
            'What must they do, and by when?',
            'How do they really get news?',
          ],
        },
      },
      { say: 'The owner column is the one people skip. A row with "the team" as owner is a row nobody does. Put one name on every line.' },
      { say: 'The channel column is the other trap. Ask: how does this group really receive news? Do not ask how you wish they did.' },
      {
        say: 'Dates come from working backward. Pick the launch, then ask how long each group needs, and count back. People need time to adjust, not just to read.',
        board: {
          title: 'Working backward from January 15',
          lines: [
            'Launch day: January 15',
            'Public notice: 4 weeks before',
            'Instructor training: 2 weeks before',
            'Reminder to everyone: 3 days before',
            'Help desk open: launch day and the week after',
          ],
        },
      },
      {
        say: 'Here is a draft plan Elise typed up for us. I want you to read it the way a manager would, hunting for holes. It is on the wall.',
      },
      {
        lab: {
          title: 'Hunt for gaps in the plan sheet',
          at: 2,
          intro: 'Come to the data wall. The recreation department’s plan sheet is pinned up, one row per audience.',
          steps: [
            {
              do: 'Read the audience rows',
              see: 'Parents: email and website. Seniors: website. Part-time instructors: email. Volunteers: no row. City council: briefing on January 20.',
            },
            {
              do: 'Check the seniors’ row',
              ask: 'What is wrong with the row for seniors?',
              replies: [
                'Their only channel, the website, is the thing many of them cannot use',
                'There are too few seniors',
                'Seniors do not need to know',
              ],
              right: 0,
              why: 'The change moves registration online. Telling a group about it only online fails the people who will struggle most. They need a phone line, a printed flyer and help at the desk.',
            },
            {
              do: 'Check the council row',
              ask: 'What is the problem with a council briefing on January 20?',
              replies: [
                'The date is a Friday',
                'It comes five days after launch, so the council hears after the public',
                'Councils do not need briefings',
              ],
              right: 1,
              why: 'The people who fund the program should not learn of the change from a resident’s complaint. Brief them before the public notice goes out.',
            },
            {
              do: 'Count the owners',
              see: 'Three rows have an owner. The council row says "TBD," and the volunteers’ row is missing altogether. Two audiences have nobody responsible.',
            },
          ],
          record: 'In your own words: list the three gaps you found, and write one fix for each.',
          after: 'Three gaps, found in two minutes at a desk instead of on launch day.',
        },
      },
      {
        say: 'Now the date arithmetic. It is simple, but people slip on it, especially across the year’s end. Count in days, not in weeks, if the weeks are unclear.',
      },
      {
        solve: {
          title: 'The public notice date',
          prompt: 'Launch is January 15. The public notice must go out 4 weeks (28 days) before. On what day of December must it go out? Give the day number.',
          answer: 18,
          accept: ['Dec 18', 'December 18', 'Dec. 18'],
          unit: 'December',
          hints: [
            'Four weeks is 28 days. Count back from January 15.',
            'January 15 back to January 1 is 14 days. You need 14 more days into December.',
          ],
          solution: 'Count back 15 days from January 15 to December 31, then 13 more days: December 31 minus 13 is December 18. Check: December 18 to December 31 is 13 days, plus 15 in January, makes 28.',
          after: 'December 18, in the middle of the holiday rush. Another reason to plan early.',
        },
      },
      {
        check: {
          ask: 'The plan sheet shows "Owner: Communications team" on every row. What is the weakness?',
          replies: [
            'Teams cannot send emails',
            'When everyone owns a row, no one in particular does it',
            'The team is too small',
            'Owners should be managers',
          ],
          right: 1,
          why: 'One named person per row makes it clear who answers if the message does not go out. A team can help, but it needs a name at the top of each line.',
        },
      },
      {
        check: {
          ask: 'Which channel is the best choice for retired residents who have no email?',
          replies: [
            'A link on the website',
            'A printed flyer at the community center and a phone line staffed at the desk',
            'A social media post',
            'A note in the footer of the city newsletter email',
          ],
          right: 1,
          why: 'Match the channel to how the group really receives news. A flyer where they already go, and a person on the phone, reach people the website cannot.',
        },
      },
      {
        say: 'Last, tell your boss what you found. Keep the note to the decisions you need, with dates, so it can be answered in one reply.',
      },
      {
        code: {
          title: 'Ask the director for decisions',
          kind: 'write',
          prompt: 'Write a note of 4 to 7 sentences to the department head. Say the plan has three gaps: seniors have only a website channel, volunteers have no row, and the council briefing falls after launch. Ask for decisions with dates.',
          starter: 'Hi, I have been working on the plan and wanted to touch base about a few things going forward.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the seniors and a channel they can use (flyer, phone)', uses: 'seniors?[\\s\\S]*\\b(flyer|phone|desk|print)|\\b(flyer|phone|desk|print)[\\s\\S]*seniors?', flags: 'i' },
            { name: 'Names the council briefing and a date before launch', uses: 'council[\\s\\S]*\\b(before|by|move|earlier)\\b', flags: 'i' },
            { name: 'Mentions the volunteers', uses: 'volunteer', flags: 'i' },
            { name: 'Asks for a decision by a date', uses: '\\b(decide|decision|approve|need)\\b[\\s\\S]*\\b(by|before)\\b', flags: 'i' },
            { name: 'No jargon', lacks: 'touch base|going forward|synerg|circle back|leverage', flags: 'i' },
          ],
          hints: [
            'Start with the finding: three gaps in the plan, then list each in one sentence.',
            'End with the decisions you need and the date you need them by, so the launch stays on schedule.',
          ],
          solution: 'The plan for the January 15 launch has three gaps. Seniors have only the website, so I propose a printed flyer at the center and a phone line at the front desk. Volunteers have no row, and I would like to add one with a named owner. The council briefing is set for January 20, after launch, so I suggest moving it to before the December 18 public notice. I need your decision on all three by Friday so the notice can go out on time.',
          review: 'Does the note name the three gaps, give a fix for each including a channel for seniors and an earlier council date, ask for decisions by a date, and stay short and plain?',
          after: 'Three gaps, three fixes and one date. That is a note a director answers the same day.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to put one named owner on each row of a plan than to write "the team"?',
          look: ['owner', 'accountable', 'name', 'responsible', 'nobody'],
          model: 'A named owner knows the row is theirs, and everyone else knows whom to ask. If a row belongs to the team, each member can assume someone else will do it, and nobody does.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: put an owner and a date on every row, match each channel to how people really get news, and read your own plan for holes.' },
    ],
    recap: [
      'A plan sheet has audience, message, channel, owner and date on each row. Name one owner per row.',
      'Choose channels by how each group really gets news, not by what is convenient. A change moving online needs offline routes too.',
      'Work back from the launch date to set each message’s date, and brief funders and leaders before the public.',
      'Read your plan for gaps, then ask the decision-maker for what you need, with dates.',
    ],
    words: [
      { term: 'plan sheet', means: 'a spreadsheet listing each audience, message, channel, owner and date' },
      { term: 'owner', means: 'the one named person responsible for getting a task done' },
      { term: 'launch', means: 'the day a change takes effect' },
      { term: 'gap', means: 'an audience, date or owner missing from a plan' },
      { term: 'funder', means: 'a person or body that pays for a program and may be briefed first' },
    ],
    homework: {
      deed: 'Build a plan sheet in a spreadsheet for a real upcoming change',
      how: '1. Open Google Sheets or Excel (a free account works). 2. Pick a real change coming up in a club, class, job or home. 3. Make columns: Audience, Message, Channel, Owner, Date, Done. Fill in at least four rows. 4. Work back from the date the change takes effect and set each message date. 5. Look for gaps: any audience with the wrong channel, any row without an owner. Fix them and save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm301-11',
    title: 'Listening: pulse surveys and "you said, we did"',
    minutes: 14,
    goals: [
      'Write short survey questions and read the results fairly',
      'Protect the people who answer',
      'Close the loop with a message that shows what changed',
    ],
    steps: [
      {
        say: 'Communication goes two ways. Upward messages are how leaders learn the truth, and the usual tool is a short survey, called a pulse survey.',
        board: {
          title: 'COMM 301 · Lesson 11: Listening at work',
          lines: [
            'Short questions people can answer fast',
            'Reading results without fooling yourself',
            'Protecting the people who answer',
            '"You said, we did": closing the loop',
          ],
        },
      },
      { say: 'Our case. A call center with 40 staff has just gone through a new call-routing system. The manager wants to know how the change landed.' },
      { say: 'The tools are ordinary: Google Forms or Microsoft Forms to ask, a spreadsheet to count. You do not need special software to listen well.' },
      {
        say: 'Good pulse questions are short, one idea each, and answered on a simple scale. Avoid questions that tell people what you hope to hear.',
        board: {
          title: 'Writing pulse questions',
          lines: [
            'One idea per question',
            'A fixed scale: strongly disagree to strongly agree',
            'Neutral wording, not "Don\'t you agree that…?"',
            'One open question: "What is one thing to change?"',
          ],
        },
      },
      { say: 'Keep the survey short. Five questions take two minutes. A twenty-question survey gets half-answers, and people stop answering the next one.' },
      { say: 'A bad question is "How great is our new system?" It assumes the answer. A better one is "The new routing system makes my calls easier to handle."' },
      {
        say: 'When results come in, look at three numbers: how many answered, the share who answered favorably, and what the open comments say again and again.',
        board: {
          title: 'Reading the results',
          lines: [
            'Response rate = answers ÷ people asked',
            'Favorable = agree or strongly agree ÷ answers',
            'Comments: count the themes, not the loudest voice',
            'A low response rate means: be cautious',
          ],
        },
      },
      { say: 'People who answer are not always typical. If only 8 of 40 reply, you are hearing from the keenest and the angriest. Say so in your report.' },
      {
        say: 'Here are the call center’s results, pinned to the wall. I want you to read them as the manager would, and decide what to do first.',
      },
      {
        lab: {
          title: 'Read the pulse results',
          at: 2,
          intro: 'Come to the data wall. Elise has laid out the call center’s survey: five questions, 32 answers from 40 staff.',
          steps: [
            {
              do: 'Read the response line',
              see: '32 of 40 staff answered, so the response rate is 80 percent. That is a good rate, and the results can be taken seriously.',
            },
            {
              do: 'Read the lowest question',
              see: 'Question 3, "I understand why we make changes here," was favorable for 11 of 32 people. The other four questions were above 70 percent favorable.',
            },
            {
              do: 'Read the comments',
              ask: 'Nine of the 32 comments say, "Ask us before you change things." What does this suggest?',
              replies: [
                'The routing system is bad',
                'People want to be part of change decisions, and Question 3 is the same signal',
                'The survey was too long',
              ],
              right: 1,
              why: 'Two different pieces of evidence point at the same cause: the way changes are communicated. A theme in comments that matches a low score is the strongest signal.',
            },
            {
              do: 'Read the night shift’s line',
              ask: 'Only 4 night-shift staff answered. Should the report show the night shift’s results alone?',
              replies: [
                'Yes, show the night shift’s results alone with names',
                'No, with a group that small someone could be identified; combine groups or leave it out',
                'Yes, because they work different hours',
              ],
              right: 1,
              why: 'People answer honestly only if they are not identifiable. A common rule is not to report groups under five. Merge small groups or leave them out.',
            },
          ],
          record: 'In your own words: what are the two findings you would report first, and why those?',
          after: 'The low score and the comments agree. That is where the manager should act first.',
        },
      },
      {
        say: 'Now the part most skip. Employees answer surveys and hear nothing back, so next time fewer answer. Closing the loop keeps people talking.',
      },
      {
        solve: {
          title: 'The favorable share',
          prompt: 'On Question 3, 11 of the 32 people who answered were favorable. What percent were favorable? Round to one decimal.',
          answer: 34.4,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the favorable answers by all answers: 11 ÷ 32.',
            '11 ÷ 32 is about 0.344. Turn it into a percent.',
          ],
          solution: '11 ÷ 32 = 0.34375, which is 34.4 percent. Notice that you divide by the people who answered, 32, not by the 40 who were asked.',
          after: 'About one in three. Far below the 70 percent on the other questions.',
        },
      },
      {
        say: 'The message that closes the loop is "you said, we did." It is short: what people said, what you are doing and by when, and what you cannot yet do.',
        board: {
          title: '"You said, we did"',
          lines: [
            'You said: the finding, with a number',
            'We are doing: one action with a date',
            'Not yet: one thing you cannot change, and why',
            'How you will check again, and when',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening for a results message is strongest?',
          replies: [
            'Thank you for your valuable feedback.',
            'You said you want reasons first: only 11 of 32 of you understood why we make changes.',
            'We are always listening.',
            'Survey results are attached.',
          ],
          right: 1,
          why: 'It names what people said and gives the number. Thanks and "always listening" say nothing, and an attachment hands the work back to the reader.',
        },
      },
      {
        check: {
          ask: 'A manager wants to find out who wrote the harshest comment so she can "talk to them." What is the right response?',
          replies: [
            'Check the form’s timestamps to find the person',
            'Do not try to identify anyone; respond to the theme instead',
            'Ask each employee who wrote it',
            'Remove the open question next time',
          ],
          right: 1,
          why: 'Once people suspect they can be traced, they stop being honest, in this survey and every one after. Respond to the comment’s point and never to its author.',
        },
      },
      {
        code: {
          title: 'Write "you said, we did"',
          kind: 'write',
          prompt: 'Write a message of 4 to 7 sentences to the call center. Say that only 11 of 32 respondents understood why changes happen and nine comments asked to be asked first. Name one action with a date, one thing you cannot change yet and a time you will ask again.',
          starter: 'Thank you for your valuable feedback. Your feedback is important to us and we are always listening.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says what people said, with the number (11 of 32)', uses: '11 of 32|11 out of 32|about one in three|a third', flags: 'i' },
            { name: 'Names an action with a date', uses: '\\b(will|are going to)\\b[\\s\\S]*\\b(by|on|before|starting|next|monday|friday|week|month)\\b', flags: 'i' },
            { name: 'Says what cannot change yet', uses: '\\b(not yet|can’t|can\'t|cannot|still deciding|have not decided|haven’t decided)\\b', flags: 'i' },
            { name: 'Says when you will ask again', uses: '\\b(ask again|survey again|check again|next survey|again in|repeat)\\b', flags: 'i' },
            { name: 'No clichés', lacks: 'valued|important to us|always listening|thank you for your feedback', flags: 'i' },
          ],
          hints: [
            'Open with what you heard and the number: "You told us…" or "You said…", then 11 of 32.',
            'Then name one action with a date, one thing that is not decided yet, and when you will survey again.',
          ],
          solution: 'You said that you want to hear the reasons for changes before they happen. In the survey, only 11 of 32 of you said you understood why we make them, and nine comments asked us to ask you first. Starting next Monday, each change will be explained in a ten-minute huddle a week before it starts. What we cannot decide yet is whether staff can vote on schedules, because that depends on the budget. We will ask the same questions again in three months to see whether the number has moved.',
          review: 'Does the message name what people said with the number, give one dated action, say honestly what is not yet decided, say when you will ask again, and avoid clichés?',
          after: 'People who see their answers lead to action answer next time. That is the whole point.',
        },
      },
      {
        note: {
          prompt: 'Recall a survey you filled out at school, work or a store. Did you ever hear what happened with it? What would have made you answer again?',
          example: 'I answered a school survey on lunch. We never heard back, so I did not answer the next one.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask short questions, read the results fairly, protect people’s identity, and always tell them what happened.' },
    ],
    recap: [
      'A pulse survey uses a few short, neutral questions on a fixed scale, plus one open question.',
      'Read response rate, the favorable share of those who answered and the themes in the comments. Divide by answers, not by people asked.',
      'Protect the people who answer: never try to identify them, and do not report groups under about five.',
      'Close the loop with "you said, we did": the finding, one dated action, what is not yet decided, and when you will ask again.',
    ],
    words: [
      { term: 'pulse survey', means: 'a short, frequent survey of a few questions that gives a quick read on how people feel' },
      { term: 'response rate', means: 'the share of the people asked who actually answered' },
      { term: 'favorable', means: 'a positive answer, such as "agree" or "strongly agree"' },
      { term: 'anonymous', means: 'with no way to tell who gave an answer' },
      { term: 'closing the loop', means: 'telling people what happened as a result of what they told you' },
    ],
    homework: {
      deed: 'Run a 5-question pulse survey on a real group, and report back',
      how: '1. Pick a group you belong to, such as a club, class or team of at least 8 people. 2. In Google Forms or Microsoft Forms (free) write five neutral statements on a strongly-disagree to strongly-agree scale, plus one open question. Make it anonymous. 3. Tell them it is short and optional, send it and wait two days. 4. Work out the response rate and the favorable share for each question, and name the biggest comment theme. 5. Send the group a four-sentence "you said, we did." Do not report any group under five. Keep the form and your message.',
      link: 'https://www.google.com/forms/about/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm301-12',
    title: 'Incident updates and the after-action review',
    minutes: 14,
    goals: [
      'Write a status update customers can use in the middle of an outage',
      'Keep a timeline and calculate how long a problem lasted',
      'Lead a blameless review that ends in owned changes',
    ],
    steps: [
      {
        say: 'Every organization has bad afternoons: a system down, a delivery gone wrong, a mistake in a mailing. Your job is to inform people, and to learn.',
        board: {
          title: 'COMM 301 · Lesson 12: Incidents and reviews',
          lines: [
            'The status update: what, who, doing, next',
            'The timeline you keep as it happens',
            'The after-action review: no blame',
            'Changes with owners and dates',
          ],
        },
      },
      { say: 'Our case. An online shop’s checkout stops working at 2:10 on a Monday afternoon. Browsing works. Customers cannot pay. It is back at 4:55.' },
      { say: 'The tools of the trade here are a status page, an email or a banner on the shop, a shared incident log, and a short report after.' },
      {
        say: 'A status update has four parts, in this order. Customers read the first two lines and decide whether to wait, call or leave.',
        board: {
          title: 'The four parts of a status update',
          lines: [
            'What is happening, in plain words, and since when',
            'Who is affected, and who is not',
            'What we are doing about it',
            'When the next update will come',
          ],
        },
      },
      { say: '"We are experiencing technical difficulties" tells a customer nothing. "Checkout is failing for everyone since 2:10 PM" tells her to come back later.' },
      { say: 'Say what is still safe. If browsing works and no cards are charged when checkout fails, say so. A worried customer wants that first.' },
      { say: 'In the U.S., laws on telling customers differ by state, and some problems, such as a leak of personal data, carry legal duties. Ask the lawyer.' },
      { say: 'Name one person to write the updates and another to fix the problem. When the fixer must also write, both jobs suffer.' },
      {
        say: 'Keep a timeline as it happens. It takes seconds a line and saves hours later. Write the time, what you learned, and what you did.',
        board: {
          title: 'Keep the incident log as you go',
          lines: [
            '2:10  Customers report checkout failing',
            '2:25  Confirmed: all payments fail',
            '2:40  First update posted; cause unknown',
            '4:55  Payments working again; update posted',
          ],
        },
      },
      {
        lab: {
          title: 'Record the outage update',
          at: 1,
          intro: 'Into the booth. You read two versions of the 2:40 update, and Kofi plays each one back. Listen as a customer would.',
          steps: [
            {
              do: 'Read the first draft',
              see: 'You read: "We are experiencing some technical difficulties and apologize for any inconvenience." Kofi plays it back. It could be about anything. Nothing tells a customer what to do.',
            },
            {
              do: 'Record the better version',
              see: 'You read: "Checkout has failed for all customers since 2:10 PM. Browsing works, and no cards are charged. We are working on it. Next update by 3:30."',
            },
            {
              do: 'Choose the most important change',
              ask: 'Which addition helps a customer decide what to do?',
              replies: [
                'The word "technical"',
                'The longer apology',
                'Who is affected, what still works and when to check again',
              ],
              right: 2,
              why: 'A customer needs to know whether she is affected, whether her money is safe and when to return. Those three facts let her act.',
            },
          ],
          record: 'In your own words: what did the first draft leave out that a customer needed?',
          after: 'Same facts, same minute, and now the listener can act on them.',
        },
      },
      {
        solve: {
          title: 'How long was it down?',
          prompt: 'Checkout failed at 2:10 PM and worked again at 4:55 PM the same day. How many minutes did the outage last?',
          answer: 165,
          unit: 'minutes',
          hints: [
            'From 2:10 PM to 4:10 PM is two hours. Then add the rest to 4:55.',
            '2:10 to 4:10 is 120 minutes. From 4:10 to 4:55 is 45 more.',
          ],
          solution: '2:10 PM to 4:10 PM is 2 hours, or 120 minutes. 4:10 PM to 4:55 PM is 45 minutes. 120 + 45 = 165 minutes, which is 2 hours and 45 minutes. A reader needs the duration, not just the two clock times.',
          after: 'Two hours and forty-five minutes: the number every report afterward will start with.',
        },
      },
      {
        say: 'Afterward, hold an after-action review. It is a short meeting and a one-page report. The aim is to learn, not to find someone to blame.',
        board: {
          title: 'The after-action review',
          lines: [
            'What happened, in time order, from the log',
            'What worked and what did not',
            'Why: the causes, in the system, not the person',
            'Changes: each with an owner and a date',
          ],
        },
      },
      { say: 'Why no blame? If people expect to be blamed, they hide mistakes, and the next incident is worse. People tell the truth when it is safe to.' },
      {
        check: {
          ask: 'Which sentence belongs in a blameless review?',
          replies: [
            'Sam should have caught the error before release.',
            'The release process had no step that tests payments, so the error went live.',
            'Whoever approved the change was careless.',
            'The night team was not paying attention.',
          ],
          right: 1,
          why: 'It names a gap in the process, which can be fixed. Sentences about a person describe a mistake that cannot be fixed, and they make others hide theirs.',
        },
      },
      {
        check: {
          ask: 'Which change from a review is written well enough to be done?',
          replies: [
            'Be more careful with releases',
            'Add a payment test to the release checklist. Owner: Priya. Done by March 3',
            'Improve communication in general',
            'Someone should look at the checklist',
          ],
          right: 1,
          why: 'It says what, who and by when. The others have no owner and no date, and nobody can tell later whether they were done.',
        },
      },
      {
        code: {
          title: 'Write the first status update',
          kind: 'write',
          prompt: 'Write the 2:40 PM status update, 3 to 5 sentences. Facts: checkout has failed for every customer since 2:10 PM; browsing works; no cards are charged when checkout fails; the team is working on it; the next update comes by 3:30. Say it so a customer can act.',
          starter: 'We are experiencing some technical difficulties and apologize for any inconvenience this may cause.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says what and since when (checkout, 2:10)', uses: 'checkout[\\s\\S]*2:10|2:10[\\s\\S]*checkout', flags: 'i' },
            { name: 'Says what still works or is safe (browsing, no cards charged)', uses: '\\b(browsing|no cards|not charged|aren’t charged|are not charged)\\b', flags: 'i' },
            { name: 'Says what is being done', uses: '\\b(working|fixing|investigating|team)\\b', flags: 'i' },
            { name: 'Gives the next update time (3:30)', uses: '3:30', flags: 'i' },
            { name: 'No empty phrases', lacks: 'inconvenience|technical difficulties|minor glitch|unfortunate', flags: 'i' },
          ],
          hints: [
            'Open with the problem and the start time: checkout is failing for every customer since 2:10 PM.',
            'Then what still works, what you are doing, and the next update time. Skip the apology words that say nothing.',
          ],
          solution: 'Checkout has failed for every customer since 2:10 PM, so orders cannot be placed right now. You can still browse the shop, and no cards are charged when checkout fails. Our team is working on the cause. We will post our next update by 3:30 PM.',
          review: 'Does the update say what is failing and since when, what still works and what is safe, what the team is doing and when the next update comes, without empty phrases?',
          after: 'Four short sentences, and a customer knows exactly where she stands.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should an after-action review aim at the process and not at a person?',
          look: ['blame', 'process', 'hide', 'honest', 'fix'],
          model: 'If a review blames a person, others learn to hide mistakes, so problems come out later and worse. A flaw in the process can be fixed, and fixing it protects everyone, whoever is on shift.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: update in four parts, log as you go, work out how long it lasted, and review the process, not the person.' },
    ],
    recap: [
      'A status update says what is happening and since when, who is affected, what you are doing and when the next update comes.',
      'Say what still works and what is safe. Skip empty phrases like "technical difficulties."',
      'Keep a timed incident log as it happens, and work out the duration in minutes from it.',
      'An after-action review is blameless: causes in the process, and every change has an owner and a date.',
    ],
    words: [
      { term: 'status page', means: 'a public web page that shows whether a service is working and posts updates during problems' },
      { term: 'incident log', means: 'a timed list of what happened and what was done during a problem' },
      { term: 'after-action review', means: 'a short meeting and report after a problem, to learn what to change' },
      { term: 'blameless', means: 'looking for the cause in the process and not in a person' },
      { term: 'duration', means: 'how long something lasted, from start to finish' },
    ],
    homework: {
      deed: 'Write a status update and a short review for a small real problem',
      how: '1. Pick a small real problem you had in the last month: a missed bus, a lost file, a double-booked room, an app that was down. 2. Write the incident log: 4 to 6 lines with times. 3. Work out how long it lasted. 4. Write a four-sentence status update as if for people affected, in the four-part order. 5. Write a blameless review: two causes in the process, and two changes, each with an owner (you or another real person) and a date. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm301-13',
    title: 'Project, step 1: plan a real change message',
    minutes: 13,
    goals: [
      'Choose a real, small change in a group you belong to',
      'Say what each person must know and do, and how you will check',
      'Lay out a short plan with channels and dates',
    ],
    steps: [
      {
        say: 'Unit four is one project in four lessons. You will tell a real group about a real change, measure whether it worked, and keep the result.',
        board: {
          title: 'COMM 301 · Lesson 13: Project, step 1',
          lines: [
            'The project: one real change, told well',
            'Step 1: choose it and plan it',
            'Step 2: write it and send it',
            'Step 3: check it  ·  Step 4: finish and show it',
          ],
        },
      },
      { say: 'Choose a change that is real and small. A new meeting day for a club, a changed deadline for a study group, a new rule in a shared house.' },
      { say: 'It must be a change you may announce, to people in your group. Never invent a false change, and never reveal someone’s private news.' },
      { say: 'If nothing is changing in your life right now, make a small real change on purpose, such as a new weekly time for a study group, and tell the group.' },
      {
        say: 'Aim for between five and fifteen people. Fewer, and you have no data. More, and you cannot check each person in one sitting.',
        board: {
          title: 'Choosing the project',
          lines: [
            'A real change, in a group you belong to',
            'Yours to announce, and nothing secret or harmful',
            '5 to 15 people who will really receive it',
            'A date, a rule, a place or a price, and not "a mood"',
          ],
        },
      },
      {
        say: 'Next, for each person, write what they must know and what they must do. If there is nothing to do, you may not need to send anything at all.',
        board: {
          title: 'Know and do',
          lines: [
            'Know: the new day, the time, the place, from when',
            'Do: confirm, bring something, or tell you a conflict',
            'No "do" at all? Ask whether you need to send it',
          ],
        },
      },
      { say: 'Write down who owns each step. In this project it is you, and that is fine. Still, name a backup, such as a co-leader who knows the plan.' },
      { say: 'Keep the project honest about size. A project with eight people and a real result beats a grand one with no way to check it.' },
      { say: 'You will not need special tools. A notes app or paper for the plan, a spreadsheet or a table for the checks, and the messages you already use.' },
      {
        lab: {
          title: 'Choose among four candidate changes',
          at: 0,
          intro: 'Come to the table. Four students brought their ideas for the project. Let us see which would work, and why.',
          steps: [
            {
              do: 'Read the first card',
              see: 'It says: "Our running club moves its Saturday run from 8 AM to 7 AM starting next month. 11 members." Real, small, with a date and a clear action.',
            },
            {
              do: 'Read the second card',
              see: 'It says: "I will announce that the company is being sold." The student does not work there and it is a rumor, not a decision.',
            },
            {
              do: 'Judge the second card',
              ask: 'Why should that one be rejected?',
              replies: [
                'It is not real, not the student’s to announce, and could cause harm',
                'It has too many people',
                'It has no date',
              ],
              right: 0,
              why: 'The project must be real, yours to announce and harmless. Spreading a rumor as news is the opposite of what this class teaches.',
            },
            {
              do: 'Read the third and fourth cards',
              ask: 'The third is a house rule for 3 roommates. The fourth is for 200 followers online. Which is better here?',
              replies: [
                'The 200 followers, for bigger numbers',
                'Neither as it stands: 3 is too few to measure and 200 cannot be checked one by one',
                'The roommates, because 3 people is always the easiest group',
              ],
              right: 1,
              why: 'Three people is real but gives you little to measure. Two hundred strangers cannot be checked one by one. Aim for 5 to 15, so widen the house rule to a bigger group or pick another change.',
            },
          ],
          record: 'In your own words: what is your change, who are the people, and why does it fit the four tests?',
          after: 'Real, yours to announce, harmless and the right size. That is the filter.',
        },
      },
      {
        say: 'Now set a goal you can measure. "Everyone understands" is too vague. Say: "At least 80 percent can tell me the date and what to do."',
        board: {
          title: 'A goal you can check',
          lines: [
            'What must each person know? (the date, the place)',
            'What must they do? (confirm, bring, show up)',
            'The test: 3 short questions asked later',
            'The target: at least 80 percent right',
          ],
        },
      },
      {
        solve: {
          title: 'How many people is 80 percent?',
          prompt: 'Your group has 14 people and your goal is that at least 80 percent can state the date and the action. What is the smallest number of people who must get it right?',
          answer: 12,
          unit: 'people',
          hints: [
            'Find 80 percent of 14: 0.8 × 14.',
            '0.8 × 14 = 11.2. You cannot have 0.2 of a person, so round to a whole number that meets the goal.',
          ],
          solution: '0.8 × 14 = 11.2. Eleven people would be 78.6 percent, which is under 80, so you need 12. When a target gives a fraction of a person, round up to meet it.',
          after: 'Twelve of fourteen. Write that on your plan.',
        },
      },
      { say: 'Choose channels the way you did in the plan sheet: one that fits how each person really gets news, plus one repeat. Then set dates, working backward.' },
      {
        check: {
          ask: 'Which goal is written so that you can tell whether you reached it?',
          replies: [
            'Everyone feels good about the change',
            'The group is well informed',
            'At least 4 of 5 members can say the new day and what to bring',
            'People understand why',
          ],
          right: 2,
          why: 'It has a number, a test and a target. The others cannot be checked, so they cannot be missed or met.',
        },
      },
      {
        check: {
          ask: 'You plan to announce a change in a group chat only. What should you add?',
          replies: [
            'A second chat with the same text',
            'One repeat, in a different form, such as saying it in person or a reminder near the date',
            'Nothing, since everyone reads chats',
            'A longer message',
          ],
          right: 1,
          why: 'Not everyone reads a chat, and a message can scroll away. A repeat in a different form catches the people who missed it.',
        },
      },
      {
        code: {
          title: 'Write a one-paragraph plan',
          kind: 'write',
          prompt: 'A book club of 14 moves its meeting from Thursdays at 7 to Mondays at 7 starting in three weeks. Write a plan paragraph of 4 to 7 sentences: the audience, what members must know and do, how you will tell them, the dates, and how you will check that they got it.',
          starter: 'I will tell everyone about the change at some point and hope that they all read it.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the audience (the 14 members)', uses: '\\b(14|members|club)\\b', flags: 'i' },
            { name: 'Names the channel (chat, email, in person, meeting)', uses: '\\b(chat|email|text|in person|meeting|message)\\b', flags: 'i' },
            { name: 'Gives a date or timing (days, weeks, before)', uses: '\\b(monday|week|weeks|days|before|by|on)\\b', flags: 'i' },
            { name: 'Says how you will check (ask, check, quiz, questions)', uses: '\\b(check|ask|questions|quiz|test)\\b', flags: 'i' },
            { name: 'Sets a target', uses: '\\b(80 percent|80%|at least \\d+|\\d+ of (the )?14)', flags: 'i' },
          ],
          hints: [
            'Say who gets it (the 14 members), what they must know (Mondays at 7, from the new date) and what to do.',
            'Then the channels and dates, and a check: ask a few questions later and aim for at least 80 percent right.',
          ],
          solution: 'The audience is the 14 club members, who must know that meetings move from Thursdays to Mondays at 7 starting in three weeks, and who must mark their calendars. I will announce it in person at this week’s meeting, then send a short message to the group chat the same day. A reminder will go out the Friday before the first Monday. Two days after the chat message, I will ask each member three short questions: the new day, the time and the start date. My goal is that at least 12 of the 14 get all three right.',
          review: 'Does the paragraph name the audience, say what they must know and do, give channels and dates including a repeat, say how the check will be done, and set a number as the target?',
          after: 'That paragraph is a plan you could hand to someone else to carry out.',
        },
      },
      {
        note: {
          prompt: 'Write down your own project: the change, the group, the date it takes effect, and the target you will aim for.',
          example: 'Running club, 11 members, Saturday run moves to 7 AM from the 14th; 9 of 11 should know the time and where to meet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you write the messages. Today you choose, you plan and you set a target you can honestly check.' },
    ],
    recap: [
      'Choose a real change that is yours to announce, harmless, and for a group of about 5 to 15 people.',
      'For each person decide what they must know and what they must do.',
      'Set a goal you can check, such as 80 percent can state the date and the action. Round headcounts up.',
      'Pick channels that fit how people get news, add a repeat, and set dates by working backward.',
    ],
    words: [
      { term: 'project goal', means: 'a result you can check, with a test and a target' },
      { term: 'target', means: 'the number you aim for, such as 80 percent' },
      { term: 'repeat', means: 'a second message in a different form, sent to catch people who missed the first' },
      { term: 'audience', means: 'the specific people who must receive and act on a message' },
    ],
    homework: {
      deed: 'Choose your project and write a one-page plan',
      how: '1. Choose a real, small change in a group you belong to, 5 to 15 people. 2. On one page write: the change, the group, what each person must know and do, the target (for example 80 percent can state the date and the action), your channels, a repeat, and the dates. 3. Add three check questions you will ask later. 4. Show the page to one person and ask what is unclear. Fix it and save it. Do not announce anything yet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm301-14',
    title: 'Project, step 2: write it and send it',
    minutes: 14,
    goals: [
      'Write the announcement, a short FAQ and one set of talking points',
      'Say it aloud before you send it, and fix what sounds wrong',
      'Send it by your channels and log what you sent',
    ],
    steps: [
      {
        say: 'Now you make the real thing. You have a plan. Today you write the three pieces, test them on your ear, and send them to the group.',
        board: {
          title: 'COMM 301 · Lesson 14: Project, step 2',
          lines: [
            'The announcement: facts first',
            'A short FAQ of the likely questions',
            'Talking points for one helper',
            'Say it aloud, then send, then log it',
          ],
        },
      },
      { say: 'Do not start from a blank page. Open your plan from last time and copy in the facts: the change, the date, the place, the contact.' },
      { say: 'The announcement follows the skeleton you know: change and date first, then one honest reason, what stays, what is undecided and who to ask.' },
      {
        say: 'Write the date in full, with the weekday: "Monday, March 3." Check a real calendar so the two match. Here we pretend March 3 is a Monday.',
        board: {
          title: 'Write dates so they cannot be misread',
          lines: [
            'Good: Monday, March 3, at 7 PM',
            'Risky: 3/3 (day first or month first?)',
            'Risky: "next week", "soon", "the 3rd"',
          ],
        },
      },
      {
        say: 'Next, a short FAQ. Imagine three questions people will ask. Answer each in one or two sentences, plain answer first.',
        board: {
          title: 'A short FAQ',
          lines: [
            'Q: the most practical question (time, place, cost)',
            'Q: the hard one (does this affect me?)',
            'Q: what is not decided yet, and when will it be',
            'Each answer: the plain answer first, then why',
          ],
        },
      },
      { say: 'Use the voice of the group. A club of friends gets a friendly note; a team at a job gets a plain one. Skip hype and skip stiff formal words.' },
      {
        say: 'Then talking points for one helper, such as a co-leader or a friend in the group. Five lines they could say aloud if someone asks them.',
        board: {
          title: 'Five lines for a helper',
          lines: [
            'What is changing, and the full date',
            'Why, in one honest sentence',
            'What stays the same',
            'What is not decided, and when it will be',
            'Who to send questions to',
          ],
        },
      },
      {
        say: 'Before you send, read it aloud. Your ear catches what your eye misses: long sentences, buzzwords and missing dates. Let us do it in the booth.',
      },
      {
        lab: {
          title: 'Say the announcement aloud',
          at: 1,
          intro: 'Step into the booth. You will read your announcement, and Kofi plays it back at normal speed. Listen like a member of the group.',
          steps: [
            {
              do: 'Read the first draft aloud',
              see: 'You read a four-line paragraph in one breath: the change, three reasons, two exceptions and the date last. On playback you lose the thread by line three, and the date comes too late.',
            },
            {
              do: 'Hear what went wrong',
              ask: 'What is the main fix?',
              replies: [
                'Add more reasons',
                'Move the date and the change to the first sentence, and cut it to short sentences',
                'Read it faster',
              ],
              right: 1,
              why: 'A listener keeps what is said first. If the news comes last, it is lost. Short sentences also give the ear room to rest.',
            },
            {
              do: 'Read the second draft aloud',
              see: 'You read: "Starting Monday, March 3, the club meets Mondays at 7, not Thursdays. The room stays the same. Reply by Friday if Mondays are a problem." Twelve seconds. Everything is there.',
            },
          ],
          record: 'In your own words: which sentence of your own draft would you cut or move after hearing it aloud?',
          after: 'If it works in your ear, it will work in theirs. Always read it aloud.',
        },
      },
      {
        say: 'Send it through your channels, in your order: the live version first, if you can, then the written one, with the repeat on the date you set.',
      },
      { say: 'If you can, tell people in person or by voice first. Then the written note is a reference, and the live version carries the tone.' },
      { say: 'Keep a log as you send. A line for each channel: what you sent, the time, and who it reached. You will need it for the next lesson.' },
      {
        check: {
          ask: 'Which version of a date is the safest in an announcement?',
          replies: [
            '3/3',
            'The third',
            'Monday, March 3',
            'Next week',
          ],
          right: 2,
          why: 'The day of the week, the month and the number leave no room to misread. Numbers like 3/3 or phrases like "next week" are read differently by different people.',
        },
      },
      {
        check: {
          ask: 'You have sent your announcement, and then you notice a mistake in the time. What is best?',
          replies: [
            'Hope nobody notices',
            'Send a short correction right away that says what was wrong and what is right',
            'Delete the message quietly',
            'Wait for someone to ask',
          ],
          right: 1,
          why: 'A fast, plain correction keeps trust. Deleting quietly leaves people acting on the wrong time with no way to know.',
        },
      },
      {
        code: {
          title: 'Write the FAQ',
          kind: 'write',
          prompt: 'The book club is moving from Thursdays at 7 to Mondays at 7, starting March 3, in the same room. Write a FAQ with three questions, each starting with "Q:" and each answer starting with "A:" on the next line. Put the plain answer first in each. Make one question about what is not decided yet.',
          starter: 'Q: Why are we changing?\nA: Many factors went into the decision.',
          tests: [
            { name: 'Three questions (Q:)', count: '^Q:', min: 3, max: 3, flags: 'm' },
            { name: 'Three answers (A:)', count: '^A:', min: 3, max: 3, flags: 'm' },
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Gives the new day and start date (Monday, March 3)', uses: 'monday[\\s\\S]*march 3|march 3[\\s\\S]*monday', flags: 'i' },
            { name: 'Says what is not decided (not yet, undecided)', uses: '\\b(not yet|undecided|haven’t decided|have not decided|still deciding|not decided)\\b', flags: 'i' },
            { name: 'Says who or when to ask', uses: '\\b(ask|tell me|reply|message|by friday|by thursday)\\b', flags: 'i' },
            { name: 'No buzzwords', lacks: 'many factors|synerg|leverage|going forward|streamline', flags: 'i' },
          ],
          hints: [
            'Start each answer with yes, no, or the plain fact: "A: Mondays at 7, in the same room."',
            'For the undecided question, say what is not decided, when you will know, and where to ask.',
          ],
          solution: 'Q: When and where is the new meeting?\nA: Mondays at 7, starting March 3, in the same room as before.\nQ: What if Mondays do not work for me?\nA: Tell me by Friday, and I will send you the notes from any meeting you miss.\nQ: Will we meet on holiday Mondays?\nA: Not decided yet. We will pick the dates in the first meeting and tell everyone the same day.',
          review: 'Does the FAQ have three questions each with an answer that gives the plain answer first, include the date, say honestly what is not decided yet, and say where to ask?',
          after: 'Three answers a helper could give word for word. That is a useful FAQ.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a message with the date last often fail, even if every fact is correct?',
          look: ['first', 'remember', 'listener', 'lost', 'date'],
          model: 'People remember the start of a message best and skim or drift by the end. If the date is last, many never take it in. Facts first, date included, means the one thing they must act on is the one they keep.',
        },
      },
      { pause: PAUSE },
      { say: 'Now go and send it in real life. Log each channel as you go, because in the next lesson you will test whether it worked.' },
    ],
    recap: [
      'The announcement leads with the change and the full date, with the day of the week, then one reason, what stays, and who to ask.',
      'A short FAQ answers the practical question, the hard one and what is not yet decided, each with the plain answer first.',
      'Read it aloud before you send. Move the news and date to the front and cut long sentences.',
      'Send by your channels with a repeat, log each send, and correct any mistake quickly and plainly.',
    ],
    words: [
      { term: 'FAQ', means: 'a short list of questions people are likely to ask, each with a plain answer' },
      { term: 'talking points', means: 'a few lines a helper can say aloud to explain the change' },
      { term: 'send log', means: 'a record of what you sent, when, by which channel, and to whom' },
      { term: 'correction', means: 'a follow-up message that says what was wrong and what is right' },
    ],
    homework: {
      deed: 'Write and send your announcement, FAQ and talking points',
      how: '1. Write the announcement: change and full date first, one reason, what stays, what is undecided, who to ask. Keep it under 120 words. 2. Write an FAQ with three Q and A pairs, and five lines of talking points for one helper. 3. Read the announcement aloud and fix the first thing that sounds wrong. 4. Send it to your group by the channels in your plan. 5. Make a send log: channel, time, who it reached. Keep everything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm301-15',
    title: 'Project, step 3: check it and improve it',
    minutes: 14,
    goals: [
      'Ask people three questions without leading them',
      'Work out what share understood and which part failed',
      'Fix the message and send a short improved version',
    ],
    steps: [
      {
        say: 'You sent it. Most people stop here and assume it worked. Today you find out, with questions, numbers and a fix.',
        board: {
          title: 'COMM 301 · Lesson 15: Project, step 3',
          lines: [
            'Ask three questions, without leading',
            'Count what each person got right',
            'Find the part that failed',
            'Fix it and send a short follow-up',
          ],
        },
      },
      {
        say: 'Wait a day or two, so that you test what people remember, not what is still on their screen. That gap is where messages are lost.',
        board: {
          title: 'When to test',
          lines: [
            'Too soon: you test what is still on the screen',
            'A day or two: you test what they remember',
            'Too late: you test how busy their week was',
          ],
        },
      },
      { say: 'Choose your three questions from your own plan: the date, the action and who to ask. Those are the facts the whole message exists to deliver.' },
      {
        say: 'Ask open questions, not yes-or-no ones. "Did you see my message?" gets a yes from everyone. "When is the next meeting?" shows what they know.',
        board: {
          title: 'Testing without leading',
          lines: [
            'Ask: "What day and time is the next meeting?"',
            'Not: "You saw it was moved to Monday, right?"',
            'Ask each person on their own, so no one copies',
            'Write what they say, word for word',
          ],
        },
      },
      { say: 'Be kind about it. You are testing the message, not the person. Say "I want to see if my note was clear," and thank them for the answer.' },
      {
        say: 'Record the answers in a small table. One row for each person, one column for each question, and a mark for right or wrong.',
        board: {
          title: 'The check table',
          lines: [
            'Rows: one for each person (use letters, not names)',
            'Columns: day and time · start date · who to ask',
            'Mark each cell right or wrong',
            'Total each column, then the whole table',
          ],
        },
      },
      { say: 'Do not argue with a wrong answer or correct it on the spot while you are testing. Say thanks. You can tell them the right answer when you are done.' },
      { say: 'Do not drop a bad result. A failed first check is the most useful thing in this project, because it shows exactly what to fix.' },
      {
        lab: {
          title: 'Read the check results',
          at: 2,
          intro: 'Come to the data wall. Elise pinned up a table from a student’s check of five club members, three questions each.',
          steps: [
            {
              do: 'Read the question columns',
              see: 'Day and time: 5 of 5 right. Start date: 3 of 5 right. Who to ask: 2 of 5 right. Fifteen answers in all, ten of them right.',
            },
            {
              do: 'Find the weakest part',
              ask: 'Which part of the message failed most?',
              replies: [
                'Day and time',
                'Start date',
                'Who to ask',
              ],
              right: 2,
              why: 'Only 2 of 5 knew who to ask, the lowest column. The first sentence worked and the last line did not, so that is where to put the effort.',
            },
            {
              do: 'Read the wrong answers',
              see: 'Two people who missed the start date said "next week." Of the three who missed "who to ask," one said "the group chat." The message said "ask me."',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best fix for "who to ask"?',
              replies: [
                'Send the same message again, in capital letters',
                'Put a name and a way to reach them in the first lines, and give a full date',
                'Tell people to read the message more carefully',
              ],
              right: 1,
              why: 'The words "ask me" were too easy to skip. A name and a way to reach it, near the top, is hard to miss, and a full date fixes the start date too.',
            },
          ],
          record: 'In your own words: how would you change the message so that the two weakest parts are impossible to miss?',
          after: 'The table told you exactly where to work. Without it, you would have guessed.',
        },
      },
      { say: 'Look at the wrong answers, too. They show what the person understood instead, and that tells you how the message misled them.' },
      { say: 'Always count, even for five people. A feeling that "most got it" hides the fact that one part of your message was missed by most.' },
      {
        solve: {
          title: 'The overall share right',
          prompt: 'Five people each answered three questions, so 15 answers in all. Ten were right. What percent of the answers were right? Round to one decimal.',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the right answers by all answers: 10 ÷ 15.',
            '10 ÷ 15 is about 0.667. Turn it into a percent.',
          ],
          solution: '10 ÷ 15 = 0.6667, which is 66.7 percent. The target was 80 percent, so the message fell short. Looking at the columns shows why: one part was missed by most.',
          after: 'Sixty-six point seven percent, under the target. Now you know to fix it.',
        },
      },
      { say: 'After the fix, do not test the same people with the same questions. They now know the answers. Ask someone new, or ask different questions.' },
      {
        check: {
          ask: 'Which check question is the best test of whether a message worked?',
          replies: [
            'Was my message clear?',
            'Did you read my message?',
            'What time is the first meeting, and where do you go with a problem?',
            'Do you like the change?',
          ],
          right: 2,
          why: 'It asks for the facts the person must remember and use. The others get polite yes answers, or they test the person’s opinion and not the message.',
        },
      },
      {
        check: {
          ask: 'Only 1 of 5 people knew the start date. What is the most reasonable first move?',
          replies: [
            'Decide that people are not paying attention',
            'Look at where the date sat in the message and how it was written, and fix that',
            'Cancel the change',
            'Send the same message to the same people again',
          ],
          right: 1,
          why: 'When most people miss one part, the message is more often at fault than the readers. Move it up, spell it out and say it again in a new form.',
        },
      },
      {
        code: {
          title: 'Rewrite the weak part',
          kind: 'write',
          prompt: 'Only 2 of 5 knew who to ask, and 2 of 5 missed the start date. Write a short follow-up message of 3 to 5 sentences to the club. Give the full start date with the day of the week, a named person to ask with a way to reach them, and say it replaces the earlier message.',
          starter: 'As previously mentioned, the meeting is changing. Please ask me if you have questions.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Gives the full date with a weekday', uses: '(monday|tuesday|wednesday|thursday|friday|saturday|sunday)[,]? (january|february|march|april|may|june|july|august|september|october|november|december) \\d', flags: 'i' },
            { name: 'Names a person to ask', uses: '\\b(?:[Aa]sk|[Tt]ext|[Ee]mail|[Mm]essage|[Cc]all|[Cc]ontact|[Tt]alk to|[Ss]ee)\\s+(?!(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|I|The|Me)\\b)[A-Z][a-z]+', flags: '' },
            { name: 'Gives a way to reach them', uses: '\\b(text|email|call|message|chat|phone|\\d{3})\\b', flags: 'i' },
            { name: 'Says it replaces or clarifies the earlier note', uses: '\\b(clearer|clarif|correct|update|replaces|reminder|again)\\b', flags: 'i' },
            { name: 'No filler', lacks: 'as previously mentioned|per my last|going forward', flags: 'i' },
          ],
          hints: [
            'Open with a clear label: "A clearer version of my note:" Then the full date with the weekday.',
            'Name one person (you) and one way to reach you, such as a text or an email address.',
          ],
          solution: 'Here is a clearer version of my earlier note. The first Monday meeting is Monday, March 3, at 7 PM, in the same room. If you have a question or a conflict, text Maya at 555-0142 or message her in the chat before Friday. This replaces the earlier note, so you can ignore it.',
          review: 'Does the follow-up give the full start date with the weekday, name a person with a way to reach them, say it replaces the earlier note, and stay short and plain?',
          after: 'The fix is small and exact. That is what a good revision looks like.',
        },
      },
      {
        note: {
          prompt: 'Which part of your own message do you think people will miss? Write your guess, and later compare it with your results.',
          example: 'I think they will miss the reply-by date. It was in the last line.',
        },
      },
      { pause: PAUSE },
      { say: 'Count, find the weakest part, and fix that part. The next lesson wraps it all up into something you can show.' },
    ],
    recap: [
      'Wait a day or two, then ask each person three open questions about the facts they need, without leading them.',
      'Count right answers by person and by question. The weakest column shows which part failed.',
      'When many miss one part, fix the message first: move it up, spell it out, name a person, and say it again in a new form.',
      'Test again with new people or new questions, since people who know the answers cannot be re-tested fairly.',
    ],
    words: [
      { term: 'comprehension check', means: 'a few questions asked later to see what people remember and can use from a message' },
      { term: 'leading question', means: 'a question that hints at the answer the asker wants' },
      { term: 'open question', means: 'a question answered with facts or words, not just yes or no' },
      { term: 'follow-up', means: 'a second message that clarifies or corrects the first' },
    ],
    homework: {
      deed: 'Check your message with 5 people, count the results, and fix it',
      how: '1. Wait a day or two after sending. 2. Ask five members of your group, one at a time, your three check questions, such as "What day and time is the next meeting?" Write their answers word for word. 3. Make a table and count right answers by person and by question, and the overall percent. 4. Find the weakest part. 5. Write and send a short follow-up that fixes it. Keep the table and the follow-up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm301-16',
    title: 'Project, step 4: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page summary of the project with real numbers',
      'Turn it into a résumé line and a 60-second interview answer',
      'Protect other people’s privacy when you show your work',
    ],
    steps: [
      {
        say: 'You have done the work. Today you make it something you can show: a one-page summary, a line for your résumé and a story for an interview.',
        board: {
          title: 'COMM 301 · Lesson 16: Project, step 4',
          lines: [
            'The one-page summary, with numbers',
            'One résumé line that starts with a verb',
            'A 60-second story for an interview',
            'Privacy, and what to learn next',
          ],
        },
      },
      { say: 'Employers hire people who can show results. "Good communicator" is a claim. "Raised understanding from 67 to 93 percent" is evidence.' },
      {
        say: 'The one-page summary has four parts. Keep it to one page, so someone will read it, and put real numbers in it.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The situation: the change and the group',
            'What I did: the plan, the messages, the channels',
            'The result: the check, with the before and after',
            'What I would change next time',
          ],
        },
      },
      { say: 'The result is the part people care about. Report the number from your first check and the number after your fix, and say what you changed.' },
      {
        solve: {
          title: 'The improvement, in points',
          prompt: 'Before the fix, 10 of 15 answers were right (66.7 percent). After the fix, a new check had 14 of 15 right (93.3 percent). By how many percentage points did it improve? Round to one decimal.',
          answer: 26.7,
          tolerance: 0.5,
          unit: 'percentage points',
          hints: [
            'Subtract the earlier percent from the later one.',
            'With the rounded percents, 93.3 − 66.7 = 26.6. Exactly, 14/15 − 10/15 = 4/15, which is 26.7 percent.',
          ],
          solution: '14 ÷ 15 = 93.3 percent and 10 ÷ 15 = 66.7 percent. The difference is about 26.7 percentage points (4 ÷ 15 = 0.267). Say "percentage points" when you subtract two percents.',
          after: 'Twenty-six point seven points. That is a number worth putting on a résumé.',
        },
      },
      {
        say: 'Now the résumé line. A good one starts with an action verb, says what you did, and ends with a result. It is one line, with a number in it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: wrote, planned, tested, raised',
            'Say what you did, in plain words',
            'End with a result and a number',
            'Not: "Responsible for communication"',
          ],
        },
      },
      { say: 'Be honest about the size. "Led a change message for an 11-member club" is true. Never stretch it, and say your checks were small: five members each.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for communication in a club',
            'Good at writing clear messages',
            'Wrote and tested a message for an 11-member club, lifting recall from 67 to 93 percent',
            'Helped with club announcements',
          ],
          right: 2,
          why: 'It starts with a verb, says what was done, and ends with a measured result. The others claim a quality or describe a duty with no result.',
        },
      },
      {
        say: 'In an interview, tell it as a story in about sixty seconds: the situation, what you did, the result and what you learned. Say it aloud to practice.',
        board: {
          title: 'A 60-second story',
          lines: [
            'Situation: the group and the change (10 seconds)',
            'Action: what you planned, wrote and sent (20 seconds)',
            'Result: the numbers, before and after (20 seconds)',
            'Lesson: what you would do differently (10 seconds)',
          ],
        },
      },
      { say: 'If an interviewer asks about a mistake, tell the first check. Showing that you measured, found a gap and fixed it is a strength, not a weakness.' },
      {
        say: 'A word on privacy. Your project involved real people. Before you show it to anyone, get permission and remove names and private details.',
      },
      {
        check: {
          ask: 'You want to put your project in a portfolio. Your check table lists five friends by name with their answers. What should you do?',
          replies: [
            'Post it as it is, since you did the work',
            'Remove the names, for example "Member A", and show only the totals',
            'Add their phone numbers so employers can verify it',
            'Leave it out of the portfolio entirely, forever',
          ],
          right: 1,
          why: 'The totals and your method are what matter. Names and private details belong to the people, so remove them or ask permission to keep them.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words, as for an interviewer, what your project was, what you did and what happened.',
          look: ['change', 'group', 'checked', 'result', 'percent', 'fixed'],
          model: 'I told a group of members about a schedule change. I wrote the announcement and FAQ, sent them by two channels, then asked five people three questions. Sixty-seven percent were right, so I fixed the weak part, and a second check showed 93 percent.',
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé line, one sentence of 15 to 35 words, for the club project: you planned, wrote and tested a schedule-change message for an 11-member club, and recall rose from 67 to 93 percent after you fixed the weak part. Start with an action verb.',
          starter: 'Responsible for helping with communication for a club and doing various tasks.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 35 words', words: [15, 35] },
            { name: 'Starts with an action verb', uses: '^(Wrote|Planned|Designed|Led|Created|Tested|Built|Raised|Improved|Developed|Organized|Drafted)\\b', flags: '' },
            { name: 'Gives the group size (11)', uses: '\\b11\\b', flags: '' },
            { name: 'Gives the result numbers (67 and 93)', uses: '67[\\s\\S]*93', flags: '' },
            { name: 'No empty phrases', lacks: 'responsible for|helped with|various|duties included|team player|hard-working', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Planned, Wrote or Tested, then say what you did and for whom.',
            'End with the result: recall up from 67 to 93 percent. Keep it to one sentence.',
          ],
          solution: 'Planned, wrote and tested a schedule-change message for an 11-member club, raising recall of the new date and contact from 67 to 93 percent in two checks of five members.',
          review: 'Is it one sentence that starts with an action verb, names the group size, gives both numbers for the result, and avoids empty phrases?',
          after: 'One line, with a verb and a result. That is what a recruiter reads in six seconds.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Where to go next: COMM 302 builds on this with news releases and campaigns, and JOUR 301 turns messages into stories. The project is yours to keep.',
      },
      { say: 'Keep the folder. In a year you can add a second project, a bigger group or a different channel, and show how you grew.' },
      { say: 'You have now planned, sent, measured and improved a real message. That cycle is the work of an organizational communicator, at any scale.' },
    ],
    recap: [
      'A one-page summary has the situation, what you did, the result with before and after numbers, and what you would change.',
      'A résumé line starts with a verb, says what you did and ends with a measured result. Keep it true to its size.',
      'Tell the project in about sixty seconds: situation, action, result, lesson.',
      'Remove names and private details, or get permission, before you show a project that involved other people.',
    ],
    words: [
      { term: 'case summary', means: 'a one-page account of a project: the situation, what you did, the result and what you would change' },
      { term: 'action verb', means: 'a strong first word for a résumé line, such as wrote, planned or tested' },
      { term: 'percentage points', means: 'the difference between two percents, found by subtracting them' },
      { term: 'portfolio', means: 'a collection of your work that you show to employers or schools' },
    ],
    homework: {
      deed: 'Finish your project: one-page summary, résumé line and interview answer',
      how: '1. Write a one-page summary: the situation, what you did, the result with your before and after numbers, and what you would change. 2. Write one résumé line that starts with a verb and ends with a measured result. 3. Write and say aloud a 60-second interview answer: situation, action, result, lesson. 4. Remove names and private details from anything you will show. 5. Save the page, the line and your messages in one folder. Show the page to one person and ask for a reaction.',
    },
  },
];

export const EXAM = [
  {
    ask: "A line cook tells his manager that the walk-in cooler is warm. Which direction does this message travel?",
    replies: [
      "Upward",
      "Horizontal",
      "Downward",
      "Diagonal",
    ],
    right: 0,
    why: "The cook is lower on the chart and the message goes to someone above. Upward messages are how leaders learn about problems early.",
  },
  {
    ask: "A team grows from 5 people to 10. About how do the two-person links change?",
    replies: [
      "They double, from 10 to 20",
      "They rise from 10 to 45",
      "They stay at 10",
      "They rise from 10 to 100",
    ],
    right: 1,
    why: "Links = n × (n − 1) ÷ 2. For 5 people that is 10, and for 10 people it is 45. Links grow much faster than headcount.",
  },
  {
    ask: "Staff are told, \"We are sending a message to everyone through the grapevine.\" What is wrong with that idea?",
    replies: [
      "The grapevine is formal, so it is too slow",
      "The grapevine only carries upward news",
      "The grapevine is informal and uncontrolled, so details change",
      "Nothing is wrong; it is the most accurate channel",
    ],
    right: 2,
    why: "The grapevine is fast but informal. It carries feeling and gist, and the details change as it spreads, so important facts belong in writing too.",
  },
  {
    ask: "A company’s lobby says \"People first.\" Employees notice that leaders praise those who skip breaks to hit goals. At which level of culture does the true message lie?",
    replies: [
      "Artifacts, the lobby sign",
      "Espoused values, the slogan",
      "The logo",
      "Basic assumptions, shown by what is rewarded",
    ],
    right: 3,
    why: "Basic assumptions are what people really act on, and rewards reveal them. The sign and slogan show only what the group says.",
  },
  {
    ask: "A manager announces a move to a new office. Which line best answers what staff want to know most at the start?",
    replies: [
      "We are thrilled by this transformative step.",
      "On June 2 our team moves to the third floor of the new building. Desks stay in the same groups.",
      "Please be patient during this time.",
      "Details to follow, as we continue to grow.",
    ],
    right: 1,
    why: "It states what, when and what stays the same, which are the first things people ask. The others offer feeling and no facts.",
  },
  {
    ask: "Which reply best answers a customer whose order arrived late and who says the delay cost her a gift?",
    replies: [
      "Per our policy, delivery dates are estimates.",
      "We are sorry if you were upset by this.",
      "I am sorry. It cost you the gift. I refunded the shipping today and will write again in two days.",
      "Thank you for contacting us. Your feedback is valued.",
    ],
    right: 2,
    why: "It acknowledges the problem, apologizes plainly, acts and gives a time. The others cite policy, offer a non-apology or say nothing.",
  },
  {
    ask: "A complaint log shows 40 of 100 complaints are about a confusing return form. What is the best use of this information?",
    replies: [
      "Answer each complaint and keep the form as is",
      "Hire more customer service staff",
      "Ignore it; the other 60 are the real problem",
      "Rewrite the form, since one fix could remove 40 percent of the complaints",
    ],
    right: 3,
    why: "A pattern points to one cause. Fixing the form once is more effective than answering the same complaint forty times.",
  },
  {
    ask: "Within the first hour of a crisis, which order of priorities is best?",
    replies: [
      "Protect people, confirm facts, and tell the people who must hear it",
      "Protect the brand, then protect people, then confirm facts",
      "Confirm facts, then protect the brand, then tell people",
      "Wait, deny, then answer questions",
    ],
    right: 0,
    why: "People come first. Confirmed facts keep the message true, and those affected should hear it directly and early.",
  },
  {
    ask: "A reporter asks about the cause of a factory fire. Your team does not know yet. What do you say?",
    replies: [
      "No comment",
      "It was probably a wiring fault",
      "We do not yet know the cause. The fire crews are investigating, and we will update at 5 PM.",
      "It had nothing to do with us",
    ],
    right: 2,
    why: "It admits the unknown, points to the people who will find out and promises an update. A guess can be wrong and \"no comment\" sounds like hiding.",
  },
  {
    ask: "A company’s own error exposed customer data. Which sentence is the strongest apology?",
    replies: [
      "Mistakes were made.",
      "We regret that some customers may have felt concerned.",
      "An issue occurred that is being investigated.",
      "We are sorry. We exposed your data, and here is what we have done to fix it.",
    ],
    right: 3,
    why: "It owns the fault with \"we,\" says what happened and what is being done. The others hide the actor or avoid blame.",
  },
  {
    ask: 'In a traced week, 12 of 30 messages passed through one person and took three days; direct messages took an hour. What is the best finding to report?',
    replies: [
      'That person is slow and should be replaced',
      'Communication is poor and morale is low',
      '12 of 30 messages, 40 percent, wait in one place, so the route is the cause',
      'The team should send fewer messages',
    ],
    right: 2,
    why: 'It gives the count and the share, and puts the cause in the route, not the person. A finding like this can be fixed and measured again.',
  },
  {
    ask: 'A worker asks, "Will this change my pay?" You do not yet know. Which reply is best?',
    replies: [
      '"I don’t know yet. Pay is set by payroll, and I will tell you by Friday what I learn."',
      '"No, your pay will not change."',
      '"Don’t worry about it."',
      '"That is not my department."',
    ],
    right: 0,
    why: 'It admits the gap, names who decides and gives a date. A promise you cannot keep, a brush-off or a dodge all damage trust.',
  },
  {
    ask: 'A shop logged 120 complaints in 5 categories: 48, 30, 24, 12 and 6. How many categories, from the largest, does it take to reach at least 80 percent?',
    replies: [
      'Two, at 65 percent',
      'Three, at 85 percent',
      'Four, at 95 percent',
      'All five',
    ],
    right: 1,
    why: '80 percent of 120 is 96. 48 + 30 = 78 is not enough. Adding 24 gives 102, which is 85 percent. So three categories are the vital few.',
  },
  {
    ask: 'You promised a crisis update by 7 PM, and at 6:45 you still have no new facts. What should you do?',
    replies: [
      'Skip the update until you have news',
      'Post that the problem is solved to calm people',
      'Say nothing, since nothing has changed',
      'Post at 7 saying what you have done, that nothing new is confirmed, and when the next update is',
    ],
    right: 3,
    why: 'A promised time is a contract. A short, honest update that names the next time keeps trust. Silence and false comfort both lose it.',
  },
  {
    ask: 'A company launches a new system on the 1st. Which rollout order is best?',
    replies: [
      'Email everyone, then brief managers an hour later',
      'Post on the intranet and wait for questions',
      'Brief managers first with a kit, then managers tell their teams, with the written notice the same day',
      'Tell the public first, then staff',
    ],
    right: 2,
    why: 'Staff will ask their managers at once, so managers need the answers first. Hearing it from the manager, with the written copy the same day, carries trust.',
  },
  {
    ask: 'A change launches October 20. The public notice must go out two weeks (14 days) before. What date does the notice go out?',
    replies: [
      'October 6',
      'October 13',
      'September 29',
      'October 14',
    ],
    right: 0,
    why: 'Count back 14 days from October 20: October 6. A date from working backward is more reliable than a date picked by feel.',
  },
  {
    ask: '30 people were sent a survey. 24 answered, and 12 of those answered favorably. What is the favorable share of those who answered?',
    replies: [
      '40 percent',
      '80 percent',
      '12 percent',
      '50 percent',
    ],
    right: 3,
    why: 'Divide the favorable answers by the answers received: 12 ÷ 24 = 50 percent. 80 percent is the response rate, and 40 percent wrongly divides by everyone asked.',
  },
  {
    ask: 'You want to know whether your announcement worked. Which check question is the best?',
    replies: [
      'Did you read my message?',
      'What day and time is the next meeting, and who do you ask if you cannot make it?',
      'Wasn’t the message clear?',
      'Do you like the new time?',
    ],
    right: 1,
    why: 'It asks for the facts the person must use. Yes or no questions and leading questions get polite agreement and not real understanding.',
  },
  {
    ask: 'Which résumé line is strongest for a communication project?',
    replies: [
      'Responsible for announcements',
      'Helped with communication for a club',
      'Planned and tested a schedule-change message for an 11-member club, raising recall from 67 to 93 percent',
      'Excellent communicator and team player',
    ],
    right: 2,
    why: 'It starts with verbs, says what was done and ends with a measured result. The others claim qualities or duties and show nothing.',
  },
  {
    ask: 'After a service outage, which sentence belongs in a blameless review?',
    replies: [
      'The engineer on duty should have noticed sooner.',
      'The release checklist had no payment test, so the fault reached customers. Add one. Owner: Priya, by March 3.',
      'Someone was careless.',
      'We need to communicate better.',
    ],
    right: 1,
    why: 'It names a gap in the process and gives a change with an owner and a date. Sentences about a person or a vague wish cannot be fixed or checked.',
  },
];
