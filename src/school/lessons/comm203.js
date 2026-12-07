// COMM 203 — Persuasion & Rhetoric. Professor Priya Venkataraman, the Speaking Hall (the
// Herald House). Aristotle’s three appeals, building an honest argument (claim, evidence,
// reasoning, the other side), fallacies and spin, and a persuasive speech from start to
// finish (Monroe’s motivated sequence). Its stations: 0 the demonstration table, 1 the
// lectern, 2 the listeners’ seats. The people: Wen and Fatima. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm203-1',
    title: 'Ethos, pathos and logos',
    minutes: 12,
    goals: [
      'Explain ethos, pathos and logos with an example of each',
      'Tell which appeal a sentence of persuasion is leaning on',
      'Use the three together, honestly, in a short appeal',
    ],
    steps: [
      {
        say: 'Welcome. Persuasion is how people move other people: a sales pitch, a campaign, a request to your boss. Today we start with the oldest map of it.',
        board: {
          title: 'COMM 203 · Lesson 1: The three appeals',
          lines: [
            'Ethos: why the listener should trust you',
            'Pathos: what the listener feels',
            'Logos: what the listener can reason out',
            'Persuasion usually blends all three',
          ],
        },
      },
      { say: 'The map is from Aristotle, a Greek thinker of the fourth century BCE. In his book on rhetoric he named three ways a speaker can persuade.' },
      {
        say: 'First, ethos. It is credibility: why should I believe you? Aristotle pointed to good sense, good character and goodwill toward the listener.',
        board: {
          title: 'Ethos: credibility',
          lines: [
            'Competence: you know your subject',
            'Character: you are honest and fair',
            'Goodwill: you care about the listener',
            '“I’ve coached youth soccer for ten years…”',
          ],
        },
      },
      { say: 'Ethos is built before you speak and while you speak. Being prepared and citing sources both build it.' },
      { say: 'So does admitting what you do not know. And one caught lie wrecks it, so check your facts before you say them.' },
      {
        say: 'Second, pathos. It is emotion. A story about one child at a crowded clinic can move a room in a way a table of numbers cannot.',
        board: {
          title: 'Pathos: feeling',
          lines: [
            'Stories, pictures and vivid details',
            'Values the listener holds: fairness, safety, pride',
            'Fear, hope, anger, belonging',
            'Honest when the feeling fits the facts',
          ],
        },
      },
      { say: 'Emotion is not a trick. People decide with feeling and justify with reasons. The question is whether the feeling you raise is true and fits the facts.' },
      {
        say: 'Third, logos. It is logic and evidence: claims, data, examples, and reasoning that connects them.',
        board: {
          title: 'Logos: reasoning',
          lines: [
            'A clear claim and the reasons for it',
            'Facts, statistics, examples, expert sources',
            '“Because… therefore…” steps that follow',
            '“Sleep under six hours raises accident risk.”',
          ],
        },
      },
      {
        check: {
          ask: 'A speaker begins, “As a nurse for fifteen years, I have seen what happens when…” Which appeal is she using first?',
          replies: [
            'Ethos, she is showing her experience and credibility',
            'Pathos, she is raising an emotion',
            'Logos, she is giving a statistic',
          ],
          right: 0,
          why: 'Naming her fifteen years as a nurse tells listeners why to trust her on this subject. That is ethos. The emotion and the numbers, if they come, are other appeals.',
        },
      },
      { say: 'Real persuasion blends them. Lincoln’s Gettysburg Address is under three hundred words, and yet it is credible, moving and reasoned at once.' },
      {
        check: {
          ask: 'A charity ad shows one hungry child, then says, “Ten dollars gives a week of meals.” What is the best description?',
          replies: [
            'Only pathos, since there is a child',
            'Pathos with the logos of a clear cost and result',
            'Only ethos, since charities are trusted',
          ],
          right: 1,
          why: 'The child is the emotional pull, and the ten-dollar offer gives a concrete, checkable reason to act. Strong appeals pair feeling with a reason.',
        },
      },
      { say: 'Mix by audience. Engineers will want logos. A grieving family needs goodwill and feeling first. Know who is listening, as in COMM 101.' },
      { say: 'Appeals can also be misused. Fake credentials, panic with no basis, and made-up numbers all use the same three tools dishonestly.' },
      { say: 'A fair test: if the listener knew everything you know, would they still feel and decide the same way? If yes, the appeal is honest.' },
      {
        lab: {
          title: 'Sort the appeals',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four ad lines. Let’s sort the appeal each one leans on.',
          steps: [
            {
              do: 'Read the first card',
              see: 'It reads: “Recommended by 9 out of 10 dentists surveyed.” You notice it borrows the authority of experts, and gives a number.',
            },
            {
              do: 'Name its main appeal',
              ask: 'The card leans mostly on which appeal?',
              replies: ['Ethos, through experts’ authority', 'Pathos, through fear', 'None of the three'],
              right: 0,
              why: 'Citing experts leans on credibility. The number is a bit of logos, but the heart of the line is borrowed authority.',
            },
            {
              do: 'Read the second card',
              see: 'It reads: “Don’t let another winter pass in the cold. Your family deserves to be warm.” A photograph shows a child in a blanket.',
            },
            {
              do: 'Name its main appeal',
              ask: 'This card leans mostly on which appeal?',
              replies: ['Logos, through numbers', 'Pathos, through feeling and family', 'Ethos, through a degree'],
              right: 1,
              why: 'The picture, the word “deserves” and the thought of a family’s comfort all work on feeling. There is no evidence in it, which is typical of a purely emotional ad.',
            },
            {
              do: 'Fix a weak card',
              see: 'The third card says only “Buy now!” You add a reason, “It cuts your heating bill by 20% according to the maker’s lab test,” and notice you are now giving the listener something to check.',
            },
          ],
          record: 'In your own words: which appeal moves you most in ads, and which do you trust least?',
          after: 'Now you can see the machinery. That also makes you harder to fool.',
        },
      },
      {
        explain: {
          ask: 'Explain ethos, pathos and logos in your own words, with one example of each.',
          look: ['credibility', 'emotion', 'logic', 'evidence', 'trust'],
          model: 'Ethos is credibility: why to trust the speaker, such as experience or honesty. Pathos is emotion, as when a story about one child moves people. Logos is reasoning and evidence, like a statistic with a clear conclusion.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Use all three in a short appeal',
          kind: 'write',
          prompt: 'Write a short appeal asking classmates to join a weekly study group. Include your credibility (ethos), a feeling or small story (pathos), and one fact or reason (logos).',
          starter: 'You should come to the study group. It is good for you and everyone should do it.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Ethos: say who you are or what you have done (“I raised…”, “I’ve…”)', uses: '\\bI (have|am|was|ran|led|got|took|went|made|did|taught|built|wrote|won|read|gave|kept|found|saw|felt|(?!need\\b|feed\\b)[a-z]+ed)\\b|\\bI[’\']ve\\b|\\bI[’\']m\\b|\\bmy [a-z]+ years?\\b', flags: 'i' },
            { name: 'Pathos: a feeling or a small scene', uses: 'feel|worried|stress|proud|relief|remember|imagine|nervous|tired|afraid|lonely|confident', flags: 'i' },
            { name: 'Logos: a reason or a number', uses: 'because|so that|therefore|\\d', flags: 'i' },
            { name: 'Asks for something clear (join, come, sign)', uses: 'join|come|sign|bring|show up', flags: 'i' },
          ],
          hints: [
            'Start with who you are: “Last semester I raised my statistics grade from a C to a B.”',
            'Add a feeling, then a reason, then the ask: “I remember how stressed I felt… because explaining a problem out loud shows what you missed. Join us Tuesday at 6.”',
          ],
          solution: 'Last semester I raised my statistics grade from a C to a B by studying with others. I remember how stressed I felt before every exam. Explaining a problem out loud shows what you missed, so a group catches mistakes early. Join us Tuesday at 6 in the library, and bring one hard question.',
          review: 'Does the appeal show the writer’s credibility, include a real feeling or small scene, give a concrete reason, and end with a clear ask? The three should work together, without sounding like a list.',
          after: 'Read it aloud. A short, honest appeal like that beats a long lecture.',
        },
      },
    ],
    recap: [
      'Ethos is credibility, pathos is emotion, and logos is logic and evidence. Aristotle named them in the fourth century BCE.',
      'Strong persuasion blends all three and fits them to the audience.',
      'Emotion is fair when it is true and fits the facts. A feeling with no reason, or a reason with no feeling, is weaker.',
      'Knowing the three appeals also helps you see how ads and speeches work on you.',
    ],
    words: [
      { term: 'rhetoric', means: 'the art of using language to persuade or inform effectively' },
      { term: 'ethos', means: 'the appeal to credibility and character' },
      { term: 'pathos', means: 'the appeal to emotion and values' },
      { term: 'logos', means: 'the appeal to logic, reasons and evidence' },
      { term: 'credibility', means: 'how believable a speaker seems to listeners' },
    ],
    homework: {
      deed: 'Find an ad and label its appeals',
      how: 'Pick one real ad, video or speech of about a minute. Write down the exact lines or images that use ethos, pathos and logos. Then decide which appeal does most of the work, and whether you think it is used fairly. Keep a short note of what you would change to make it more honest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm203-2',
    title: 'Building a persuasive argument',
    minutes: 13,
    goals: [
      'Build an argument from a claim, reasons and evidence',
      'Choose the kind of claim and fit it to the audience',
      'Answer the other side instead of ignoring it',
    ],
    steps: [
      {
        say: 'Last time we named the appeals. Now we build something with them: an argument. An argument here means reasons, not a shouting match.',
        board: {
          title: 'COMM 203 · Lesson 2: Building an argument',
          lines: [
            'Claim: what you want accepted',
            'Reasons: why it should be accepted',
            'Evidence: what supports each reason',
            'The other side, answered fairly',
          ],
        },
      },
      {
        say: 'Start with the claim. A claim is a statement someone could disagree with. “Cats exist” is not in dispute. “The school should start later” is a claim.',
        board: {
          title: 'Three kinds of claim',
          lines: [
            'Fact: is it true? “Teens sleep less on school nights.”',
            'Value: good or bad? “Sleep matters more than first period.”',
            'Policy: what should we do? “Start school at 8:30.”',
          ],
        },
      },
      { say: 'Knowing which kind you are making tells you what to prove. A policy claim needs a problem, a plan that works and a plan that is worth its costs.' },
      {
        check: {
          ask: 'Which is a policy claim?',
          replies: [
            'Our library is open 60 hours a week',
            'Reading is more valuable than television',
            'Our library should open on Sundays',
          ],
          right: 2,
          why: 'A policy claim says what should be done, with “should” or “ought to”. The first is a fact and the second a judgment of value.',
        },
      },
      {
        say: 'Next, reasons and evidence. A reason answers “why?” Evidence answers “how do you know?” Every reason needs both.',
        board: {
          title: 'Claim → reason → evidence',
          lines: [
            'Claim: The library should open on Sundays.',
            'Reason: Students need quiet study time on weekends.',
            'Evidence: a count of Sunday students at the cafe, a survey',
          ],
        },
      },
      { say: 'Good evidence is specific, recent and from a source the audience trusts. “Many students” is weak. “140 of 200 surveyed” is stronger.' },
      { say: 'But keep your claims honest. Report the number you actually have, and say how you got it.' },
      { say: 'Do not stretch it. One stretched number can cost you the whole speech.' },
      {
        say: 'Between reason and claim there is a bridge: the unstated assumption that the reason matters. The philosopher Stephen Toulmin called it the warrant.',
        board: {
          title: 'The warrant',
          lines: [
            'Reason: Sunday study time helps students’ grades.',
            'Warrant: Helping grades is worth the library’s costs.',
            'If the audience does not accept the warrant, say it',
          ],
        },
      },
      { say: 'Evidence does not speak for itself. Tell the audience what it means: “140 of 200 is 70 percent, seven in every ten students.”' },
      {
        check: {
          ask: 'A speaker claims a park needs more benches, because “45 seniors use it daily.” What unstated assumption must the audience accept?',
          replies: [
            'Seniors who use the park need somewhere to sit',
            'Benches are made of wood',
            'The park is close to a bus stop',
          ],
          right: 0,
          why: 'The bridge from “seniors use it” to “more benches” is that seniors need seats. If the audience does not accept that, the speaker must support it.',
        },
      },
      { say: 'Now the other side. A one-sided argument works only on people who agree. Name the best objection, the counterargument, then give your rebuttal.' },
      {
        say: 'Here is the pattern. State the objection in words its supporters would accept, then respond with evidence or a better plan.',
        board: {
          title: 'Answering the other side',
          lines: [
            'Objection: “Sunday staffing costs too much.”',
            'Response: “Student volunteers cover it; cost is $0.”',
            'Concede what is true. Rebut what is not.',
          ],
        },
      },
      { say: 'Conceding a fair point builds ethos. The audience thinks, “She sees the whole picture,” and trusts the rest of what she says.' },
      {
        lab: {
          title: 'Assemble an argument',
          at: 0,
          intro: 'Back to the demonstration table. There are six cards on it, shuffled. They belong to one argument, and we will lay them out in order.',
          steps: [
            {
              do: 'Read the six cards',
              see: 'One names a claim: “The city should add a bike lane on Elm Street.” The others hold reasons, evidence, an objection and a reply. A seventh card says, “Bikes are fun,” and looks out of place.',
            },
            {
              do: 'Find the claim',
              ask: 'Which card should come first, as the claim?',
              replies: [
                'The city should add a bike lane on Elm Street',
                'Bikes are fun',
                'A survey found 62 riders a day on Elm Street',
              ],
              right: 0,
              why: 'The claim is the point of the whole argument. Evidence and reasons come after it, so listeners know what they are being asked to accept.',
            },
            {
              do: 'Place the evidence',
              see: 'You put “62 riders a day, no lane, and three crashes last year” under the reason “Riders on Elm are at risk.” The evidence now sits right under the reason it supports.',
            },
            {
              do: 'Answer the objection',
              ask: 'The objection says, “A lane costs too much.” Which reply is best?',
              replies: [
                'Cost is not important',
                'Painted lanes cost far less than a new road, and the city already has the funds',
                'People who disagree are against safety',
              ],
              right: 1,
              why: 'A good reply meets the objection head-on with a fact. Calling the objection unimportant dismisses it, and attacking critics is a fallacy we meet next lesson.',
            },
          ],
          record: 'In your own words: what makes an argument feel solid to you, and what makes you stop trusting it?',
          after: 'Claim, reason, evidence, answer: that skeleton works for a speech, an essay or a request to your boss.',
        },
      },
      {
        note: {
          prompt: 'Choose a claim you care about. Write the claim, one reason, one piece of evidence, and the best objection you can think of.',
          example: 'Claim: Our club should meet twice a month. Reason: attendance drops when gaps are long. Evidence: attendance count. Objection: scheduling conflicts.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a short argument',
          kind: 'write',
          prompt: 'Write one paragraph that makes a policy claim about something in your life (a school, a job or a club). Include a reason, a specific piece of evidence, and one objection with a reply.',
          starter: 'Our school should have better food. Everyone knows the food is bad and it should be fixed.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Makes a policy claim (should, ought, must)', uses: '\\b(should|ought to|must|needs? to)\\b', flags: 'i' },
            { name: 'Gives a reason (because, since, so that)', uses: 'because|since|so that|therefore', flags: 'i' },
            { name: 'Includes a specific number as evidence', uses: '\\d', flags: '' },
            { name: 'Names an objection (some worry, critics, however, although)', uses: 'some( people)? (may |might )?(say|worry|argue|think|object|fear)|others (say|worry|argue)|critics|opponents|skeptics|however|although|even though|concern|objection', flags: 'i' },
          ],
          hints: [
            'Open with your claim, then give a reason with “because”.',
            'Add one number from a survey, a count or a cost, then “Some worry that… but…” to answer the other side.',
          ],
          solution: 'Our school should open the gym at 6 a.m. on weekdays. Many students work out before class, but only the pool is open, because the gym does not open until 8. In a survey of 90 students, 54 said they would use it before school. Some worry about staff costs, but two student monitors already volunteer for the pool, so the cost is close to zero.',
          review: 'Does the paragraph make a clear policy claim, give a reason, use one real-sounding piece of evidence, and answer one objection fairly? Check that it does not overstate its evidence.',
          after: 'That is a complete miniature argument. Everything we do next builds on it.',
        },
      },
    ],
    recap: [
      'An argument is a claim backed by reasons, and each reason by evidence. Claims can be of fact, value or policy.',
      'Evidence should be specific, recent and from a source the audience trusts. Report only what you really have.',
      'The warrant is the unspoken bridge from your reason to your claim. State it when the audience may not share it.',
      'Answer the strongest objection fairly. Conceding what is true builds trust.',
    ],
    words: [
      { term: 'claim', means: 'a statement you want the audience to accept' },
      { term: 'evidence', means: 'facts, examples, data or testimony that support a reason' },
      { term: 'warrant', means: 'the assumption that connects a reason to a claim' },
      { term: 'counterargument', means: 'the best objection from the other side' },
      { term: 'rebuttal', means: 'your reply to an objection' },
      { term: 'concede', means: 'to admit a fair point from the other side' },
    ],
    homework: {
      deed: 'Write a one-page argument with an objection and reply',
      how: 'Choose a real policy you would like changed: at school, work or home. Write one page with your claim, two reasons with specific evidence each, and the best objection with your reply. Look up at least one number from a source you can name. Read it to someone who disagrees and note which part they challenged.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm203-3',
    title: 'Spotting fallacies and spin',
    minutes: 13,
    goals: [
      'Name eight common fallacies and spot them in a sentence',
      'Read statistics and wording for spin, such as relative versus absolute change',
      'Respond to a fallacy without using one yourself',
    ],
    steps: [
      {
        say: 'Today you learn to catch bad arguments, in others and in yourself. A fallacy is a flaw in reasoning that can still sound convincing.',
        board: {
          title: 'COMM 203 · Lesson 3: Fallacies and spin',
          lines: [
            'A fallacy is a trick of reasoning that feels right',
            'Eight common ones, with names',
            'How numbers and words can be spun',
            'Responding without a fallacy of your own',
          ],
        },
      },
      { say: 'Why learn the names? A name lets you say what is wrong in four words, instead of feeling something is off and being unable to say it.' },
      {
        say: 'Here are the first three. They all go after something other than the actual point.',
        board: {
          title: 'Attacking the wrong target',
          lines: [
            'Ad hominem: attack the person, not the argument',
            'Straw man: twist their view, then knock that down',
            'Red herring: change the subject to something else',
          ],
        },
      },
      { say: 'A straw man: “We should lower the speed limit near schools.” Reply: “So you want everyone crawling at ten miles an hour?” Nobody said that.' },
      {
        check: {
          ask: '“You cannot trust his budget plan. He failed his accounting class.” What is this?',
          replies: [
            'A straw man',
            'A red herring',
            'An ad hominem, attacking the person rather than the plan',
          ],
          right: 2,
          why: 'The plan might be sound or unsound whatever his grades were. The attack is aimed at the man, not the numbers. Check the plan itself.',
        },
      },
      {
        say: 'The next three are mistakes in the reasoning itself.',
        board: {
          title: 'Faulty reasoning',
          lines: [
            'False dilemma: only two choices when more exist',
            'Slippery slope: one step must lead to disaster',
            'Hasty generalization: a few cases stand for all',
          ],
        },
      },
      { say: '“Either we ban phones or students will never learn.” That is a false dilemma. There are middle options: limits in class, phone lockers, class rules.' },
      { say: 'A hasty generalization is “My two roommates are messy, so college students are messy.” Two cases are a story, not a sample.' },
      {
        say: 'Two more you will meet often: correlation is not causation, and the appeal to popularity.',
        board: {
          title: 'More fallacies',
          lines: [
            'Post hoc: B followed A, so A caused B',
            'Correlation: two things rise together',
            '  Ice cream sales and drownings both rise in summer',
            'Bandwagon: everyone does it, so it must be right',
          ],
        },
      },
      {
        check: {
          ask: 'A shop owner says, “Sales rose after I put up a new sign, so the sign worked.” What should you ask?',
          replies: [
            'What else changed that month, such as the season or a sale?',
            'Is the owner a nice person?',
            'How many people like the color of the sign?',
          ],
          right: 0,
          why: 'Sales may have risen for other reasons, such as holidays or weather. “After” does not prove “because”. Looking for other causes is the cure for post hoc.',
        },
      },
      {
        say: 'Spin is subtler. It uses true facts framed to mislead. A favorite is relative versus absolute change.',
        board: {
          title: 'Relative versus absolute',
          lines: [
            'Risk rises from 2 in 1,000 to 3 in 1,000',
            'Relative change: (3 − 2) ÷ 2 = 50% increase',
            'Absolute change: 1 in 1,000, or 0.1 points',
            'Both are true. Ask which one you are being told.',
          ],
        },
      },
      {
        solve: {
          title: 'The scary headline',
          prompt: 'A headline says, “Rate of a rare condition jumps!” The rate went from 4 in 10,000 people to 6 in 10,000. By what percent did it rise in relative terms?',
          answer: 50,
          unit: 'percent',
          hints: [
            'Relative change = (new − old) ÷ old.',
            '(6 − 4) ÷ 4 = 0.5. Turn that into a percent.',
          ],
          solution: 'Change = 6 − 4 = 2. Relative change = 2 ÷ 4 = 0.50, or 50%. In absolute terms it rose just 2 in 10,000, or 0.02 percentage points.',
          after: '“Jumps 50%” and “rises 2 in 10,000” describe the same fact. Reading both is how you spot spin.',
        },
      },
      { say: 'Words can be spun too. “Tax relief” sounds like a rescue, “death tax” sounds like a crime. Loaded words try to settle the question before you think.' },
      { say: 'Watch for cherry-picking too: showing only the data that fits. Ask what was left out, and what the whole range looks like.' },
      { say: 'A caution: spotting a fallacy does not prove the other side wrong. A claim can be true though the argument is poor.' },
      {
        lab: {
          title: 'Spot the fallacy',
          at: 2,
          intro: 'Take a seat with the listeners. Four speakers will each say one line. Your job is to name what is wrong with it.',
          steps: [
            {
              do: 'Hear speaker one',
              see: 'The speaker says, “My neighbor’s dog bit someone, so that breed is dangerous.” The room murmurs.',
            },
            {
              do: 'Name the fallacy',
              ask: 'Which fallacy is it?',
              replies: ['Hasty generalization', 'Slippery slope', 'Red herring'],
              right: 0,
              why: 'One dog stands for a whole breed. A fair conclusion needs a large, representative sample, such as bite statistics across many dogs.',
            },
            {
              do: 'Hear speaker two',
              see: 'The speaker says, “If we let students retake one quiz, soon nobody will study and the school will collapse.” Fatima raises an eyebrow.',
            },
            {
              do: 'Name the fallacy',
              ask: 'Which fallacy is it?',
              replies: ['Ad hominem', 'Slippery slope', 'False dilemma'],
              right: 1,
              why: 'It leaps from one small step to total collapse with no evidence for the links. A fair reply asks how likely each step really is.',
            },
            {
              do: 'Offer a fair reply',
              ask: 'How should you reply to speaker two without a fallacy of your own?',
              replies: [
                'Say speaker two is paranoid',
                'Ask what evidence shows retakes lead students to stop studying',
                'Agree, to keep the peace',
              ],
              right: 1,
              why: 'Asking for evidence for the weak link attacks the reasoning, not the person. Calling someone paranoid is an ad hominem of your own.',
            },
          ],
          record: 'In your own words: which fallacy do you most often hear in your own life, and where?',
          after: 'Now you can name them. Use the names kindly. They are for sharpening ideas, not winning fights.',
        },
      },
      {
        note: {
          prompt: 'Write down one fallacy you have heard recently, who said it, and a fair way to reply.',
          example: 'Straw man: a friend said I wanted to “ban all cars”. A fair reply: “I said only that downtown needs fewer.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fallacies are flawed reasoning that still sounds convincing, such as ad hominem, straw man, false dilemma and post hoc.',
      'Correlation is not causation. Ask what else could explain it.',
      'Spin uses true facts framed to mislead: relative versus absolute change, loaded words, cherry-picked data.',
      'Name the flaw, ask for better reasons, and never answer a fallacy with one of your own.',
    ],
    words: [
      { term: 'fallacy', means: 'a flaw in reasoning that can still seem convincing' },
      { term: 'ad hominem', means: 'attacking the person instead of the argument' },
      { term: 'straw man', means: 'misrepresenting a view so it is easy to knock down' },
      { term: 'false dilemma', means: 'presenting two choices when more exist' },
      { term: 'post hoc', means: 'assuming that because B followed A, A caused B' },
      { term: 'spin', means: 'framing true facts to push a particular impression' },
    ],
    homework: {
      deed: 'Collect three fallacies or bits of spin from real media',
      how: 'Over a day or two, watch the news, social media or ads. Write down three examples of a fallacy or spin: the exact words, the name of the flaw, and what a fair version would say. For any number, work out the absolute as well as the relative change. Try to find one example from a side you agree with.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm203-4',
    title: 'A persuasive speech, start to finish',
    minutes: 14,
    goals: [
      'Plan a persuasive speech with a proven five-step pattern',
      'Time each part to fit the talk',
      'Close with one clear, doable call to action',
    ],
    steps: [
      {
        say: 'This is the lesson where it all comes together. We take a topic and build a persuasive speech, from first line to the ask.',
        board: {
          title: 'COMM 203 · Lesson 4: The whole speech',
          lines: [
            'A five-step pattern for persuasion',
            'Time each part to fit the clock',
            'Handle objections and be honest',
            'End with one clear call to action',
          ],
        },
      },
      {
        say: 'We will use a pattern called the motivated sequence. A speech teacher named Alan Monroe developed it in the 1930s, and it is still taught today.',
        board: {
          title: 'Monroe’s motivated sequence',
          lines: [
            '1. Attention: grab it and lead to your subject',
            '2. Need: show the problem and why it matters to them',
            '3. Satisfaction: present your solution',
            '4. Visualization: show life with and without it',
            '5. Action: say exactly what to do next',
          ],
        },
      },
      { say: 'Notice the order. First you win attention, then you create the need, and only then do you offer your plan. A solution before a problem is just noise.' },
      {
        say: 'Step one, attention. A short story, a surprising fact or a question can do it. It must lead straight to your subject.',
        board: {
          title: 'Example: sleep and school start times',
          lines: [
            'Attention: “At 6:15 this morning, I stared at my alarm.”',
            'Need: Most teens get less sleep than doctors advise.',
            'Satisfaction: Start school at 8:30.',
          ],
        },
      },
      { say: 'Step two, need. Show the problem is real, serious and touches this audience. Use evidence and one human detail. Do not drown them in numbers.' },
      { say: 'Pick one need, not five. A persuasive speech with one clear problem and one clear fix is easier to remember and to act on.' },
      { say: 'Step three, satisfaction. Present your solution and show it will work. Keep it simple and compare it to other options.' },
      {
        check: {
          ask: 'A speaker starts with the solution, “We need a new parking garage,” before saying anything about parking problems. What is missing first?',
          replies: [
            'The visualization of a finished garage',
            'The need: why the audience should care about parking',
            'The call to action',
          ],
          right: 1,
          why: 'Without a felt problem, a solution has no pull. Attention and need come first. The garage is the satisfaction step, which comes third.',
        },
      },
      { say: 'Step four, visualization. Paint two pictures: life if nothing changes, and life if they act. Use concrete detail.' },
      { say: 'Step five, action. Tell them exactly what to do, small and doable: sign this form, email this person. Vague asks get vague results.' },
      {
        check: {
          ask: 'Which is the best call to action for a speech about blood donation?',
          replies: [
            'Everyone should try to help more',
            'Think about donating at some point',
            'Sign up at the table by the door for Thursday’s drive',
          ],
          right: 2,
          why: 'It names a clear action, a place and a date, and it is easy to do right now. Vague hopes like “try to help more” are almost never acted on.',
        },
      },
      {
        say: 'Timing is part of persuasion. A speech that runs long loses its audience. You learned the pace in COMM 101: about 130 words a minute.',
        board: {
          title: 'Plan the time',
          lines: [
            'Words = minutes × 130',
            'Attention 10%',
            'Need 30%  ·  Satisfaction 35%',
            'Visualization 15%  ·  Action 10%',
          ],
        },
      },
      { say: 'That split is my rule of thumb for planning, not part of Monroe’s pattern. Adjust it to your topic, but do budget the time.' },
      {
        solve: {
          title: 'How many words for the solution',
          prompt: 'Your persuasive speech is 5 minutes at 130 words a minute. If the satisfaction step gets 35% of the words, about how many words is that?',
          answer: 227.5,
          tolerance: 3,
          unit: 'words',
          hints: [
            'First find the total words: 5 × 130.',
            '650 × 0.35.',
          ],
          solution: 'Total = 5 × 130 = 650 words. Satisfaction = 0.35 × 650 = 227.5, so about 228 words. Plan around 65 words for attention, 195 for need, 98 for visualization and 65 for action.',
          after: 'Knowing the budget stops you from spending four minutes on the problem and thirty seconds on the plan.',
        },
      },
      { say: 'Anticipate objections and answer one in the satisfaction step. This is also where you cite your best evidence.' },
      { say: 'And stay honest. Persuasion that tricks people may win today, but it loses their trust tomorrow.' },
      {
        lab: {
          title: 'Deliver the speech',
          at: 1,
          intro: 'Take the lectern. You will run through a five-minute persuasive speech. Fatima is timing, and Wen is listening.',
          steps: [
            {
              do: 'Open with a story',
              see: 'You say, “At 6:15 this morning I stared at my alarm, and I did not want to stand up.” Wen smiles, because he knows that feeling. The room is with you.',
            },
            {
              do: 'State the need with one fact',
              see: 'You say that many teens sleep fewer hours than doctors advise, and that tired students struggle to focus. Fatima nods. The problem feels real, not preachy.',
            },
            {
              do: 'Choose your close',
              ask: 'Which close is strongest for the speech?',
              replies: [
                'So, that is all I have. Thanks, I guess.',
                'Picture 8:30 mornings. Sign the petition by the door, and we deliver it Friday.',
                'I hope you will think about it sometime.',
              ],
              right: 1,
              why: 'It paints a picture, then asks for one small, specific act with a deadline. The others trail off with no ask, and no reason to move.',
            },
            {
              do: 'Check your time',
              see: 'Fatima’s lamp stays green. You finish at 4 minutes 50 seconds and the room claps. You said what you wanted and stopped.',
            },
          ],
          record: 'In your own words: which of the five steps is your weakest, and what would you change?',
          after: 'Persuasion is a craft: plan the steps, tell the truth and ask for something small.',
        },
      },
      {
        explain: {
          ask: 'In your own words, walk through the five steps of the motivated sequence for a speech of your choice.',
          look: ['attention', 'need', 'satisfaction', 'visualization', 'action'],
          model: 'First grab attention with a story or fact, then show the need or problem and why it matters to the listeners. Present the solution as satisfaction, picture life with and without it, and finish with one clear action to take.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a close with a call to action',
          kind: 'write',
          prompt: 'Write the closing for a persuasive speech on a cause you care about. Include a vivid picture of life if they act (visualization) and a specific call to action with a place or a date.',
          starter: 'So that is why I think you should care. Please think about it. Thanks for listening.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Paints a picture (picture, imagine, envision)', uses: 'picture|imagine|envision|see (a|an|the|our|your|how|what|us)\\b', flags: 'i' },
            { name: 'Gives a place or a date in the ask', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight|tomorrow|today|this week|weekend|next week|by the door|at the (table|desk|door|entrance)|room \\d|at \\d|\\d\\s*(am|pm|a\\.m\\.|p\\.m\\.)|on \\w+ \\d', flags: 'i' },
            { name: 'Uses a clear action verb (sign, join, bring, donate, vote, email, come)', uses: '\\b(sign|join|bring|donate|vote|email|come|text|call|register)\\b', flags: 'i' },
            { name: 'No vague ending (think about it, I hope, maybe)', lacks: 'think about it|I hope|\\bmaybe\\b|\\bsometime\\b', flags: 'i' },
          ],
          hints: [
            'Open with “Imagine…” and one concrete image of life after the change.',
            'Then give one small action with a time or place, like “Sign the sheet by the door tonight.”',
          ],
          solution: 'Imagine our campus next fall, with a garden behind the library where anyone can pick fresh vegetables for free. It starts with a few of us and some soil. Sign the volunteer sheet by the door tonight, and come to the first planting day this Saturday at nine. Bring gloves, and bring a friend.',
          review: 'Does the close show a clear, concrete picture of the future and end with a small, specific, doable ask with a time or place? It should not trail off or hedge.',
          after: 'Say it aloud and time it. A close like that is what listeners remember and act on.',
        },
      },
    ],
    recap: [
      'Monroe’s motivated sequence: attention, need, satisfaction, visualization, action. Win attention, create the need, then offer the plan.',
      'Plan time with words = minutes × 130 and spend most of it on need and solution.',
      'Answer one real objection and keep every claim honest. Trust outlasts any single speech.',
      'End with a specific, small, doable call to action with a time or place.',
    ],
    words: [
      { term: 'motivated sequence', means: 'a five-step plan for persuasion, from attention to action' },
      { term: 'need', means: 'the problem step: why the audience should care' },
      { term: 'satisfaction', means: 'the step where you present your solution' },
      { term: 'visualization', means: 'painting a picture of life with or without your solution' },
      { term: 'call to action', means: 'the specific thing you ask listeners to do next' },
    ],
    homework: {
      deed: 'Give a 3-minute persuasive speech to one real person',
      how: 'Choose a small, true cause: a habit, a club event or a change at home. Outline the five steps on one page, time it at about 130 words a minute for three minutes, and say it aloud to a friend or family member. End with a specific ask. Ask them one thing they believed and one thing they doubted.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm203-5',
    title: 'Matching your appeal to your audience',
    minutes: 12,
    goals: [
      'Pick the true reason that matters most to a particular listener',
      'Find out what an audience cares about before you speak',
      'Choose the right moment and the listener’s own words',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. You know the appeals. Now you will use them on harder cases until choosing the right one feels natural.',
        board: {
          title: 'COMM 203 · Lesson 5: Fit the audience',
          lines: [
            'Same ask, different reasons for different listeners',
            'Find out what they care about first',
            'Choose the right moment',
            'Use their words, and keep every reason true',
          ],
        },
      },
      { say: 'Start with the listener, not your speech. The same message lands differently on different people, so ask who is listening first.' },
      {
        say: 'Here is one message, three listeners. The ask stays the same: join Saturday’s park cleanup. Watch how the reasons change.',
        board: {
          title: 'One ask, three listeners',
          lines: [
            'Ask: “Join the Saturday park cleanup.”',
            'Retired neighbor: pride in the street (pathos, ethos)',
            'Student needing service hours: two hours, a signed form (logos)',
            'Shop owner: a cleaner storefront, fewer complaints (logos)',
          ],
        },
      },
      { say: 'The ask never changed. Only the reason that mattered to each person changed. That is audience fit, and it is the core skill of Unit 2.' },
      { say: 'The Greeks also prized a fourth idea, kairos: the right moment. An appeal that works at ten in the morning can fall flat at midnight.' },
      { say: 'Ask for a favor after someone has had a good day, not in the middle of an argument. Ask for a schedule change before the busy season, not during it.' },
      {
        check: {
          ask: 'You want your roommate to agree to a cleaning schedule. Which moment is best?',
          replies: [
            'Right after they trip over your shoes',
            'Midnight, when they are trying to sleep',
            'A calm evening when neither of you is rushed',
          ],
          right: 2,
          why: 'People hear reasons when they are calm and have time. An annoyed or tired listener is busy defending, not thinking. Picking the moment is part of persuasion.',
        },
      },
      {
        say: 'How do you learn what people care about? Ask, listen and look. Do this before you write a word.',
        board: {
          title: 'Find out what they care about',
          lines: [
            'Ask: two open questions, such as “What worries you most?”',
            'Listen: note the exact words they use',
            'Look: what do they already spend time and money on?',
            'Check: ask three real people, not just yourself',
          ],
        },
      },
      {
        solve: {
          title: 'Read the survey',
          prompt: 'You ask 50 neighbors what bothers them most about the park. 32 say safety, 12 say looks, and 6 say noise. What percent said safety?',
          answer: 64,
          unit: 'percent',
          hints: [
            'Percent = part ÷ whole × 100.',
            '32 ÷ 50 = 0.64.',
          ],
          solution: '32 ÷ 50 = 0.64, which is 64%. Safety is the main worry, so lead with it. Looks (24%) and noise (12%) can come second.',
          after: 'A number like that tells you which appeal to put first. It is still only 50 neighbors, so say “of the neighbors I asked”.',
        },
      },
      { say: 'Use their words. If your neighbor says the park looks “neglected”, say “neglected”. Their own word shows you listened, and it builds ethos.' },
      {
        check: {
          ask: 'A shop owner says customers “steer clear” of the dirty sidewalk. Which line uses her words best?',
          replies: [
            'The sidewalk has an aesthetic deficiency',
            'If customers steer clear of that sidewalk, they steer clear of your door',
            'Sidewalk quality correlates with foot traffic',
          ],
          right: 1,
          why: 'It repeats her own phrase and ties it to her goal. The other two use stiff language that she would not use, so they sound like someone else’s speech.',
        },
      },
      { say: 'Sometimes the audience is mixed. Then lead with the reason they share, and keep one short line for each smaller group.' },
      {
        say: 'Now the mistakes people really make when they try to fit an audience.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Giving the same speech to everyone',
            'Guessing what they care about instead of asking',
            'Faking interest to get a yes',
            'Saying a reason you do not believe',
          ],
        },
      },
      { say: 'Fit means choosing true reasons that matter to this listener. It does not mean telling each group whatever it wants to hear.' },
      { say: 'A quick test: could you say each reason with both listeners in the same room, and both call it fair? Then it is honest fit.' },
      {
        note: {
          prompt: 'Pick one real request you might make soon. Name two listeners and the true reason that matters most to each.',
          example: 'Ask: move our meeting to 4 p.m. My boss: fewer interruptions for the team. My teammate: she can pick up her son at five.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Same ask, two audiences',
          kind: 'write',
          prompt: 'Write two short appeals asking people to volunteer at a food drive. Start the first with “To a student:” and the second with “To a business owner:”. Give each a different true reason and a clear ask.',
          starter: 'To a student: Please volunteer.\n\nTo a business owner: Please volunteer.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'The first begins “To a student:”', uses: '^\\s*To a student:', flags: 'i' },
            { name: 'The second begins “To a business owner:”', uses: '\\n\\s*To a business owner:', flags: 'i' },
            { name: 'Each gives a reason (because, so, which)', count: 'because|so that|so |which|since', min: 2, flags: 'i' },
            { name: 'Each makes a clear ask (volunteer, join, sign, give, donate)', count: 'volunteer|join|sign|give|donate|bring', min: 2, flags: 'i' },
          ],
          hints: [
            'For the student, think of what matters to them: hours for a form, a resume line, friends.',
            'For the owner, think of customers, goodwill or staff morale. Use “because” in each.',
          ],
          solution: 'To a student: Volunteer two hours on Saturday, because you will earn a signed service form and meet people from other classes. Sign up at the table in the lobby.\n\nTo a business owner: Donate or send two staff members to the food drive, because customers notice who helps the neighborhood. Join us Saturday, and we will list your shop on our thank-you board.',
          review: 'Do the two appeals use different true reasons suited to each listener, with the same clear ask? Neither should promise anything false.',
          after: 'Same cause, two honest reasons. That is how you reach different people without changing the truth.',
        },
      },
    ],
    recap: [
      'Fit the audience: keep the ask the same and change the true reason that matters to each listener.',
      'Find out what they care about by asking, listening for their words and looking at what they do.',
      'Kairos is the right moment: choose a calm time when they can listen.',
      'Never fake a reason. If your reasons differ in truth from one group to the next, you are deceiving, not fitting.',
    ],
    words: [
      { term: 'audience fit', means: 'choosing true reasons that matter to this particular listener' },
      { term: 'kairos', means: 'the Greek word for the right moment to make an appeal' },
      { term: 'open question', means: 'a question that cannot be answered with just yes or no' },
      { term: 'sample', means: 'the small group you ask, standing in for a larger one' },
    ],
    homework: {
      deed: 'Ask two people what matters to them, then fit one ask to each',
      how: '1. Choose one small request you really want to make this week (a favor, a schedule change, a purchase). 2. Ask two different people who could say yes: "What matters most to you about this?" Write down their exact words. 3. Write the same request twice, each with the true reason that fits that person. 4. Make the request to them if you wish. Keep your notes as proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm203-6',
    title: 'Stress-testing your own argument',
    minutes: 13,
    goals: [
      'Test a piece of evidence for who, how many, how recent and how relevant',
      'Find the weakest link in a claim, reason and warrant',
      'State the other side so fairly its supporters would agree',
    ],
    steps: [
      {
        say: 'A good arguer attacks her own argument first. Better you find the weak spot than a critic does in front of the room.',
        board: {
          title: 'COMM 203 · Lesson 6: Stress-test it',
          lines: [
            'Test the evidence with five questions',
            'Find the weakest link in the chain',
            'State the other side at its strongest',
            'Fix it, or soften the claim',
          ],
        },
      },
      { say: 'Here is a case. Maya argues, “Our office should try a four-day week, because people are more productive. My cousin’s company did it, and it worked.”' },
      { say: 'Let’s test her. The claim is a policy. The reason is productivity. The evidence is one cousin’s company. Where is it weak?' },
      {
        say: 'Use five questions on any evidence. They take two minutes and catch most trouble.',
        board: {
          title: 'Five questions for evidence',
          lines: [
            'Who says so, and what do they gain?',
            'How many cases or people?',
            'How recent is it?',
            'Is it like our case?',
            'What is missing, and who was left out?',
          ],
        },
      },
      { say: 'A source with a stake is not automatically wrong. A company’s own study of its own product deserves a second look, not a dismissal.' },
      { say: 'Run Maya’s evidence through them. One company, told secondhand, in an unknown industry. It is a story, not proof, though a good lead to check.' },
      {
        check: {
          ask: 'Which is the strongest evidence for a claim about how the whole school feels?',
          replies: [
            'Three friends said they agree',
            'A random sample of 300 students out of 1,200',
            'A comment from the loudest student at the meeting',
          ],
          right: 1,
          why: 'A random sample of a decent size reflects the whole group. Friends and loud voices are not random. They are who you happen to hear from.',
        },
      },
      {
        say: 'Response rate is a quiet trap. If you survey 300 people and 24 reply, the 24 may be the ones who feel strongly. Say how many answered.',
        board: {
          title: 'Worked case: a survey',
          lines: [
            'Sent to 300 employees; 24 replied',
            '18 of 24 want a four-day week',
            '18 ÷ 24 = 75% of those who replied',
            '24 ÷ 300 = 8% replied. Say both.',
          ],
        },
      },
      {
        solve: {
          title: 'The response rate',
          prompt: 'A survey was sent to 400 customers and 36 replied. What percent of the 400 replied?',
          answer: 9,
          unit: 'percent',
          hints: [
            'Divide the number who replied by the number asked.',
            '36 ÷ 400 = 0.09.',
          ],
          solution: '36 ÷ 400 = 0.09, or 9%. Report it with the result: “Of the 9% who replied, most said yes.” Do not claim “customers say yes”.',
          after: 'Nine percent is not nothing. It is just not everyone, and honest speakers say which it is.',
        },
      },
      { say: 'Now find the weakest link in the whole chain: the evidence, the reason or the warrant. Fix that one first, since a chain breaks there.' },
      {
        check: {
          ask: 'Claim: “Raise the minimum wage, because my aunt’s café raised pay and customers loved it.” What is the weakest link?',
          replies: [
            'The claim is a policy, which is not allowed',
            'One café is too little evidence for a whole economy',
            'Cafés are old businesses',
          ],
          right: 1,
          why: 'A single café cannot show what happens across many businesses. Good evidence matches the size of the claim. A bigger claim needs broader evidence.',
        },
      },
      { say: 'Then try the other side at its strongest. State it so well that a supporter says, “Yes, that is exactly what I think.”' },
      { say: 'Cold eyes help. Read your own draft the next morning, and the gaps you could not see yesterday will stand out.' },
      { say: 'People call this steel-manning, the opposite of a straw man. It makes your reply stronger and it shows listeners you were fair.' },
      {
        say: 'Last, choose the repair. There are three honest ones, and you can use more than one.',
        board: {
          title: 'Three honest repairs',
          lines: [
            'Find stronger evidence',
            'Narrow the claim to what the evidence shows',
            'Soften the verb: “proves” becomes “suggests”',
            'Never keep a claim you know is stretched',
          ],
        },
      },
      {
        lab: {
          title: 'Weigh the evidence',
          at: 0,
          intro: 'Come to the demonstration table. Two evidence cards lie here for one claim. We will rank them with the five questions.',
          steps: [
            {
              do: 'Read card one',
              see: 'It says: “A manager at one of our competitors told me this works.” You note who says it, how many cases, and that nothing is written down.',
            },
            {
              do: 'Read card two',
              see: 'It says: “A study of 40 companies found about 30 kept output steady after a shorter week.” This card is made up for the lesson. You note the number and the fair, wide sample.',
            },
            {
              do: 'Rank the cards',
              ask: 'Which card is the strongest evidence?',
              replies: ['Card one, the manager’s word', 'Card two, the study of 40 companies', 'They are equal'],
              right: 1,
              why: 'It has a number and a wide sample. A single manager’s word is one case and cannot be checked. You would still want to know who ran the study.',
            },
            {
              do: 'Choose a fair claim',
              ask: 'Which claim is most honest given card two?',
              replies: [
                'A shorter week proves higher output',
                'Many companies in one study kept output steady, so a trial is worth running',
                'Everyone does better on four days',
              ],
              right: 1,
              why: 'It says only what the study showed, and it asks for a trial rather than a guarantee. Matching the claim to the evidence is what keeps trust.',
            },
          ],
          record: 'In your own words: what makes a piece of evidence strong, and which of the five questions do you usually forget?',
          after: 'Strong claims need strong evidence. When you cannot get it, make the claim smaller.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would stress-test the evidence behind a claim you plan to make.',
          look: ['who', 'how many', 'recent', 'similar', 'missing'],
          model: 'I would ask who is saying it and what they gain, how many cases there are, how recent it is, whether it matches my situation, and what is missing. If it is weak, I would find better evidence, narrow my claim, or soften my words.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Test evidence with five questions: who says it, how many, how recent, how like our case, and what is missing.',
      'Say the response rate. Eighteen of the twenty-four who replied is not the same as eighteen of the three hundred asked.',
      'Fix the weakest link first: the evidence, the reason, or the warrant.',
      'State the other side at its strongest, and match your claim to your evidence: find more, narrow it, or soften it.',
    ],
    words: [
      { term: 'response rate', means: 'the share of the people asked who actually answered' },
      { term: 'random sample', means: 'a group chosen by chance so it fairly stands for the whole' },
      { term: 'steel man', means: 'stating the other side’s argument at its strongest' },
      { term: 'anecdote', means: 'a single story used as if it were proof' },
      { term: 'weakest link', means: 'the part of an argument most likely to fail first' },
    ],
    homework: {
      deed: 'Stress-test one argument you plan to use',
      how: '1. Take a short argument you plan to make soon (or one from Lesson 2). 2. Write down each piece of evidence and answer the five questions for it. 3. Mark the weakest link and write one repair: stronger evidence, a narrower claim or softer words. 4. Write the other side in three sentences so a supporter would agree. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm203-7',
    title: 'Fallacies in the wild',
    minutes: 13,
    goals: [
      'Recognize five more fallacies in realistic, messy arguments',
      'Tell percent change from percentage points',
      'Repair a flawed argument instead of just labeling it',
    ],
    steps: [
      {
        say: 'In Lesson 3 you learned the classic fallacies. Real arguments hide the flaw inside a paragraph, so today you practice catching it there.',
        board: {
          title: 'COMM 203 · Lesson 7: Fallacies in the wild',
          lines: [
            'Five more: authority, tu quoque, circular, false equivalence...',
            'Percent change versus percentage points',
            'Repair the argument, not just the label',
          ],
        },
      },
      {
        say: 'First, appeal to the wrong authority. An expert is worth hearing on their subject. A famous actor on cholesterol is just a famous actor.',
        board: {
          title: 'Appeal to authority',
          lines: [
            'Fair: a heart doctor on heart health, with her evidence',
            'Fallacy: a celebrity or a boss on a subject they never studied',
            'Ask: expert in what, and do other experts agree?',
          ],
        },
      },
      { say: 'Second, tu quoque, Latin for “you too”. “You say save money, but you just bought a phone.” It may be true, yet it does not answer the point.' },
      { say: 'Third, circular reasoning. “The rule is fair because it is the rule.” The conclusion is hiding inside the reason, so nothing has been proved.' },
      {
        check: {
          ask: '“Our teacher is the best teacher, because no teacher is better.” What is the flaw?',
          replies: [
            'It is circular: the reason just restates the claim',
            'It is a straw man',
            'It is a hasty generalization',
          ],
          right: 0,
          why: '“No teacher is better” says the same thing as “best teacher”. A real reason would give evidence, such as student results or specific things she does.',
        },
      },
      { say: 'Fourth, false equivalence: treating two very different things as the same. “Skipping a meeting and fraud both break rules.” Size matters.' },
      { say: 'Fifth, cherry-picking, met in Lesson 3. A company shows the one quarter its sales rose and hides the three before. Ask for the whole range.' },
      {
        say: 'Numbers need care. Percent change and percentage points sound alike but mean different things.',
        board: {
          title: 'Percent versus points',
          lines: [
            'A rate rises from 12% to 15%',
            'Percentage points: 15 − 12 = 3 points',
            'Percent change: 3 ÷ 12 = 25% increase',
            'Say which one you mean',
          ],
        },
      },
      {
        solve: {
          title: 'Points or percent',
          prompt: 'A school’s pass rate rises from 80% to 84%. By how many percent did the pass rate increase, relative to 80%?',
          answer: 5,
          unit: 'percent',
          hints: [
            'First the gap: 84 − 80 = 4 points.',
            'Now divide the gap by the starting value: 4 ÷ 80.',
          ],
          solution: 'The gap is 4 percentage points. Relative to 80, 4 ÷ 80 = 0.05, so a 5% increase. Both “up 4 points” and “up 5%” are true.',
          after: 'If a headline says “up 5%”, check whether it is 5 points or 5 percent. They differ.',
        },
      },
      {
        check: {
          ask: 'Support for a plan goes from 40% to 50%. Which statement is correct?',
          replies: [
            'It rose 10 percentage points, a 25% increase',
            'It rose 10%, and 10 points',
            'It rose 50%, because 50 is more than 40',
          ],
          right: 0,
          why: 'The gap is 10 points. Ten divided by the starting 40 is 0.25, or 25%. Mixing the two is a common way for headlines to sound bigger or smaller than the facts.',
        },
      },
      {
        say: 'Beware of the fallacy fallacy: an argument can be flawed and its conclusion still true. Use the names with care.',
        board: {
          title: 'Using fallacy names wisely',
          lines: [
            'Say “this reason fails”, not “you are wrong”',
            'Name a flaw only when it matters to the decision',
            'Calling out every slip makes people stop listening',
            'Then offer a better reason, or ask for one',
          ],
        },
      },
      { say: 'Here is a messy one. “Dr. Lang, a dentist, says this phone is the safest. Besides, all phones have flaws, so they are basically the same.”' },
      { say: 'Count the flaws. A dentist is an authority on teeth, not phones, and “all have flaws” treats a small flaw and a big one as equal.' },
      { say: 'To repair it, ask what the real reason is and what evidence backs it. Maybe the phone has strong independent safety test results.' },
      { say: 'A habit that helps: state the claim and the reason in one sentence each. Once they are laid bare, the flaw is usually easy to see.' },
      {
        lab: {
          title: 'Catch it in the wild',
          at: 2,
          intro: 'Take your seat with the listeners. Three speakers will give a short paragraph each. Find the flaw, then choose a repair.',
          steps: [
            {
              do: 'Hear speaker one',
              see: 'The speaker says, “A famous chef says this vitamin cures colds, so it must work. No one in the kitchen would lie.” Wen frowns.',
            },
            {
              do: 'Name the flaw',
              ask: 'What is the best name for the flaw?',
              replies: ['Appeal to authority outside the expert’s field', 'Circular reasoning', 'Tu quoque'],
              right: 0,
              why: 'A chef is an expert in cooking, not in medicine. A better reply asks for trial evidence, not for a famous name.',
            },
            {
              do: 'Hear speaker two',
              see: 'The speaker says, “You tell me to cut my screen time, but you are on your phone too.” Fatima smiles. “Fair, but is the advice itself wrong?”',
            },
            {
              do: 'Choose a reply',
              ask: 'Which reply answers the actual point?',
              replies: [
                'You are a hypocrite too',
                'You are right that I use my phone too. Is the screen-time advice sound? Let’s look at it',
                'Screens are fine for everyone',
              ],
              right: 1,
              why: 'It admits the fair point and returns to the claim itself. Hypocrisy may be true and still does not decide whether the advice is good.',
            },
          ],
          record: 'In your own words: which of these five flaws do you catch fastest, and which slips past you?',
          after: 'You can name the flaw and repair the argument. That is the real skill.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between percentage points and percent change, with an example.',
          look: ['points', 'gap', 'percent', 'starting', 'divide'],
          model: 'Percentage points are the plain gap between two percentages, such as 40% to 50% being 10 points. Percent change divides that gap by the starting value, so 10 over 40 is a 25% increase. Both are true, so say which one you mean.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Repair a flawed argument',
          kind: 'write',
          prompt: 'Rewrite this argument without the flaw. Keep the claim, but give a real reason, one number, and a fair note about the other side.',
          starter: 'Everyone knows our club should buy new jerseys, because a famous player said so. Anyone who disagrees does not care about the team.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Keeps a claim with “should”', uses: '\\bshould\\b', flags: 'i' },
            { name: 'Gives a reason (because, since, so that)', uses: 'because|since|so that', flags: 'i' },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Acknowledges the other side', uses: 'some (members )?(worry|say|argue|think)|others (worry|say|argue)|cost|expensive|critics|however|although', flags: 'i' },
            { name: 'No attack on people who disagree', lacks: 'does not care|do not care|don’t care|stupid|idiot|anyone who disagrees', flags: 'i' },
          ],
          hints: [
            'Drop “everyone knows” and the famous player. Say what the old jerseys cost the team.',
            'Add one number, such as how many are torn, then “Some members worry about cost, but…”',
          ],
          solution: 'Our club should buy new jerseys, because 9 of our 14 current jerseys have torn seams and the team plays in them every week. Some members worry about cost. However, a set of 14 costs $420, and our fundraiser last spring raised $610, so we can pay without raising dues.',
          review: 'Is the repaired argument free of the original flaws (an irrelevant authority, “everyone knows”, an attack on critics)? It should give a real reason, a number, and a fair nod to the other side.',
          after: 'Same claim, sound argument. Repairing is stronger than just pointing a finger.',
        },
      },
    ],
    recap: [
      'Five more fallacies: wrong authority, tu quoque, circular reasoning, false equivalence and cherry-picking.',
      'Percentage points are the gap. Percent change is the gap divided by the starting value. Say which you mean.',
      'A flawed argument can still have a true conclusion. Say “this reason fails”, not “you are wrong”.',
      'Repair rather than just label: keep the claim, and give a real reason, evidence and a fair note about the other side.',
    ],
    words: [
      { term: 'appeal to authority', means: 'leaning on a famous or powerful name outside their real expertise' },
      { term: 'tu quoque', means: 'Latin for “you too”: answering a point by attacking the speaker’s own conduct' },
      { term: 'circular reasoning', means: 'a reason that only restates the claim' },
      { term: 'false equivalence', means: 'treating two very different things as if they were the same' },
      { term: 'cherry-picking', means: 'showing only the facts that fit' },
      { term: 'percentage points', means: 'the plain gap between two percentages' },
    ],
    homework: {
      deed: 'Find two fallacies in the wild and repair one',
      how: '1. Over a day or two, find two real arguments in the news, an ad, a comment thread or a conversation. 2. Copy the exact words. 3. Name the flaw in each and say why it matters. 4. Rewrite one of them as a sound argument with a real reason and a fair nod to the other side. 5. Check any percent for points versus percent. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm203-8',
    title: 'Drafting and rehearsing a short talk',
    minutes: 13,
    goals: [
      'Turn an outline into a talk that fits a time limit',
      'Rehearse out loud, time yourself and cut what does not earn its place',
      'Count your filler words and slow down on purpose',
    ],
    steps: [
      {
        say: 'A good outline is not a speech yet. Today you practice the step between them: drafting, timing, cutting and saying it out loud.',
        board: {
          title: 'COMM 203 · Lesson 8: Draft and rehearse',
          lines: [
            'Write for the ear, not the eye',
            'Budget the words for the time you have',
            'Cut, then say it aloud, then time it',
            'Count the fillers and pause instead',
          ],
        },
      },
      { say: 'Write for the ear: short sentences and plain words. If you stumble reading a sentence aloud, listeners will stumble hearing it.' },
      {
        say: 'You will use the motivated sequence you learned in Lesson 4. The task now is fitting it to a clock.',
        board: {
          title: 'Budget the words',
          lines: [
            'Words = minutes × 130',
            'A 3-minute talk is about 390 words',
            'Attention 10%, need 30%, satisfaction 35%',
            'Visualization 15%, action 10%',
          ],
        },
      },
      {
        solve: {
          title: 'Words for one step',
          prompt: 'Your talk is 3 minutes at 130 words a minute. If the need step gets 30% of the words, how many words is that?',
          answer: 117,
          tolerance: 2,
          unit: 'words',
          hints: [
            'Total words first: 3 × 130 = 390.',
            '390 × 0.30.',
          ],
          solution: '3 × 130 = 390 words in all. The need step gets 0.30 × 390 = 117 words, about 9 sentences of 13 words.',
          after: 'Now you know that step is about nine sentences. Count as you draft and you will not run long.',
        },
      },
      { say: 'Most first drafts run long. Cut anything that does not serve your one ask. A good point that does not serve your ask is still clutter.' },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'Your draft has 520 words. Your slot is 3 minutes at 130 words a minute. How many words must you cut?',
          answer: 130,
          unit: 'words',
          hints: [
            'Words that fit: 3 × 130.',
            '520 − 390.',
          ],
          solution: '3 × 130 = 390 words fit. 520 − 390 = 130 words to cut, a quarter of the draft. Cut the least useful whole sentences first, not single words everywhere.',
          after: 'Cutting a quarter feels hard. It nearly always makes a talk better.',
        },
      },
      {
        check: {
          ask: 'Your talk runs two minutes over. What should you cut first?',
          replies: [
            'The ask at the end',
            'Your least useful example or aside',
            'The only piece of evidence you have',
          ],
          right: 1,
          why: 'Protect your ask and your best evidence. Asides and extra examples are the first to go, and listeners will never miss them.',
        },
      },
      { say: 'Aim to finish a little under the limit. On the day, nerves, pauses and a laugh from the room all add time, and Fatima says most people run long.' },
      {
        check: {
          ask: 'Your rehearsal takes exactly 3:00 and the limit is 3:00. What is the safest move?',
          replies: [
            'Leave it, since it fits exactly',
            'Add one more story for the fun of it',
            'Cut about 15 seconds so you have room on the day',
          ],
          right: 2,
          why: 'Live talks nearly always run longer than rehearsals, because of pauses, reactions and nerves. A little room under the limit keeps you from being cut off before your ask.',
        },
      },
      { say: 'Learn your first and last lines by heart. You can glance at notes in the middle, but eye contact matters most when you open and when you ask.' },
      {
        say: 'Rehearse in three rounds, from easy to hard. Each one shows you something different.',
        board: {
          title: 'Three rehearsals',
          lines: [
            '1. Alone, aloud, with a stopwatch',
            '2. Recorded on your phone; listen back',
            '3. To one real person; ask what they remember',
            'Fix one thing between each round',
          ],
        },
      },
      { say: 'In the third round, ask your listener one question: what is the one thing I asked you to do? If they cannot say, your close needs work.' },
      { say: 'Now say it out loud. Reading silently fools you, because your eyes skip words that your mouth must say. Wen learned that the hard way.' },
      { say: 'Use your phone to record yourself. Play it back once with a stopwatch and once just listening. You will hear things you cannot hear while talking.' },
      { say: 'Fillers are not a sin. They are what we say while we think, and listeners barely mind a few. A pause does the same job without the noise.' },
      {
        say: 'Count your fillers: the ums, likes and you-knows. Fatima counts them, and speakers are shocked by their totals.',
        board: {
          title: 'Filler words',
          lines: [
            'Count each “um”, “like”, “you know” on a recording',
            'Fillers per minute = total ÷ minutes',
            'Replace each one with a silent pause',
            'A pause feels long to you, short to listeners',
          ],
        },
      },
      {
        lab: {
          title: 'Rehearse at the lectern',
          at: 1,
          intro: 'Step up to the lectern. You have a three-minute draft in your hand. We will time it, cut it and tighten it.',
          steps: [
            {
              do: 'Read it aloud once',
              see: 'Fatima’s clock reaches yellow at 2:40 and red at 3:00, with a page left. You see you are about a minute over.',
            },
            {
              do: 'Cut a paragraph',
              ask: 'Which paragraph should go first?',
              replies: [
                'The call to action',
                'A long side story that does not lead to your ask',
                'The one statistic that supports your need',
              ],
              right: 1,
              why: 'The side story is the weakest paragraph for your purpose. Keep the ask and the evidence, since they are what the talk is for.',
            },
            {
              do: 'Mark your pauses',
              see: 'You mark a slash before your ask and before each number. At those marks you stop for one breath. The room is quiet, and the numbers land harder.',
            },
            {
              do: 'Run it again',
              see: 'This time the lamp stays green until 2:50. You finish with ten seconds to spare. Wen says, “I understood every word.”',
            },
          ],
          record: 'In your own words: what did you cut, and what changed when you said it out loud?',
          after: 'Draft, cut, say it, time it. That cycle is what separates a talk that works from one that wanders.',
        },
      },
      {
        explain: {
          ask: 'Explain your plan for rehearsing a short persuasive talk, from draft to final run.',
          look: ['time', 'cut', 'aloud', 'record', 'filler'],
          model: 'I would draft for the ear, work out my word budget from the time limit, cut what does not serve my ask, then say it out loud and time it. I would record myself, count my filler words and replace them with pauses.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft the attention and need',
          kind: 'write',
          prompt: 'Draft the first two steps of a persuasive talk on a change you want (a club, a job, home). Open with a short scene, then state the problem with one number.',
          starter: 'Today I want to talk about a problem. There are many problems and this is one of them.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Opens with a scene or a question (I, we, picture, imagine, “?”)', uses: '^\\s*(I |We |Last |Picture |Imagine |Yesterday |This morning |Every )|\\?', flags: 'i' },
            { name: 'States the problem with a number', uses: '\\d', flags: '' },
            { name: 'Says why it matters to listeners (you, your, we, our)', uses: '\\b(you|your|we|our)\\b', flags: 'i' },
            { name: 'No “many problems”-style filler', lacks: 'many problems|talk about a problem|a lot of stuff|you know', flags: 'i' },
          ],
          hints: [
            'Open with a moment: “Last Tuesday I waited twenty minutes for…”',
            'Then say who it affects, with one number, and why “you” should care.',
          ],
          solution: 'Last Tuesday I waited 25 minutes in line at the campus printer, and I missed my own deadline. I was not the only one. In the line were 14 other students, all waiting on one machine. That is a problem for you, too, because a lost half hour is a lost half hour of study, work or sleep. We have one printer for 900 students.',
          review: 'Does the draft open with a concrete scene, state a real-sounding problem with a number, and tie it to the listeners? It should be easy to say aloud, with short sentences.',
          after: 'Say it aloud and time it. Sixty to 130 words is about half a minute to a minute.',
        },
      },
    ],
    recap: [
      'Write for the ear: short sentences, plain words, easy to say.',
      'Words = minutes × 130. Budget the steps, then cut whole low-value sentences until you fit.',
      'Rehearse out loud and record yourself. Reading silently hides the stumbles.',
      'Count filler words per minute and replace each one with a quiet pause.',
    ],
    words: [
      { term: 'word budget', means: 'the number of words your time limit allows at your pace' },
      { term: 'filler words', means: 'sounds like “um” and “like” that fill silence' },
      { term: 'rehearsal', means: 'practicing a talk aloud, with timing, before giving it' },
      { term: 'pause', means: 'a deliberate silence that lets a point land' },
    ],
    homework: {
      deed: 'Record a 2-minute talk and count your fillers',
      how: '1. Pick a small persuasive topic and draft about 260 words (2 minutes at 130 words a minute). 2. Record yourself saying it on your phone. 3. Play it back with a stopwatch and note the time. 4. Count the ums, likes and you-knows, and divide by the minutes. 5. Cut to fit, record again and compare. Keep both recordings or your two counts.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm203-9',
    title: 'The honest sales conversation',
    minutes: 13,
    goals: [
      'Run a discovery conversation that asks before it pitches',
      'Answer an objection with listening, not arguing',
      'Follow up in writing without overpromising',
    ],
    steps: [
      {
        say: 'Unit 3 is On the Job. Today’s case: you sell a booking app to small businesses. Your first customer to call on is Dana, who runs a dog-grooming shop.',
        board: {
          title: 'COMM 203 · Lesson 9: Honest selling',
          lines: [
            'Discovery call: ask first, pitch second',
            'Notes in a spreadsheet or a CRM',
            'Objections: listen, acknowledge, answer, check',
            'A follow-up email with one clear next step',
          ],
        },
      },
      { say: 'Real selling is mostly listening. A pitch with no questions behind it is a guess, and Dana can tell when she is being guessed at.' },
      {
        say: 'On a discovery call you ask a few open questions and write the answers down in her words.',
        board: {
          title: 'Discovery questions',
          lines: [
            'What happens now when someone cancels?',
            'How many appointments a week go unfilled?',
            'What have you tried already?',
            'What would a good fix look like to you?',
          ],
        },
      },
      { say: 'Dana says she loses about six appointments a week to no-shows, and each one is worth $40. That is her number and her pain, so it goes in your notes.' },
      { say: 'Sellers keep notes in a spreadsheet or in a CRM, customer relationship management software such as HubSpot or Salesforce. A Google Sheet works too.' },
      { say: 'A good note has four columns: the person, their need in their own words, their number, and the next step with a date.' },
      {
        solve: {
          title: 'What her problem is worth',
          prompt: 'Dana loses 6 appointments a week at $40 each. Suppose reminders cut her no-shows in half. That is her own estimate, not a promise. Using 4 weeks a month, what is the monthly value minus the $29 price?',
          answer: 451,
          unit: 'dollars',
          hints: [
            'Lost money per week: 6 × $40. Half of that is saved.',
            'Weekly saving × 4, then subtract $29.',
          ],
          solution: 'Lost per week: 6 × 40 = $240. Half saved: $120 a week. Over 4 weeks: $480. Minus the $29 price leaves $451 a month, if her estimate holds.',
          after: 'Notice you used her numbers and her estimate. Say so out loud: “If you are right that it halves them…”',
        },
      },
      {
        say: 'Now tie what you sell to what she said. A feature is what the product does. A benefit is what that does for her.',
        board: {
          title: 'Feature to benefit',
          lines: [
            'Feature: text reminders the day before',
            'Her words: “empty chairs hurt me”',
            'Benefit: fewer empty chairs on her calendar',
            'Say the benefit in her words, then name the feature',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is a benefit, tied to what Dana said?',
          replies: [
            'The app has automatic text reminders',
            'The app is built on a modern cloud platform',
            'You told me empty chairs cost you; reminders mean fewer of them',
          ],
          right: 2,
          why: 'It starts from her stated problem and says what the feature does for her. The other two describe the product, and she has to guess why it matters.',
        },
      },
      {
        say: 'Dana says, “Twenty-nine dollars a month adds up.” Do not argue. Use four steps.',
        board: {
          title: 'Meeting an objection',
          lines: [
            '1. Listen: let her finish',
            '2. Acknowledge: “That is fair; every cost counts”',
            '3. Answer: use her own numbers',
            '4. Check: “Does that cover your concern?”',
          ],
        },
      },
      {
        check: {
          ask: 'Dana says, “I am not sure I need this.” What is the best next move?',
          replies: [
            'Tell her that she certainly does need it',
            'Ask what makes her unsure, and listen',
            'Offer a bigger discount right away',
          ],
          right: 1,
          why: 'Behind most doubts is a specific worry you can answer if you hear it. Pushing or discounting skips the worry, and she keeps it.',
        },
      },
      {
        say: 'Honest selling has limits. Psychologist Robert Cialdini described six pulls on people. Each can be used honestly or not.',
        board: {
          title: 'Honest versus dishonest use',
          lines: [
            'Social proof: name real customers, never invent them',
            'Scarcity: only if the limit is real',
            'Reciprocity: a real free trial, no hidden strings',
            'Authority, liking, commitment: same test, true or not',
          ],
        },
      },
      { say: 'Never promise a result you cannot control. “Many shops in similar situations see fewer no-shows” is true. “You will never lose another dollar” is not.' },
      { say: 'In the U.S., the Federal Trade Commission requires sales claims to be truthful and not misleading. A false claim can cost you the sale, and more.' },
      { say: 'If the product is not a fit, say so. A respectful no often comes back as a yes next year, or as a referral to a friend.' },
      {
        note: {
          prompt: 'Write the discovery question you would ask first in a sale you might make (or a request to a person), and what answer you hope to hear.',
          example: 'To my landlord: What worries you most about letting me paint? I hope to hear “resale value”, so I can offer to repaint on leaving.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the follow-up email',
          kind: 'write',
          prompt: 'Write Dana a short follow-up email. Use her number, the price, and one clear next step with a day. Promise nothing you cannot control.',
          starter: 'Hi, just checking in to see if you want to buy our product. It is the best and guaranteed to work!',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Greets Dana by name', uses: '^\\s*(Hi|Hello|Dear)\\s+Dana', flags: 'i' },
            { name: 'Uses her number (six, 6 or $40)', uses: '\\bsix\\b|\\b6\\b|\\$40', flags: 'i' },
            { name: 'States the price ($29)', uses: '\\$29', flags: '' },
            { name: 'Names one next step with a day', uses: 'monday|tuesday|wednesday|thursday|friday|tomorrow|this week|next week', flags: 'i' },
            { name: 'No overpromise (guarantee, definitely, never lose)', lacks: 'guarantee|definitely|never (lose|miss)|always works|best in', flags: 'i' },
          ],
          hints: [
            'Open with what she told you: six missed appointments a week at $40 each.',
            'Say what it might do if her estimate holds, give the $29 price, and ask for a 15-minute demo on a named day.',
          ],
          solution: 'Hi Dana,\n\nThank you for talking with me today. You said you lose about six appointments a week at $40 each. If reminders cut that in half, as you guessed, it could mean roughly $480 a month back in your calendar against a $29 price. I cannot promise that result, but you can test it for a month and cancel any time. Could we do a 15-minute demo on Thursday so you can see how the reminders look to your clients?\n\nBest,\nSam',
          review: 'Does the email use Dana’s own number, state the price, make one clear next step with a day, and avoid promising what the seller cannot control? It should be short and warm.',
          after: 'That email respects her time and her numbers. It is the kind of message a buyer answers.',
        },
      },
    ],
    recap: [
      'Ask before you pitch. Write down the customer’s need, in their words, with their number.',
      'Turn features into benefits using what the customer said. Meet an objection by listening, acknowledging, answering and checking.',
      'Honest selling uses real proof, real limits and no promises you cannot control.',
      'Follow up in writing with their number, the price and one next step with a date.',
    ],
    words: [
      { term: 'discovery call', means: 'an early conversation to learn what the customer needs' },
      { term: 'CRM', means: 'customer relationship management software that tracks contacts and next steps' },
      { term: 'feature', means: 'something a product does' },
      { term: 'benefit', means: 'what that feature does for the customer' },
      { term: 'objection', means: 'a concern a customer raises before agreeing' },
      { term: 'social proof', means: 'showing that real people like the buyer already use it' },
    ],
    homework: {
      deed: 'Run a discovery conversation and send a follow-up',
      how: '1. Choose a real "sale": ask a friend or relative to help with something, or persuade someone to try a habit, club or small purchase you truly believe in. 2. Ask three open questions and write their answers in their own words, plus any number. 3. Write one benefit tied to what they said. 4. Send a short follow-up message with one next step and a day. Keep your notes and the message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm203-10',
    title: 'Speaking up at a public meeting',
    minutes: 13,
    goals: [
      'Prepare a two-minute public comment for a real agenda item',
      'Fit the words to the time limit and leave a written copy',
      'Speak for yourself, truthfully, in a way a council can use',
    ],
    steps: [
      {
        say: 'Advocacy is persuasion for a cause. Today’s case: a city council will vote on item 7, a flashing crosswalk near an elementary school.',
        board: {
          title: 'COMM 203 · Lesson 10: Public comment',
          lines: [
            'Read the agenda before you go',
            'A two-minute comment in five parts',
            'Leave a written copy for the record',
            'Speak for yourself and tell the truth',
          ],
        },
      },
      { say: 'You live on Alder Street and want it built. U.S. councils usually let residents speak for two or three minutes. Rules vary, so check your city’s.' },
      {
        say: 'Start with the tools of the trade. These are the real documents you will meet.',
        board: {
          title: 'The documents',
          lines: [
            'Agenda: lists each item by number and the meeting time',
            'Agenda packet: the staff report behind each item',
            'Speaker card or sign-up: how you get on the list',
            'The minutes: the written record afterward',
          ],
        },
      },
      { say: 'Most public bodies post the agenda in advance. Read the staff report for your item. It shows what is being decided and what staff recommend.' },
      { say: 'Speaking on the wrong point wastes your two minutes. If the vote is on one crosswalk, a speech about speeding in general drifts away from it.' },
      {
        say: 'Here is a structure that fits two minutes. Each part is a sentence or two.',
        board: {
          title: 'A two-minute comment',
          lines: [
            '1. Name and one line on who you are',
            '2. Your position on the item, by number',
            '3. One reason, one fact, one human detail',
            '4. A specific ask: vote yes or no on item 7',
            '5. Thank them, and stop',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best opening for your public comment?',
          replies: [
            'I know you are all very busy and this probably will not matter, but…',
            'I am Sam Ortiz, I live at 14 Alder Street, and I support item 7',
            'Item 7 is a waste unless you listen to me for once',
          ],
          right: 1,
          why: 'It gives name, standing and position in one breath. Apologizing weakens you, and attacking the council costs you the very people who vote.',
        },
      },
      { say: 'Choose one fact you can check, such as “the crossing guard counted forty children crossing here each morning.” Say only what you can source.' },
      { say: 'The human detail is one short, true picture: a child crossing with a backpack bigger than she is. It carries the pathos and takes one sentence.' },
      {
        solve: {
          title: 'How many words',
          prompt: 'The limit is 2 minutes. You plan to use 90% of it at 130 words a minute. How many words should your comment hold?',
          answer: 234,
          tolerance: 3,
          unit: 'words',
          hints: [
            'Words at full time: 2 × 130.',
            'Then take 90% of 260.',
          ],
          solution: '2 × 130 = 260 words for the full two minutes. Ninety percent of 260 is 234 words, which leaves room for a breath and the clerk’s bell.',
          after: 'About 230 words, then stop. A short comment that ends early is welcomed by everyone.',
        },
      },
      { say: 'Practice with a timer before the night. Most people find that their first run is a minute too long, and that is normal.' },
      { say: 'If neighbors feel as you do, ask a few to speak too, each with a different point. Five different points carry more than one said five times.' },
      { say: 'Bring a printed copy of your comment for the clerk. It goes into the public record, so what you wrote is still there after you sit down.' },
      {
        say: 'Ethics matter here. A public comment is public, and your words may be quoted.',
        board: {
          title: 'Fair and honest',
          lines: [
            'Speak for yourself, unless a group chose you',
            'Say only facts you can back with a source',
            'Be civil, even when others are not',
            'Do not use a child or a neighbor’s story without leave',
          ],
        },
      },
      {
        check: {
          ask: 'You came alone but want your comment to sound bigger. What is honest?',
          replies: [
            'Say “we, the residents” as if you speak for the street',
            'Say “I live on Alder Street”, and name neighbors only if they agreed to be named',
            'Invent a petition number to add weight',
          ],
          right: 1,
          why: 'Claiming to speak for others who did not agree is false. If you collect real signatures or real letters, you can say so with the real count.',
        },
      },
      {
        lab: {
          title: 'Give the comment',
          at: 1,
          intro: 'Step up to the lectern. Fatima holds the clock, and Wen sits as the council. You have two minutes for item 7.',
          steps: [
            {
              do: 'State who you are',
              see: 'You say, “I am Sam Ortiz, I live at 14 Alder Street, and I support item 7.” Wen nods and leans forward. He now knows who you are and what you want.',
            },
            {
              do: 'Choose your fact',
              ask: 'Which fact is best for the comment?',
              replies: [
                'Everyone says the street is a death trap',
                'The crossing guard counted about 40 children crossing each morning',
                'Some people drive too fast',
              ],
              right: 1,
              why: 'It is specific and checkable, and it names who counted. “Everyone says” and “some people” cannot be checked and carry no weight.',
            },
            {
              do: 'Make your ask',
              see: 'You say, “Please vote yes on item 7.” Fatima’s lamp is still green at 1:40. You thank them and sit. They remember the number and the request.',
            },
          ],
          record: 'In your own words: what in your comment would a council member remember the next day?',
          after: 'A short, specific comment with one clear ask is the one a council can act on.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would prepare and give a two-minute public comment on an agenda item.',
          look: ['agenda', 'position', 'fact', 'ask', 'copy'],
          model: 'I would read the agenda and staff report, then name myself, state my position by item number, give one fact and one human detail, make a specific ask, and thank them. I would bring a written copy for the record and speak only for myself.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your comment',
          kind: 'write',
          prompt: 'Write a public comment of about 90 to 140 words on a local issue you care about. Give your name and who you are, your position, one fact, and a clear ask.',
          starter: 'I think the city should do something. Things are bad and everyone is upset, so please fix it soon.',
          tests: [
            { name: 'Between 90 and 140 words', words: [90, 140] },
            { name: 'Gives a name and where you live or work (I am…, I live…)', uses: 'I am [A-Z]|my name is|I live|I work|I am a|I’m a|I\'m a', flags: '' },
            { name: 'States a position (support, oppose, ask you to)', uses: 'support|oppose|urge|ask you to|ask the council', flags: 'i' },
            { name: 'Includes a number or count as a fact', uses: '\\d', flags: '' },
            { name: 'Makes a specific ask (vote, approve, add, fund)', uses: 'vote|approve|add|fund|install|reject|pass', flags: 'i' },
            { name: 'Thanks the council', uses: 'thank', flags: 'i' },
            { name: 'No attack on the council', lacks: 'incompetent|useless|stupid|corrupt|idiots', flags: 'i' },
          ],
          hints: [
            'Open with your name and where you live, then the item you support or oppose.',
            'Give one number you could source, one small true picture, then “Please vote yes” and “Thank you.”',
          ],
          solution: 'Good evening. I am Sam Ortiz, and I live at 14 Alder Street. I support item 7, the flashing crosswalk near the elementary school. Last month the crossing guard counted about 40 children crossing each morning, with cars passing at full speed. Every day I watch a first grader cross with a backpack bigger than she is, and I hold my breath. A beacon costs little compared with a single injury, and it works every day the guard is not there. Please vote yes on item 7 tonight. Thank you for your time and for listening.',
          review: 'Does the comment name the speaker, take a position, give one checkable fact, make one clear ask and thank the council, all within about two minutes? It should be civil and speak only for the writer.',
          after: 'Read it aloud with a timer. If it passes two minutes, cut the weakest sentence.',
        },
      },
    ],
    recap: [
      'Read the agenda and the staff report first, then speak to the item actually being decided.',
      'A two-minute comment: who you are, your position, one reason, one fact and one human detail, a specific ask, thanks.',
      'Budget words from the limit (minutes × 130, then a little under) and leave a written copy for the record.',
      'Speak for yourself, say only what you can source, and stay civil.',
    ],
    words: [
      { term: 'agenda', means: 'the posted list of items a meeting will take up' },
      { term: 'public comment', means: 'the time set aside for residents to speak to a public body' },
      { term: 'staff report', means: 'the written background and recommendation behind an agenda item' },
      { term: 'advocacy', means: 'speaking or acting to support a cause' },
      { term: 'public record', means: 'documents and statements kept openly on file' },
    ],
    homework: {
      deed: 'Write a real public comment or letter to a local body',
      how: '1. Find a real item from a city, school board or campus group on its website (many post agendas). 2. Read its staff report or summary. 3. Write a 2-minute comment of about 230 words with your name, position, one sourced fact, one true detail and a clear ask. 4. Time it aloud. 5. If you want, send it to the clerk as a written comment. Keep your copy.',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm203-11',
    title: 'Honest marketing copy',
    minutes: 13,
    goals: [
      'Check each claim in a piece of copy against its proof',
      'Know the basic U.S. rules on claims, discounts and endorsements',
      'Rewrite an unsupported claim so it is true and still persuasive',
    ],
    steps: [
      {
        say: 'Marketing is persuasion at scale. Today’s case: your manager at a small company asks you to write a web page for a reusable water bottle.',
        board: {
          title: 'COMM 203 · Lesson 11: Honest copy',
          lines: [
            'List every claim, then find its proof',
            'The rules: truthful, not misleading, backed up',
            'Discounts and endorsements need care',
            'Rewrite what you cannot prove',
          ],
        },
      },
      { say: 'The draft says, “Keeps drinks ice cold for 24 hours. Save 30% today. Loved by thousands.” Each is a claim, and each needs proof behind it.' },
      {
        say: 'Professionals use a claims table. It is a simple document, often a Google Sheet or a Word table, with one row for each claim.',
        board: {
          title: 'The claims table',
          lines: [
            'Claim: “Keeps drinks cold for 24 hours”',
            'Proof: a written test, with date and conditions',
            'Source: who ran it, where the file is',
            'Verdict: ok, change, or cut',
          ],
        },
      },
      { say: 'In the U.S., the Federal Trade Commission (FTC) says ads must be truthful and not misleading, and a seller needs evidence before making a claim.' },
      { say: 'That applies to ads, web pages and social posts alike. Small companies are covered too, and being small is no defense.' },
      {
        check: {
          ask: 'Your page says “Keeps drinks cold for 24 hours.” The only test kept ice for 12 hours. What should you do?',
          replies: [
            'Keep the claim, since customers like it',
            'Change it to what the test showed, such as “kept ice for 12 hours in our test”',
            'Say “up to 48 hours” to be safe',
          ],
          right: 1,
          why: 'A claim must match its proof, and “in our test” says how it was measured. Inflating the number is exactly what the rule is meant to stop.',
        },
      },
      { say: 'Next, the discount. The page says “Save 30%”: the bottle was $40 and is now $30. The “was” price must be one truly charged.' },
      {
        solve: {
          title: 'Is it really 30% off',
          prompt: 'A bottle was $40 and is now $30. The page says “Save 30%”. What percent off is it, really?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Savings = $40 − $30.',
            'Divide the savings by the original price, $40.',
          ],
          solution: 'Savings = 40 − 30 = $10. 10 ÷ 40 = 0.25, or 25%. The claim “30% off” is wrong. The honest copy says “Save 25%” or “Save $10”.',
          after: 'A small slip in the math becomes a false claim. Always check the numbers before they go live.',
        },
      },
      {
        say: 'Endorsements and reviews are the next risk. Reviews must come from real customers and reflect real experiences.',
        board: {
          title: 'Endorsements and reviews',
          lines: [
            'Paid or free-product posts must disclose the link',
            'Disclosure must be clear: “#ad” or “paid partnership”',
            'Never write fake reviews or pay for good ones',
            'Use real quotes, with permission',
          ],
        },
      },
      { say: 'FTC guidance says a link between seller and endorser, such as payment or free products, must be clearly disclosed. A buried note does not count.' },
      { say: 'The FTC issued a 2024 rule on fake reviews. Rules change, so check the current ones and ask the company’s lawyer when in doubt.' },
      {
        check: {
          ask: 'An influencer gets a free bottle and posts, “Best bottle ever!” with no mention that it was free. What is wrong?',
          replies: [
            'Nothing, since opinions are free speech',
            'She should have disclosed the free product clearly',
            'She should have posted a longer review',
          ],
          right: 1,
          why: 'A viewer weighs a recommendation differently when it was paid for. The connection should be disclosed clearly where people will see it.',
        },
      },
      {
        say: 'Fine print cannot fix a misleading headline. State the condition next to the claim, in plain letters.',
        board: {
          title: 'Conditions go next to the claim',
          lines: [
            '“Free shipping on orders over $75”, not “Free shipping*”',
            '“Save 25% through Friday”, with the true end date',
            'The real “was” price, one actually charged',
            'If you must explain it in a footnote, rewrite the claim',
          ],
        },
      },
      { say: 'None of this makes copy dull. Specific true claims beat vague big ones: “Kept ice 12 hours in our test” beats “Incredible cooling!”' },
      { say: 'Keep the proof where the next person can find it. When a customer or a regulator asks, the claims table is your answer.' },
      {
        lab: {
          title: 'Audit the page',
          at: 0,
          intro: 'Come to the demonstration table. Two lines from the bottle’s draft page are pinned up. We will audit each one with the claims table.',
          steps: [
            {
              do: 'Read the first claim',
              see: 'It reads: “Loved by thousands of customers.” You search the files and find 214 reviews, and nothing else. The proof column is nearly empty.',
            },
            {
              do: 'Fix the claim',
              ask: 'Which rewrite is honest?',
              replies: [
                'Loved by thousands of customers',
                'Rated 4.6 out of 5 by 214 customers',
                'The world’s favorite bottle',
              ],
              right: 1,
              why: 'It gives the real number of reviews and the real rating, and it is still appealing. The others claim more than the files can show.',
            },
            {
              do: 'Read the second claim',
              see: 'It reads: “Free shipping.” Checkout shows free shipping only over $75, and the bottle costs $30. A footnote says “conditions apply”.',
            },
            {
              do: 'Fix the claim',
              ask: 'What should the page say?',
              replies: [
                'Free shipping on orders over $75',
                'Free shipping, conditions apply',
                'Free shipping for everyone',
              ],
              right: 0,
              why: 'It states the condition up front, in the same place as the claim. “Conditions apply” hides the condition, and the last line is simply false.',
            },
          ],
          record: 'In your own words: which claim would you most want checked before it went public, and who would you ask?',
          after: 'That audit took five minutes and saved the company from a complaint. It is a normal part of the job.',
        },
      },
      {
        note: {
          prompt: 'Write one claim you have seen in an ad, the proof it would need, and an honest rewrite.',
          example: 'Claim: “Clinically proven.” Proof: a published study. Rewrite: “In one 8-week study of 60 adults, 40 reported better sleep.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite the claim honestly',
          kind: 'write',
          prompt: 'Rewrite this claim so it matches its proof: “Our bottle keeps drinks ice cold for 24 hours!” The proof: a test kept ice for 12 hours at 70°F. Add the test conditions and a fair benefit.',
          starter: 'Our bottle keeps drinks ice cold for 24 hours! Nothing is better. Buy now!',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Uses the true number (12 hours)', uses: '12 hours|twelve hours|12-hour', flags: 'i' },
            { name: 'Says how it was measured (test, tested, lab)', uses: 'test|tested|lab|measured', flags: 'i' },
            { name: 'Gives the condition (70)', uses: '70', flags: '' },
            { name: 'No 24 hours claim', lacks: '24 hours|24-hour|twenty-four', flags: 'i' },
            { name: 'No unprovable superlative (best, nothing is better, ever)', lacks: 'nothing is better|\\bbest\\b|ever made|world’s|world\'s|greatest', flags: 'i' },
          ],
          hints: [
            'Use the real number and say it was a test: “kept ice for 12 hours in our test.”',
            'Add the condition, 70°F, and a fair benefit such as a cold drink through a long afternoon.',
          ],
          solution: 'In our test at 70°F, this bottle kept ice for 12 hours. That is enough for a cold drink through a long school day or a full afternoon on the trail. We tested it ourselves, and you can read the details on our testing page.',
          review: 'Does the rewrite state the true number (12 hours), say how it was measured and under what conditions, and avoid superlatives it cannot prove? It should still be appealing.',
          after: 'A true specific claim like that is also easier to defend when a customer asks.',
        },
      },
    ],
    recap: [
      'List every claim in a claims table with its proof and source, then mark it ok, change or cut.',
      'In the U.S., the FTC expects ads to be truthful, not misleading and backed by evidence you hold before you publish.',
      'Check the math of a discount, state conditions near the claim, and disclose paid links to endorsers clearly.',
      'Specific, true claims persuade better than inflated ones, and they hold up under questions.',
    ],
    words: [
      { term: 'claim', means: 'a statement in copy that a product does or is something' },
      { term: 'substantiation', means: 'the evidence a seller holds to back up a claim' },
      { term: 'endorsement', means: 'a recommendation by someone other than the seller' },
      { term: 'disclosure', means: 'a clear statement of a connection, such as payment or free goods' },
      { term: 'FTC', means: 'the Federal Trade Commission, which polices unfair or deceptive advertising in the U.S.' },
    ],
    homework: {
      deed: 'Audit a real ad with a claims table',
      how: '1. Pick one real ad or web page of a product. 2. Make a table with columns Claim, Proof needed, Where I looked, Verdict. 3. List at least five claims, including any price or discount. Check what you can: the math of a discount, any condition in fine print, whether endorsements disclose. 4. Rewrite one claim honestly. Keep your table. You are only auditing, not accusing anyone.',
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm203-12',
    title: 'Making your case at work',
    minutes: 13,
    goals: [
      'Write a one-page proposal that leads with the bottom line',
      'Show costs and benefits in numbers your manager can check',
      'Handle a no, a maybe or a delay without burning the bridge',
    ],
    steps: [
      {
        say: 'At work, persuasion is mostly written and aimed at one busy person. Today’s case: you want your manager, Ravi, to approve a $240 online course.',
        board: {
          title: 'COMM 203 · Lesson 12: Your case at work',
          lines: [
            'Lead with the bottom line',
            'Cost, benefit and risk in numbers',
            'Make it easy to say yes: small and clear',
            'Handle a no and keep the bridge',
          ],
        },
      },
      { say: 'Ravi gets about a hundred emails a day. He will decide in the first few lines whether to read on, so you must put the ask there.' },
      {
        say: 'People in business call this BLUF, bottom line up front. It began in military writing and is common in offices now.',
        board: {
          title: 'A one-page proposal',
          lines: [
            'Bottom line: what you ask and by when',
            'Why: the problem it solves, with one number',
            'Cost and benefit: a small table',
            'Risks and what you will do about them',
            'Next step: the decision you need, and the date',
          ],
        },
      },
      { say: 'The tools are ordinary: email for the short ask, a one-page memo in Google Docs or Word, and a small spreadsheet for cost and benefit.' },
      { say: 'Start from the manager’s goal, not your wish. Ravi cares about errors in monthly reports. Your course matters because it cuts those errors.' },
      {
        solve: {
          title: 'The payback',
          prompt: 'The course costs $240. You estimate it saves rework worth $20 a week. How many weeks until it has paid for itself?',
          answer: 12,
          unit: 'weeks',
          hints: [
            'Payback weeks = cost ÷ weekly saving.',
            '240 ÷ 20.',
          ],
          solution: '240 ÷ 20 = 12 weeks. After about three months the course has paid for itself, if your $20 estimate is right.',
          after: 'Give Ravi your assumption in plain words: “I estimate $20 a week, based on last month’s rework.” Then he can adjust it.',
        },
      },
      {
        check: {
          ask: 'Which line best opens your email to Ravi?',
          replies: [
            'I have been thinking a lot lately about my growth here…',
            'Could I take a $240 course by March 15? It should cut rework by about $20 a week.',
            'You should really invest in your staff more.',
          ],
          right: 1,
          why: 'It states the ask, the cost, the date and the benefit in two sentences. The first buries the ask, and the last lectures the person whose yes you need.',
        },
      },
      {
        say: 'Make it easy to say yes. Small, clear and reversible requests are easier to approve than big ones.',
        board: {
          title: 'Easy to say yes',
          lines: [
            'Small: one course, not a whole program',
            'Reversible: “Let me try it and report back in a month”',
            'Clear: the cost, the date and who covers the work',
            'Name the risk yourself, with your answer to it',
          ],
        },
      },
      { say: 'Naming the risk first, such as “I will study at lunch so it does not affect my hours”, answers the doubt before Ravi has to raise it.' },
      { say: 'Offer a way to check the result: a before-and-after report, a count, a date to review. Proof afterward makes the next request easier.' },
      { say: 'Timing matters here too. Ask before the budget is set, not after, and not on a day when the team is in a crunch. That is kairos at work.' },
      {
        say: 'Now, what if the answer is no, or later? How you take it decides the next request.',
        board: {
          title: 'When the answer is not yes',
          lines: [
            'Thank them for the time',
            'Ask: “What would make this an easy yes?”',
            'Ask when to raise it again, then do so',
            'Do not go over their head without telling them',
          ],
        },
      },
      {
        check: {
          ask: 'Ravi says, “Not this quarter. Budget is tight.” What is the best reply?',
          replies: [
            'Then I will ask his boss instead',
            'Thanks. Could I raise it again in July, and is there a cheaper option you would back?',
            'That is unfair, since others got courses',
          ],
          right: 1,
          why: 'It keeps the relationship, learns the real obstacle and sets a time to return. Going around him, or complaining, closes the door.',
        },
      },
      { say: 'Write it so Ravi could forward it without editing. If he must explain your case to his own boss, a clear page does the talking for you.' },
      { say: 'Be straight about the numbers. If your estimate is a guess, say “estimate”. Managers forgive a guess and remember an exaggeration.' },
      {
        lab: {
          title: 'Meet the manager’s doubts',
          at: 2,
          intro: 'Take a seat with the listeners. Wen plays Ravi. He will raise three doubts, and you choose how to meet each one.',
          steps: [
            {
              do: 'Hear his first doubt',
              see: 'Wen says, “It is a lot of money, and I cannot see the payoff.” He folds his arms and waits.',
            },
            {
              do: 'Choose your reply',
              ask: 'Which reply works best?',
              replies: [
                'It will definitely pay off',
                'By my estimate it pays back in 12 weeks, from last month’s rework; here is the sheet',
                'Other people get courses, so I should too',
              ],
              right: 1,
              why: 'It answers with a number and an assumption he can check. “Definitely” promises more than you know, and comparing yourself to others turns it into a quarrel.',
            },
            {
              do: 'Hear his second doubt',
              see: 'Wen says, “And who covers your work while you study?” You say you will take the lessons at lunch, and Wen relaxes. The risk now has an answer.',
            },
            {
              do: 'Close the meeting',
              see: 'You say, “If you are comfortable, I would like to start March 15 and show you a before-and-after report in April.” Wen nods and says, “Send me the page.”',
            },
          ],
          record: 'In your own words: what one doubt would your own manager raise, and how would you answer it with a number?',
          after: 'Know the doubts and answer them in numbers, and a request stops being a favor. It becomes a decision.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would ask a manager for something, from the first line to handling a no.',
          look: ['bottom line', 'cost', 'benefit', 'risk', 'next step'],
          model: 'I would open with the ask and date, then give the problem with one number, a small cost and benefit table, and the risk with my answer to it. I would say what decision I need, and if the answer is no I would thank them and ask when to try again.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the ask',
          kind: 'write',
          prompt: 'Write a short email to a manager asking for something small (a course, a tool, a schedule change). Lead with the ask, give a cost or time and one benefit with a number, name one risk, and suggest a date.',
          starter: 'Hi, I was wondering if maybe there is any chance I could possibly get something at some point. Let me know what you think.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Opens with a greeting and the ask (could I, may I, I would like)', uses: '^\\s*(Hi|Hello|Dear)[^\\n]*\\n+[^\\n]*(could I|may I|can I|I would like|I’d like|I\'d like|I am asking|I’m asking|I\'m asking)', flags: 'i' },
            { name: 'Gives a cost or time with a number', uses: '\\$\\d|\\d+\\s*(hours?|weeks?|minutes?|days?)', flags: 'i' },
            { name: 'Names a benefit', uses: 'save|cut|reduce|fewer|faster|improve|help', flags: 'i' },
            { name: 'Names a risk or concern', uses: 'risk|concern|cover|so that it does not|without affecting|will not affect|won’t affect|won\'t affect|outside', flags: 'i' },
            { name: 'Suggests a date or time', uses: 'monday|tuesday|wednesday|thursday|friday|next week|by (the )?\\w+ \\d|january|february|march|april|may \\d|june|july|august|september|october|november|december', flags: 'i' },
            { name: 'No vague hedging (maybe, possibly, at some point)', lacks: 'maybe|possibly|at some point|any chance', flags: 'i' },
          ],
          hints: [
            'After the greeting, put the ask in the first line: “Could I take a $240 spreadsheet course by March 15?”',
            'Then one benefit with a number, one risk with your answer (“I will study at lunch”), and a date for a decision.',
          ],
          solution: 'Hi Ravi,\n\nCould I take a $240 online spreadsheet course starting March 15? Last month we spent about five hours fixing report errors, and I expect the course to cut that by half, which saves roughly $20 a week. My concern is coverage, so I will do the lessons at lunch and outside my hours. Could you let me know by Friday? I will show you a before-and-after report in April.\n\nThank you,\nSam',
          review: 'Does the email open with the ask, give a cost and a benefit in numbers, name a risk with an answer, and suggest a date? It should be short, direct and polite, with no hedging.',
          after: 'That email is easy to say yes to, and easy to say a clear no to. Both are good outcomes.',
        },
      },
    ],
    recap: [
      'At work, lead with the bottom line: the ask, the date and one reason in the first lines.',
      'Show cost, benefit and risk in numbers your manager can check, and say which are estimates.',
      'Make yes easy with a small, reversible request, and answer the likely doubt before it is raised.',
      'If the answer is not yes, thank them, ask what would change it and when to return. Do not go over their head.',
    ],
    words: [
      { term: 'BLUF', means: 'bottom line up front: put the main point or ask first' },
      { term: 'proposal', means: 'a short written case for a decision' },
      { term: 'payback period', means: 'the time it takes for savings to cover a cost' },
      { term: 'estimate', means: 'a reasoned guess that you label as a guess' },
      { term: 'stakeholder', means: 'a person affected by or deciding on a plan' },
    ],
    homework: {
      deed: 'Write a one-page proposal for a real small request',
      how: '1. Choose a real request to a boss, teacher, club officer or landlord: a tool, a schedule change, a small budget. 2. Write one page: bottom line and date first, the problem with one number, a three-line cost and benefit table, one risk with your answer, and the decision you need. 3. Label any guess as an estimate. 4. Send it if you wish. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm203-13',
    title: 'Project: plan your case',
    minutes: 12,
    goals: [
      'Choose a small, real change and the person who can say yes',
      'Map what that person cares about and what they will doubt',
      'Write a one-sentence ask and a plan for the proof',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. For four lessons you will build one real case for one real change, and deliver it to the person who can say yes.',
        board: {
          title: 'COMM 203 · Lesson 13: Plan your case',
          lines: [
            'The project: a one-page proposal and a 3-minute talk',
            'Lesson 13 plan it · 14 build it',
            'Lesson 15 test it · 16 deliver and show it',
            'Every homework is that step, done in real life',
          ],
        },
      },
      { say: 'You will keep what you make. By Lesson 16 you will have a page, a recording and a story you can tell on a résumé or in an interview.' },
      {
        say: 'Choose the change carefully. A good project passes four tests.',
        board: {
          title: 'Four tests for your change',
          lines: [
            'Small: you can ask for it in three minutes',
            'Real: you truly want it',
            'Yours to ask: one person or group can say yes',
            'Soon: you can get an answer within a few weeks',
          ],
        },
      },
      { say: 'Good examples: moving a club meeting, a schedule change at work, a chore plan with roommates, a new tool for a team, a proposal for a school group.' },
      { say: 'Too big: “fix the university” or “change how the country votes”. No single person can say yes, and four sittings will not finish them.' },
      {
        check: {
          ask: 'Which is the best project for four short sittings?',
          replies: [
            'Persuade my city to rebuild its transit system',
            'Ask my club board to move our meeting to 6 p.m.',
            'Convince everyone to be kinder',
          ],
          right: 1,
          why: 'It is small, real, has a named group that can say yes, and could be settled in weeks. The others are too big or have no one who can decide.',
        },
      },
      { say: 'Next, name the decision-maker by name, or by role if you do not know the name. If a group decides, name the group and when it meets.' },
      {
        say: 'Then make a one-page map of that person. You learned the skill in Lesson 5. Now you use it on a real person.',
        board: {
          title: 'Map the decision-maker',
          lines: [
            'Goal: what do they want to achieve?',
            'Worry: what will they fear or doubt?',
            'Words: the phrases they use themselves',
            'Moment: when are they most able to listen?',
          ],
        },
      },
      { say: 'Fill the map from real sources. Ask someone who knows them, read what they have written or said in public, or simply ask them an open question.' },
      {
        say: 'Now write your claim as one sentence. It names who, what and by when. Everything else will serve it.',
        board: {
          title: 'The one-sentence ask',
          lines: [
            'I ask [who] to [do what] by [when].',
            '“I ask the club board to move meetings to 6 p.m. from March.”',
            'A policy claim: it says what should be done',
          ],
        },
      },
      { say: 'Then plan your proof. You will want two numbers, one short true story, one source you can name, and the best objection with your reply.' },
      {
        check: {
          ask: 'Which sentence is the best one-sentence ask?',
          replies: [
            'I think our meetings could be better somehow',
            'I ask the board to move our weekly meeting to 6 p.m. starting March 4',
            'Everyone should care more about the club',
          ],
          right: 1,
          why: 'It names who decides, what they should do and by when. The others are wishes, and nobody can say yes to a wish.',
        },
      },
      { say: 'Pick a change where you could accept a no. If you cannot live with the answer being no, you will be tempted to push too hard, and honesty suffers.' },
      { say: 'Finally, set dates. Put four sittings in your calendar, one for each lesson, and a date by which you hope to ask.' },
      {
        note: {
          prompt: 'Write your one-sentence ask, the name or role of the person who can say yes, and the one thing you think they worry about most.',
          example: 'I ask Ms. Park, my shift manager, to move my shift to 9 a.m. from April. She worries about coverage at the front desk.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write a short plan for your project: your one-sentence ask, who decides, one thing they care about, one number you will look for, and the best objection.',
          starter: 'My project is about changing something. I will talk to people and see what happens.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Contains the ask (“I ask” or “I will ask”)', uses: 'I (will )?ask', flags: 'i' },
            { name: 'Says when (a date, month or weekday)', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may\\b|june|july|august|september|october|november|december|this week|next week|by the end', flags: 'i' },
            { name: 'Names what the decider cares about (cares, worries, wants, goal)', uses: 'cares?|worr(y|ies)|wants?|goal|concern', flags: 'i' },
            { name: 'Plans a number to find (count, survey, measure, cost, hours)', uses: 'count|survey|measure|cost|hours?|minutes?|how many|number', flags: 'i' },
            { name: 'Names the best objection', uses: 'objection|they may say|might say|will say|could say|worry that|may worry', flags: 'i' },
          ],
          hints: [
            'Begin with “I ask [who] to [do what] by [when].”',
            'Then one sentence on what they care about, a number you will count, and the objection you expect.',
          ],
          solution: 'I ask the club board to move our weekly meeting to 6 p.m. starting in March. The treasurer, who decides, cares most about attendance and about not losing the room. I will count how many members came to the last eight meetings and survey everyone about which time works. The best objection is that the room is booked at 6, so I will check with the front desk this week and ask about the other room.',
          review: 'Does the plan state a clear ask with a date, name who decides, say what they care about, plan one number to look for and name the best objection? It should be specific and doable in a few weeks.',
          after: 'That plan is your map for the next three lessons. Keep it where you can see it.',
        },
      },
    ],
    recap: [
      'Choose a change that is small, real, yours to ask and soon, with a person or group who can say yes.',
      'Map the decision-maker: their goal, their worry, their words and the best moment.',
      'Write one sentence: I ask [who] to [do what] by [when].',
      'Plan the proof: two numbers, one short true story, one named source and the best objection with a reply.',
    ],
    words: [
      { term: 'decision-maker', means: 'the person or group who can say yes to your request' },
      { term: 'scope', means: 'how big a project is; a good one is small enough to finish' },
      { term: 'one-sentence ask', means: 'a single line that says who, what and by when' },
      { term: 'project plan', means: 'the steps and dates you will follow to finish' },
    ],
    homework: {
      deed: 'Plan your project: the ask, the decider and the proof',
      how: '1. Choose your small, real change using the four tests. 2. Write your one-sentence ask: I ask [who] to [do what] by [when]. 3. Name the decision-maker and write their goal, worry and words on a half page. 4. List two numbers you will look for, one source and the best objection. 5. Put four sittings in your calendar. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm203-14',
    title: 'Project: build the case',
    minutes: 13,
    goals: [
      'Collect real evidence in a log with its source',
      'Draft a one-page proposal in the working order',
      'Turn the same material into a talk outline',
    ],
    steps: [
      {
        say: 'Today you build the case itself. You gather proof first, then draft the page and the talk from the same material.',
        board: {
          title: 'COMM 203 · Lesson 14: Build the case',
          lines: [
            'Keep an evidence log',
            'Draft the one-page proposal first',
            'Lift the best parts into a talk outline',
            'Rough and complete beats polished and half done',
          ],
        },
      },
      {
        say: 'Start with an evidence log. It is a table that tells you what you have, where it came from and how strong it is.',
        board: {
          title: 'The evidence log',
          lines: [
            'Claim it supports: “Attendance is falling”',
            'Fact or number: “Eight meetings, average 11 present”',
            'Source and date: “my own count, March 1”',
            'Strength: strong, fair or weak',
          ],
        },
      },
      { say: 'Real evidence can be your own. A tally from your own week is genuine if you say how you got it: what you counted, over what days, by what method.' },
      { say: 'For a number from the internet, prefer an official or well-known source and note the date. If you cannot name where it came from, do not use it.' },
      {
        check: {
          ask: 'Which evidence log entry is best?',
          replies: [
            'Lots of people agree this is a problem',
            'Timed my commute on 5 days in March: 22, 25, 19, 31 and 28 minutes (my own phone clock)',
            'Studies show this is bad, I think',
          ],
          right: 1,
          why: 'It gives specific numbers, the dates and how they were measured, so anyone can check it. The others cannot be traced to anything.',
        },
      },
      {
        solve: {
          title: 'Average your own tally',
          prompt: 'You timed a commute on five days: 22, 25, 19, 31 and 28 minutes. What is the average, in minutes?',
          answer: 25,
          unit: 'minutes',
          hints: [
            'Add the five numbers, then divide by five.',
            '22 + 25 + 19 + 31 + 28 = 125.',
          ],
          solution: '22 + 25 + 19 + 31 + 28 = 125. 125 ÷ 5 = 25 minutes. Say “about 25 minutes, over five days in March”, so listeners know how many days stand behind it.',
          after: 'Five days is a small sample. Say so, and the number is honest and still useful.',
        },
      },
      {
        say: 'Now draft the one-page proposal. You practiced this in Lesson 12. Use the same order.',
        board: {
          title: 'The one-page proposal',
          lines: [
            'Bottom line: your ask and date, in the first lines',
            'Problem: what is wrong now, with one number',
            'Plan, with cost and benefit',
            'Risk and your answer, then the decision you need',
          ],
        },
      },
      { say: 'Draft the page first. It forces you to state the claim, and you can lift its best sentences into your talk.' },
      { say: 'The page and the talk use the same material in two forms. The page is for a reader who can look back. The talk is for a listener who hears once.' },
      {
        check: {
          ask: 'What belongs in the talk, but not all of it on the page?',
          replies: [
            'Every table, source and detail',
            'One problem, one plan and one ask, said simply, with the page as the backup',
            'Only the jokes',
          ],
          right: 1,
          why: 'A listener hears once and cannot go back, so the talk carries one problem, one plan and one ask. Details live on the page for those who want them.',
        },
      },
      {
        say: 'Write the best objection and your reply. Put the objection in words a supporter of the other side would use.',
        board: {
          title: 'Objection and reply',
          lines: [
            'Objection: “The room is booked at 6 p.m.”',
            'Concede what is true: “It is booked on Tuesdays.”',
            'Reply with a fact or a better plan: the second room is free',
            'One objection, answered well, beats five answered badly',
          ],
        },
      },
      { say: 'Read each sentence of the page and ask whether the reader could act on it. If a sentence only sounds wise, it is clutter, so cut it.' },
      { say: 'Write the numbers in a form a reader can check at a glance: “11 of 25 members”, not “less than half”. Exact beats vague, every time.' },
      { say: 'Add a short list of sources at the foot of the page, such as “Sources: my own count, March 1; the front desk’s room schedule”.' },
      { say: 'Do not polish yet. A rough but complete draft beats a perfect half. Lesson 15 is for testing and improving.' },
      {
        explain: {
          ask: 'Explain how you gathered and organized your evidence, and how the page and the talk differ.',
          look: ['evidence', 'source', 'number', 'page', 'talk'],
          model: 'I kept a log of each fact with its number, source and date, and rated how strong it was. I drafted the page first with the ask at the top, then lifted one problem, one plan and one ask into a shorter talk for listening.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the problem paragraph',
          kind: 'write',
          prompt: 'Write the problem paragraph of your proposal: what is wrong now, with one real number, how you got it, and why it matters to the decision-maker.',
          starter: 'There is a problem and it is bad. Many people are affected and something should be done.',
          tests: [
            { name: 'Between 55 and 120 words', words: [55, 120] },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Says how you got it (counted, timed, asked, surveyed, measured)', uses: 'counted|timed|asked|surveyed|measured|tracked|checked|logged|according to', flags: 'i' },
            { name: 'Ties it to the decision-maker (you, your, board, manager, team)', uses: '\\b(you|your|board|manager|team|teacher|landlord)\\b', flags: 'i' },
            { name: 'Says why it matters (because, which means, so)', uses: 'because|which means|so that|that means|as a result', flags: 'i' },
            { name: 'No vague “many people” filler', lacks: 'many people|everyone knows|a lot of people|lots of people', flags: 'i' },
          ],
          hints: [
            'Say what you counted or timed, over what days, and the result.',
            'Then say what it means for the person deciding: lost time, money, attendance or trust.',
          ],
          solution: 'I counted who came to our last eight meetings, and the average was only 11 of our 25 members. At 5 p.m., most members are still in class or at work. This matters to the board, because a club that half its members cannot attend cannot make fair decisions or recruit new people. The same count shows that 14 members said they could come at 6.',
          review: 'Does the paragraph state one real number, say how it was found, and connect the problem to what the decision-maker cares about? It should be specific, honest about its sample, and brief.',
          after: 'Put that paragraph into your page and your talk. It is the heart of the need.',
        },
      },
    ],
    recap: [
      'Keep an evidence log: the claim it supports, the number, the source and date, and how strong it is.',
      'Your own counts and timings are real evidence when you say how you got them and how few there were.',
      'Draft the one-page proposal first, in the working order: bottom line, problem, plan, risk, decision needed.',
      'The talk is the same material for listeners: one problem, one plan and one ask. Do not polish before you test.',
    ],
    words: [
      { term: 'evidence log', means: 'a table of each fact, its source and date, and how strong it is' },
      { term: 'source', means: 'where a fact came from, named so others can check it' },
      { term: 'sample size', means: 'how many cases or days a number rests on' },
      { term: 'draft', means: 'a first full version, not yet polished' },
    ],
    homework: {
      deed: 'Build your evidence log and draft the one-page proposal',
      how: '1. Make an evidence log with at least four rows: claim, fact or number, source and date, strength. Get at least one number by your own count, timing or short survey. 2. Draft your one-page proposal: bottom line, problem with a number, plan with cost and benefit, risk and your answer, decision needed. 3. Add a Sources line. 4. Write a 5-line outline of the 3-minute talk. Keep the log and the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm203-15',
    title: 'Project: test and improve',
    minutes: 13,
    goals: [
      'Test your case four ways before you deliver it',
      'Rehearse, time and count your fillers',
      'Ask for feedback that tells you something and act on it',
    ],
    steps: [
      {
        say: 'A draft is not done until someone has tried to break it. Today you test your case before the person you are asking ever sees it.',
        board: {
          title: 'COMM 203 · Lesson 15: Test and improve',
          lines: [
            'Four tests: evidence, fallacies, timing, a fresh listener',
            'Fix the weakest part first',
            'Change at most three things after feedback',
            'Stop when it passes, not when it is perfect',
          ],
        },
      },
      {
        say: 'Here are the four tests. You already know each from earlier lessons.',
        board: {
          title: 'The four tests',
          lines: [
            'Evidence: the five questions from Lesson 6',
            'Fallacies: the lists from Lessons 3 and 7',
            'Timing and sound: say it aloud, with a clock',
            'A fresh listener: someone who has not seen it',
          ],
        },
      },
      { say: 'For evidence, run each number through the five questions: who says it, how many, how recent, how like your case, and what is missing.' },
      { say: 'For fallacies, read your page like a critic. Look for a wrong authority, a false dilemma, cherry-picked numbers and loaded words.' },
      {
        check: {
          ask: 'Your page says, “Everyone agrees the meeting time is terrible.” What is the best fix?',
          replies: [
            'Keep it, since it sounds strong',
            'Replace it with your count: “14 of the 25 members told me 6 p.m. works better”',
            'Add “obviously” to make it stronger',
          ],
          right: 1,
          why: '“Everyone agrees” cannot be checked and invites a challenge. Your real count is specific, honest and harder to dismiss.',
        },
      },
      { say: 'Check your numbers twice. Do any percentages mix up points and percent? Is every “was” price real? Does every total add up?' },
      {
        solve: {
          title: 'Fillers per minute',
          prompt: 'You record your three-minute talk and count 21 filler words (ums, likes, you-knows). How many fillers per minute is that?',
          answer: 7,
          unit: 'per minute',
          hints: [
            'Fillers per minute = total fillers ÷ minutes.',
            '21 ÷ 3.',
          ],
          solution: '21 ÷ 3 = 7 fillers a minute. Record again after replacing each filler with a quiet pause, and watch the number fall.',
          after: 'A number you can watch drop is a good way to see yourself improving.',
        },
      },
      {
        lab: {
          title: 'Rehearse and be heard',
          at: 1,
          intro: 'Step up to the lectern. You will give your three-minute case to Fatima and Wen, who will time you and tell you what they heard.',
          steps: [
            {
              do: 'Give the talk once',
              see: 'Fatima’s lamp is green until 2:30 and yellow at 2:45. You finish at 3:20, twenty seconds over. Wen writes something down and looks up.',
            },
            {
              do: 'Cut to fit',
              ask: 'What should you cut to save twenty seconds?',
              replies: [
                'The ask at the end',
                'A second example that repeats your first',
                'The only number in the talk',
              ],
              right: 1,
              why: 'A repeated example adds length and no new proof. Your ask and your best number are what the talk is for, so those stay.',
            },
            {
              do: 'Ask Wen one question',
              see: 'You ask, “What did I ask you to do?” Wen says, “Move the meeting to six.” That is exactly right. Your ask is clear.',
            },
            {
              do: 'Choose the next fix',
              ask: 'Wen says the middle lost him. What do you do?',
              replies: [
                'Tell him he was not listening',
                'Shorten the middle and add a pause before the plan',
                'Add more detail to the middle',
              ],
              right: 1,
              why: 'A listener who got lost is information about the talk, not about the listener. Shorter and clearer is the usual cure.',
            },
          ],
          record: 'In your own words: what did a listener tell you about your case that you could not see yourself?',
          after: 'That is the value of a fresh listener. They find what you cannot see.',
        },
      },
      {
        say: 'Ask for feedback in a way that gets something useful. “Was it good?” gets a polite yes, so ask specific questions.',
        board: {
          title: 'Questions for a fresh listener',
          lines: [
            'What did I ask you to do?',
            'Which part lost you, or felt too long?',
            'What would make you say yes?',
            'Was anything unclear, unfair or too strong?',
          ],
        },
      },
      { say: 'When feedback comes, do not defend yourself. Write it down and say thank you. Decide later what to change, since arguing teaches people to stay quiet.' },
      {
        check: {
          ask: 'Which is the best question to ask a friend after your rehearsal?',
          replies: [
            'Wasn’t that great?',
            'What did I ask you to do, and which part lost you?',
            'You liked it, right?',
          ],
          right: 1,
          why: 'It tests whether the ask came through and shows where the talk weakened. Leading questions get comfort, not information.',
        },
      },
      {
        say: 'After feedback, change at most three things. Too many changes at once make a mess, and you cannot tell what helped.',
        board: {
          title: 'At most three changes',
          lines: [
            '1. Your weakest piece of evidence',
            '2. Your weakest reason, or the one that confused',
            '3. Your least clear ask',
            'Everything else waits for the next round',
          ],
        },
      },
      { say: 'Choose the listener well: someone honest, who will tell you the truth, and ideally someone who is a bit like the person you will ask.' },
      { say: 'Ask your listener to say your ask back in their own words. If they cannot, the problem is in your talk, not in their ears.' },
      { say: 'Read your page aloud to yourself once, too. Any sentence you stumble on is a sentence a reader will stumble on. Simplify it.' },
      { say: 'Know when to stop. You are done when a fresh listener can say your ask back correctly, the time fits, and you can answer the best objection.' },
      {
        note: {
          prompt: 'Write the three questions you will ask your fresh listener, and the one change you most expect to make.',
          example: 'Questions: What did I ask? Where did you get lost? Would you say yes? Likely change: shorten the middle and cut one example.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten the ask',
          kind: 'write',
          prompt: 'Rewrite this weak close into a clear, short ask with a deadline and one easy way for the decider to say yes. Keep it honest.',
          starter: 'So that is my idea. I hope you will think about it and maybe we can talk about it sometime. Thanks.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Makes a clear ask (could you, will you, please, I ask)', uses: 'could you|would you|will you|please|I ask|I’d like|I\'d like', flags: 'i' },
            { name: 'Gives a date or deadline', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|this week|next week|by (the )?\\w+ \\d+|january|february|march|april|may \\d|june|july|august|september|october|november|december', flags: 'i' },
            { name: 'Offers an easy yes (a trial, a first step, one month, a pilot)', uses: 'trial|try|pilot|first step|one month|one week|for a month|for a week|start with|small', flags: 'i' },
            { name: 'No vague hedging (maybe, sometime, I hope)', lacks: 'maybe|sometime|I hope|think about it', flags: 'i' },
          ],
          hints: [
            'Replace “I hope you will think about it” with “Could you approve this by Friday?”',
            'Make yes easy: “Let’s try it for one month and I will report back.”',
          ],
          solution: 'Could you approve the 6 p.m. meeting time by Friday, March 8? Let’s try it for one month, starting with the next two meetings. I will count attendance and bring the numbers to the April board meeting, and we can switch back if it does not help. Thank you for considering it.',
          review: 'Does the close make one clear ask, give a deadline, offer an easy first step and avoid vague hedges? It should be short, polite and honest.',
          after: 'A clear ask with an easy first step is the one decision-makers find easiest to say yes to.',
        },
      },
    ],
    recap: [
      'Test the case four ways: evidence, fallacies, timing and sound, and a fresh listener.',
      'Run every number through the five questions, and check percentages and prices twice.',
      'Ask specific questions for feedback, do not defend, and change at most three things.',
      'You are done when a fresh listener can say your ask back, the time fits, and you can answer the best objection.',
    ],
    words: [
      { term: 'fresh listener', means: 'a person who has not seen your case and can say what they heard' },
      { term: 'feedback', means: 'a listener’s honest report of what worked and what did not' },
      { term: 'rehearsal', means: 'practicing aloud, with a clock, before the real thing' },
      { term: 'pilot', means: 'a small trial run of an idea before committing fully' },
    ],
    homework: {
      deed: 'Test your case and rehearse it for a fresh listener',
      how: '1. Run each number in your page through the five evidence questions, and scan the page for fallacies. Fix what fails. 2. Rehearse your 3-minute talk aloud, record it and count the fillers per minute. 3. Give it to one person who has not seen it. Ask them: What did I ask you to do? Which part lost you? What would make you say yes? 4. Make at most three changes. Keep your notes and the new draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm203-16',
    title: 'Project: deliver, follow up and show it',
    minutes: 14,
    goals: [
      'Deliver your case, ask clearly and then stop talking',
      'Follow up and record the outcome honestly',
      'Present the project on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'This is the finish. Today you deliver the case in real life, follow up, and turn the project into something that works for you for years.',
        board: {
          title: 'COMM 203 · Lesson 16: Deliver and show it',
          lines: [
            'Deliver: ask clearly, then stop',
            'Follow up and record the result honestly',
            'Keep it: a portfolio page, a résumé line',
            'Tell it: a 90-second interview story',
          ],
        },
      },
      {
        say: 'On delivery day, choose the moment, send or hand over the page, give the talk or hold the conversation, make the ask and stop.',
        board: {
          title: 'Delivery day',
          lines: [
            'Pick the moment: calm, and before the decision is made',
            'Page first or after: your choice, but have it ready',
            'Give the talk or have the conversation',
            'Make the ask, then be quiet',
          ],
        },
      },
      { say: 'After you ask, stop talking. The silence feels long to you and short to them. Many people spoil a good ask by filling it with reasons to say no.' },
      {
        check: {
          ask: 'You have made your ask. The decision-maker looks at the page and says nothing. What do you do?',
          replies: [
            'Quickly offer to cut your request in half',
            'Wait quietly, and let them think',
            'Repeat the whole talk',
          ],
          right: 1,
          why: 'People need a moment to weigh a request. Rushing in with concessions or repeats tells them you are unsure and gives away your case.',
        },
      },
      { say: 'Follow up within a day: thank them, restate the decision or next step in one line, and give the date. A short message keeps the request alive.' },
      { say: 'Then record the outcome honestly: yes, no, maybe or later. A no is not a failure. It is data, and writing it down tells you what to change next time.' },
      {
        say: 'Now keep what you made. A portfolio page is a single page that shows the work to someone who was not there.',
        board: {
          title: 'A portfolio page',
          lines: [
            'The problem, in two sentences',
            'What I did: the page, the talk, the numbers',
            'The result, honestly: yes, no or still open',
            'What I learned, and what I would change',
          ],
        },
      },
      { say: 'Store it in a folder or a personal page, with your one-pager and, if you like, the recording. Remove private details, and ask before naming anyone.' },
      {
        say: 'For a résumé, one line is enough. Start with a strong verb, say what you did, and give a number or a result, but only what is true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + a number or result',
            '“Proposed a new meeting time to the board of a 25-member club”',
            '“Counted attendance at 8 meetings to support the case”',
            'Never claim a result you did not get',
          ],
        },
      },
      {
        check: {
          ask: 'The board said no. Which résumé line is honest?',
          replies: [
            'Persuaded the board to change our meeting time',
            'Presented a proposal to a 5-member board, backed by attendance counts from 8 meetings',
            'Led a major reform of club policy',
          ],
          right: 1,
          why: 'It says what you did and the real numbers, without claiming an outcome you did not get. Employers value honest, specific work over inflated claims.',
        },
      },
      {
        say: 'In an interview, tell it as a story. Many interviewers like the STAR pattern: Situation, Task, Action, Result.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: what was going on',
            'Task: what you needed to achieve',
            'Action: what you did, step by step',
            'Result: what happened and what you learned',
          ],
        },
      },
      {
        solve: {
          title: 'The 90-second story',
          prompt: 'An interviewer wants a story of about 90 seconds. At 130 words a minute, about how many words is that?',
          answer: 195,
          tolerance: 3,
          unit: 'words',
          hints: [
            '90 seconds is 1.5 minutes.',
            '1.5 × 130.',
          ],
          solution: '90 seconds is 1.5 minutes. 1.5 × 130 = 195 words. A STAR story of 195 words is about 50 for the situation and task, 90 for the action and 55 for the result.',
          after: 'Short stories are easier to remember and to follow. Say the result plainly, even if it was no.',
        },
      },
      { say: 'Be honest in every version. Say “I proposed” if you proposed and “I led” only if you led. A no, told with what you learned, is a strong answer.' },
      { say: 'What next? COMM 301 teaches how information flows in organizations, and COMM 302 covers strategic communication and public relations.' },
      { say: 'You can also practice for free. Toastmasters clubs meet in most cities, and many schools have debate clubs. Keep asking for small things.' },
      {
        explain: {
          ask: 'Explain how you would describe your project in an interview, including a result that was not what you hoped for.',
          look: ['situation', 'task', 'action', 'result', 'learned'],
          model: 'I would tell it as a story: the situation, my task, what I did step by step, and the result. If the answer was no, I would say so plainly and explain what I learned and what I would do differently next time.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your story',
          kind: 'write',
          prompt: 'Write a 90-second story of your project in the STAR pattern (about 110 to 190 words). Be honest about the result, even if it was no or is still open.',
          starter: 'I did a project about persuasion. It went fine and I learned a lot about talking to people.',
          tests: [
            { name: 'Between 110 and 190 words', words: [110, 190] },
            { name: 'The situation (when, where, who)', uses: 'situation|my club|my job|my roommates|my team|at (my|the) |last (month|week|spring|fall|winter|semester)', flags: 'i' },
            { name: 'The task or goal', uses: 'goal|needed to|wanted to|task|my aim|I had to', flags: 'i' },
            { name: 'The action (I counted, wrote, asked, presented…)', uses: 'I (counted|timed|wrote|asked|presented|surveyed|gave|rehearsed|drafted|sent|recorded|proposed|met)', flags: 'i' },
            { name: 'A number', uses: '\\d', flags: '' },
            { name: 'The result and what you learned', uses: 'result|approved|agreed|declined|said (yes|no)|decided|still open|I learned|next time', flags: 'i' },
            { name: 'No exaggeration (led a major, completely, transformed)', lacks: 'led a major|transformed|completely changed|revolutioniz', flags: 'i' },
          ],
          hints: [
            'Start with when and where, then your goal: “Last spring my club board met at 5 p.m., and I wanted to move it.”',
            'Say what you counted and wrote, what you asked for, the result (even a no), and one thing you learned.',
          ],
          solution: 'Last spring my club board met at 5 p.m., when most members were still in class. My goal was to ask the board to move the meeting to 6. I counted attendance at the last eight meetings and found an average of 11 of our 25 members. I wrote a one-page proposal, rehearsed a three-minute talk, and asked two friends to listen and tell me where they got lost. Then I presented it to the board and asked for a one-month trial. The board said yes to a trial of two meetings. I learned that a small first step is easier to approve than a permanent change, and next time I will bring the survey results sooner.',
          review: 'Does the story give the situation, the task, specific actions with a number, and an honest result with something learned? It should be about 90 seconds long and not exaggerate.',
          after: 'Say it aloud. That is the story you can tell in an interview about how you persuade honestly.',
        },
      },
    ],
    recap: [
      'On delivery day, choose the moment, make one clear ask and stop talking. Follow up within a day.',
      'Record the outcome honestly: yes, no, maybe or later. A no is information about what to change.',
      'Keep a one-page portfolio entry: the problem, what you did, the result, and what you learned.',
      'Write a résumé line with a strong verb and a true number, and tell it in an interview in about 90 seconds with STAR.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, shown to people who were not there' },
      { term: 'follow-up', means: 'a short message after a meeting that thanks and restates the next step' },
      { term: 'STAR', means: 'a story pattern: situation, task, action, result' },
      { term: 'outcome', means: 'what actually happened: yes, no, maybe or later' },
      { term: 'résumé line', means: 'one short statement of work: a verb, what you did and a result' },
    ],
    homework: {
      deed: 'Deliver your case, follow up, and write it up for your portfolio',
      how: '1. Deliver your case to the real decision-maker: hand over or send your one-page proposal, give the talk or have the conversation, make your ask and stop. 2. Send a thank-you within a day that restates the next step and date. 3. Write the outcome honestly: yes, no, maybe or later. 4. Make a one-page portfolio entry and one true résumé line. 5. Write your 90-second STAR story. Keep everything in one folder.',
      link: 'https://www.toastmasters.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A speaker opens, “I spent eight years as a firefighter, and I have pulled people from burning homes.” Which appeal is she using?',
    replies: ['Ethos', 'Pathos', 'Logos', 'Kairos'],
    right: 0,
    why: 'Her experience shows why listeners should trust her on fire safety. That is credibility: ethos.',
  },
  {
    ask: 'A speech says, “Last winter, 31 of our 200 members dropped out after a price increase.” What is its main appeal?',
    replies: ['Ethos, because it names members', 'Logos, because it offers a number as evidence', 'Pathos, because it frightens listeners', 'None, since it is only a number'],
    right: 1,
    why: 'A specific fact used as evidence is logos. Numbers can also move feeling, but this line’s job is to give a reason.',
  },
  {
    ask: '“The city should build a library branch.” What kind of claim is this?',
    replies: ['A claim of fact', 'A claim of value', 'A claim of policy', 'A warrant'],
    right: 2,
    why: 'It says what should be done, which is a policy claim. A fact claim says what is true, and a value claim says what is good.',
  },
  {
    ask: 'A speaker says buses should run later because “workers on night shifts need a way home.” What is the unstated assumption, the warrant?',
    replies: ['Night shifts are always boring', 'Buses are cheaper than cars', 'Everyone likes buses', 'People who work nights should be able to get home safely'],
    right: 3,
    why: 'The reason connects to the claim only if the audience agrees that workers deserve a way home. A good speaker states a warrant that may be doubted.',
  },
  {
    ask: 'Which best answers the other side’s objection that a plan “costs too much”?',
    replies: ['It costs $4,000, which is less than 1% of the budget and is covered by a grant', 'Anyone who says that does not care about students', 'That objection is not worth discussing', 'Everyone else supports the plan'],
    right: 0,
    why: 'A direct, specific reply addresses the real objection with evidence. The others attack people, dismiss the concern or lean on popularity.',
  },
  {
    ask: 'Senator Cole proposed a new lunch-funding plan. A critic says, “He wants to starve kids, so he must hate children.” Which fallacies are these?',
    replies: ['Post hoc and bandwagon', 'Straw man and ad hominem', 'Slippery slope and false dilemma', 'Hasty generalization only'],
    right: 1,
    why: 'It twists his plan into something he did not say (straw man) and attacks his character (ad hominem). Neither addresses the plan itself.',
  },
  {
    ask: '“Either we pass this law or crime will take over the city.” Which fallacy is this?',
    replies: ['Ad hominem', 'Red herring', 'False dilemma', 'Bandwagon'],
    right: 2,
    why: 'It offers two options as though no others exist. Real choices usually include middle paths, so a good reply asks what else could be done.',
  },
  {
    ask: 'A rate rises from 5 in 1,000 to 8 in 1,000. A headline says it “jumped 60%”. Is it true?',
    replies: ['No, it rose 3%', 'No, it rose 30%', 'Yes, a 60% absolute increase', 'Yes, a 60% relative increase; the absolute rise is 3 in 1,000'],
    right: 3,
    why: 'Relative change is (8 − 5) ÷ 5 = 0.6, or 60%. The absolute change is 3 in 1,000, or 0.3 percentage points. Both are true.',
  },
  {
    ask: 'In Monroe’s sequence, which step comes right after the need?',
    replies: ['Action', 'Satisfaction', 'Visualization', 'Attention'],
    right: 1,
    why: 'The order is attention, need, satisfaction, visualization, action. After the audience feels the problem, you give them the solution.',
  },
  {
    ask: 'You have a 4-minute speech at 130 words a minute, and the need step gets 30% of the words. About how many words is that?',
    replies: ['About 39 words', 'About 520 words', 'About 156 words', 'About 130 words'],
    right: 2,
    why: 'Total = 4 × 130 = 520 words. Thirty percent of 520 is 156, so about 156 words for the need.',
  },
  {
    ask: 'You ask a shop owner and a student to join the same cleanup. The ask stays the same. What should change for each?',
    replies: ['The facts you tell them', 'The true reason that matters most to each of them', 'Whether you tell the truth', 'The time of day you ask'],
    right: 1,
    why: 'Audience fit keeps the ask and the truth the same and changes which true reason leads. Changing the facts would be deception.',
  },
  {
    ask: 'You emailed 500 customers and 25 replied, 20 of them yes. Which sentence is the honest report?',
    replies: ['Customers overwhelmingly say yes', 'Four out of five customers support it', 'Of the 25 who replied out of 500, 20 said yes', 'The survey proves it'],
    right: 2,
    why: 'It reports both the response rate (25 of 500, or 5%) and the result. The others claim to speak for all 500 customers, who mostly did not answer.',
  },
  {
    ask: '“You say I should sleep more, but you stay up late too.” Which fallacy is this, and does it answer the point?',
    replies: ['Tu quoque; it does not answer whether the advice is sound', 'Circular reasoning; it answers fully', 'Slippery slope; it answers fully', 'Straw man; it is correct'],
    right: 0,
    why: 'Tu quoque, “you too”, attacks the speaker’s conduct. The advice may be right even if the speaker does not follow it.',
  },
  {
    ask: 'A pass rate rises from 20% to 25%. Which statement is correct?',
    replies: ['It rose 5%, and 25 points', 'It rose 25 points, and 5%', 'It rose 5 percentage points, and 20%', 'It rose 5 percentage points, a 25% relative increase'],
    right: 3,
    why: 'The gap is 5 points. Five divided by the starting 20 is 0.25, a 25% relative increase. Say which one you mean.',
  },
  {
    ask: 'Your talk is 3 minutes at 130 words a minute. The ask gets 10% of the words. About how many words is the ask?',
    replies: ['About 13 words', 'About 39 words', 'About 130 words', 'About 390 words'],
    right: 1,
    why: 'Total = 3 × 130 = 390 words. Ten percent is 39 words, about three short sentences, which is enough for a clear ask.',
  },
  {
    ask: 'On a discovery call, a customer says, “This sounds expensive.” What is the best first step?',
    replies: ['Ask what she means by expensive, and listen', 'Offer a bigger discount at once', 'Tell her she is wrong', 'Change the subject to features'],
    right: 0,
    why: 'Listening finds the real worry, which may be cash flow, value or doubt. A discount or argument skips the worry, and it stays.',
  },
  {
    ask: 'You came to the council meeting alone. Which opening is honest?',
    replies: ['We, the residents of this city, demand…', 'Everyone on my street agrees with me…', 'I have a petition with hundreds of names…', 'I am a resident of Alder Street, and I speak for myself'],
    right: 3,
    why: 'It tells the truth about who is speaking. Claiming to speak for others who did not agree, or inventing a petition, is false.',
  },
  {
    ask: 'A bottle was $50 and is now $40. The ad says “Save 25%.” What is true?',
    replies: ['The claim is right, since $10 is a quarter of $40', 'The claim is wrong, since it is 40% off', 'The claim is wrong; it is 20% off, so “Save 20%” or “Save $10” is honest', 'The claim is right, since 50 − 25 = 25'],
    right: 2,
    why: 'Savings are $10, and 10 ÷ 50 is 0.20, or 20%. The percent is measured against the original price, not the new one.',
  },
  {
    ask: 'Which is the best opening line of an email asking a manager to approve a $240 course?',
    replies: ['Could I take a $240 course by March 15? I expect it to cut rework by about $20 a week.', 'I have been thinking a lot about my career lately.', 'I know you are very busy, so sorry for the long email.', 'You should invest more in the staff.'],
    right: 0,
    why: 'It leads with the ask, cost, date and benefit. The others bury the request, apologize, or lecture the person whose yes you need.',
  },
  {
    ask: 'Your proposal was turned down. How do you describe the project in an interview?',
    replies: ['Say the board agreed, to look better', 'Tell the story honestly, including the no and what you learned', 'Leave the project out', 'Say you led a major reform'],
    right: 1,
    why: 'An honest story with a real result and a lesson shows judgment and persuasion skill. Exaggeration is easy to catch and costly.',
  },
];
