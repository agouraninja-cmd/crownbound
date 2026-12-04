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
];
