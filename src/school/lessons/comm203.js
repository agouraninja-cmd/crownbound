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
];
