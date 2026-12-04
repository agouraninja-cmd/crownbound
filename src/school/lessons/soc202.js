// SOC 202 — Race, Ethnicity & Gender. Professor Luz Echeverri, the Community Room
// in the Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant). Race, ethnicity and identity as social ideas (the Census,
// the one-drop rule, self-identity and ascription); prejudice, discrimination and
// structure (Merton, redlining, disparate impact, audit studies, and how to
// talk about hard topics with evidence); gender, work and family (sex and
// gender, the pay ratio, occupational segregation, the motherhood penalty, the
// second shift); immigration and a changing society (who counts, the waves,
// assimilation, what the research says). The U.S. as it is today. The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc202-1',
    title: 'Race, ethnicity and identity as social ideas',
    minutes: 13,
    goals: [
      'Tell race from ethnicity, and say what “socially constructed” does and does not mean',
      'Use the Census and the law to show that racial categories change',
      'Separate how a person identifies from how others label them',
    ],
    steps: [
      {
        say: 'Welcome back to the Community Room. This class takes up topics people feel strongly about, so we lean on evidence and say what we do not know.',
        board: {
          title: 'SOC 202 · Lesson 1: Race, Ethnicity, Identity',
          lines: [
            'Race and ethnicity: two different ideas',
            'Categories that society draws, and redraws',
            'Who you say you are, and who others say you are',
          ],
        },
      },
      { say: 'Start with a form you have filled out. It asks you to check a box for race. Who decided which boxes exist? Not nature. People did, in an office.' },
      {
        say: 'First, two words that get mixed up.',
        board: {
          title: 'Ethnicity and race',
          lines: [
            'Ethnicity: shared ancestry, culture, language, traditions',
            'Race: a social category based on traits seen as physical',
            'Ethnicity is mostly claimed from the inside',
            'Race is mostly assigned from the outside',
          ],
        },
      },
      { say: 'Biology first. People differ very little genetically, and most of the variation is among individuals within any large group, not between the groups.' },
      { say: 'So the lines we call “races” do not follow sharp genetic breaks. They follow history, law and habit. Sociologists call that a social construction.' },
      {
        say: 'You can watch the lines move. Look at how the Census has asked the question.',
        board: {
          title: 'The Census keeps redrawing the box',
          lines: [
            '1930: “Mexican” listed as a race; gone by 1940',
            '2000: first time people could mark more than one race',
            'Hispanic or Latino: asked as origin, apart from race',
            '2024: federal standards revised again',
          ],
        },
      },
      { say: 'Law drew lines too. In many states, anyone with known African ancestry was classed as Black. Virginia wrote that one-drop rule into law in 1924.' },
      { say: 'In the 1800s many Americans saw the Irish, then Italians and Jews, as lower “races.” Most are now counted as white. The line moved, not the people.' },
      {
        check: {
          ask: 'One woman was born in Lagos, Nigeria. Another’s family has lived in Georgia for generations. U.S. forms mark both as Black. What does that show?',
          replies: [
            'Race and ethnicity are the same thing',
            'One racial label can hold several ethnic groups with different cultures and histories',
            'One of them was classified wrongly',
            'Ethnicity is only about skin color',
          ],
          right: 1,
          why: 'Race is a broad label assigned by society. Inside it are many ethnic groups with their own languages, foods and histories. The label hides that.',
        },
      },
      { say: '“Socially constructed” does not mean “not real.” A border on a map is invented by people, and it still decides who may cross it.' },
      {
        say: 'Now identity. It has two parts, and they do not always match.',
        board: {
          title: 'Two sides of identity',
          lines: [
            'Self-identification: who you say you are',
            'Ascription: who others take you to be',
            'They can differ: a Dominican woman may be read as Black',
            'Both shape the life you live',
          ],
        },
      },
      { say: 'Big labels group many peoples. Student activists coined “Asian American” in the late 1960s. The federal government adopted “Hispanic” in the 1970s.' },
      { say: 'Herbert Gans noted in 1979 that many third-generation white Americans are “Irish” on St. Patrick’s Day only. He called it symbolic ethnicity.' },
      {
        check: {
          ask: 'A third-generation American wears green each March and cooks a family recipe, but his ethnicity never touches his job or street. What fits?',
          replies: [
            'Symbolic ethnicity: an identity he can choose to show or leave',
            'Structural discrimination',
            'Failed assimilation',
            'Ascription by the Census',
          ],
          right: 0,
          why: 'Gans’s point: for many white ethnics, ethnicity is optional and costless. For people who are marked by race whether they like it or not, identity is far less of a choice.',
        },
      },
      {
        lab: {
          title: 'The Census cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has laid out three cards from the history of counting people. Read them like a researcher.',
          steps: [
            {
              do: 'Read the 1930 card',
              see: 'The 1930 Census form lists “Mexican” as a race. By 1940 the category is gone, and Mexican Americans are counted as white. Same people. New box.',
            },
            {
              do: 'Say what changed',
              ask: 'What does that change show?',
              replies: [
                'Mexican Americans changed biologically between 1930 and 1940',
                'Officials draw categories, and can redraw them',
                'The 1930 count was a measuring mistake',
              ],
              right: 1,
              why: 'Nothing about the people changed in ten years. The categories did. That is what it means to call a racial category socially constructed.',
            },
            {
              do: 'Read the one-drop card',
              ask: 'In states that applied the one-drop rule, how was a person with one Black great-grandparent classed by law?',
              replies: ['White', 'Black', 'Free to choose'],
              right: 1,
              why: 'The rule counted any known African ancestry as Black. The law, not the person’s own view or looks, decided the category.',
            },
            {
              do: 'Read the 2000 card',
              see: 'Since 2000 people can mark more than one race. About 2 percent did in 2000. In 2020, about one in ten did, partly because the form and the way answers were coded changed.',
            },
            {
              do: 'Think like an analyst',
              ask: 'Why can the count of multiracial people jump even if families did not change?',
              replies: [
                'The form changed, and people feel freer to say it',
                'People moved between states',
                'Biology changed',
              ],
              right: 0,
              why: 'What a survey finds depends on how it asks. A new form or new coding rules can change the count without changing a single family.',
            },
          ],
          record: 'In your own words: why does the way a form is written change what we think is true about race?',
          after: 'Counting is not neutral. The boxes shape what the numbers can show, so always ask how a group was defined.',
        },
      },
      { say: 'In later lessons we compare groups as the Census defines them. We do it because inequality attaches to them, not because they are biology.' },
      { note: { prompt: 'Name one label you use for yourself, and one a stranger might use for you. Do they match? What does the gap tell you?', example: 'I say I’m Italian American. Strangers just say white. The gap is that my family story is invisible to them.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Real, but not natural',
          kind: 'write',
          prompt: 'In 3 to 6 sentences, explain why sociologists call race a social construction without saying it is unreal. Use one example from today.',
          starter: 'Race is fake.',
          tests: [
            { name: 'Says it is socially made (society, social, constructed)', uses: 'social|society|constructed|categor', flags: 'i' },
            { name: 'Says it still has real effects', uses: 'real|effect|consequence|matters|shapes', flags: 'i' },
            { name: 'Uses an example (Census, one-drop, Irish, Mexican, law)', uses: 'census|one-drop|irish|mexican|italian|law|form|box', flags: 'i' },
            { name: 'Does not call race “fake” or “not real”', lacks: 'is fake|isn’t real|is not real|doesn’t exist|does not exist', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 130 words', words: [35, 130] },
          ],
          hints: [
            'Start with what “constructed” means: the categories are drawn by societies and change over time.',
            'Then give the example: the Census listed “Mexican” as a race in 1930 and not in 1940. End with why it is still real: people act on the categories, so they shape lives.',
          ],
          solution: 'Sociologists say race is a social construction because societies draw the categories and redraw them. The Census listed “Mexican” as a race in 1930 and dropped it in 1940, though the people had not changed. That does not make race unreal. People treat one another according to the categories, and laws, jobs and neighborhoods have followed them. The lines are invented, but their effects are real.',
          review: 'A good answer says the categories are made and changed by society, gives one concrete example, and explains that social does not mean imaginary because people act on the categories.',
          after: 'Made by people, felt by people. Hold both halves and you have the idea.',
        },
      },
      { say: 'Next time we ask how these categories turn into unequal treatment, and how researchers measure it.' },
    ],
    recap: [
      'Ethnicity is shared culture and ancestry, mostly claimed. Race is a social category, mostly assigned.',
      'Racial categories change: the Census, the one-drop rule and the Irish all show lines being drawn and redrawn.',
      'Social construction does not mean unreal. People act on the categories, so the effects are real.',
      'Identity has two sides: how you identify and how others label you.',
    ],
    words: [
      { term: 'ethnicity', means: 'a group’s shared ancestry, culture, language and traditions' },
      { term: 'race', means: 'a social category based on traits seen as physical, drawn by society' },
      { term: 'social construction', means: 'an idea made and changed by society, real in its effects' },
      { term: 'one-drop rule', means: 'the law that classed anyone with known African ancestry as Black' },
      { term: 'ascription', means: 'the label others give you, whether or not you claim it' },
      { term: 'symbolic ethnicity', means: 'an ethnic identity shown at times, by choice, with little cost' },
    ],
    homework: {
      deed: 'Read one form’s race and ethnicity question, and write what it assumes',
      how: 'Find a real form: your college application, a doctor’s intake sheet or the Census’s sample form online. Copy the boxes. Write half a page: which categories appear, which are missing, and what each box assumes about who you are.',
      link: 'https://www.census.gov/topics/population/race.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc202-2',
    title: 'Prejudice, discrimination and structure',
    minutes: 13,
    goals: [
      'Tell prejudice, discrimination and structural discrimination apart',
      'Explain how a rule can produce unequal results with no one intending it',
      'Describe how researchers measure discrimination, and how to discuss it fairly',
    ],
    steps: [
      {
        say: 'Today’s words are used loosely in the news, so we will pin them down. Keep a pencil handy.',
        board: {
          title: 'Lesson 2: Prejudice, Discrimination, Structure',
          lines: [
            'Attitudes versus actions',
            'When no one intends it: structure',
            'How we measure it, and how to talk about it',
          ],
        },
      },
      {
        say: 'A stereotype is a simple belief about a group. Prejudice is a prejudgment. Discrimination is action: unequal treatment because of someone’s group.',
        board: {
          title: 'Belief, feeling, action, system',
          lines: [
            'Stereotype: a belief about a group',
            'Prejudice: a prejudgment, usually negative',
            'Discrimination: unequal treatment, an action',
            'Structural: built into rules and institutions',
          ],
        },
      },
      { say: 'Robert Merton pointed out in 1949 that attitude and action do not always travel together. You can have one without the other.' },
      {
        say: 'He crossed the two and got four kinds of people.',
        board: {
          title: 'Merton’s four types',
          lines: [
            'Not prejudiced, does not discriminate: all-weather liberal',
            'Not prejudiced, but goes along: fair-weather liberal',
            'Prejudiced, but held back by rules: timid bigot',
            'Prejudiced and acts on it: active bigot',
          ],
        },
      },
      { say: 'His lesson: you cannot read a heart from behavior. And a rule can treat people unequally with no hatred anywhere in the room.' },
      {
        check: {
          ask: 'A manager privately holds stereotypes about older workers, but hires fairly because the company audits every hire. Which of Merton’s types is she?',
          replies: [
            'Active bigot',
            'Timid bigot: prejudiced, but does not discriminate',
            'Fair-weather liberal',
            'All-weather liberal',
          ],
          right: 1,
          why: 'She holds the prejudice but the audit keeps her from acting on it. Prejudice without discrimination is Merton’s timid bigot.',
        },
      },
      { say: 'Now the big step. Institutional discrimination: ordinary rules and routines produce unequal results, whether or not anyone intends it.' },
      { say: 'The clearest U.S. case is housing. In the 1930s, federal agencies and banks rated neighborhoods for risk, and rated those with Black residents lowest.' },
      {
        say: 'Those areas were outlined in red on maps, and loans there were hard to get. The practice is called redlining. Follow it forward.',
        board: {
          title: 'Redlining, and what it left behind',
          lines: [
            'Owning a home built family wealth for millions after 1940',
            'Black families were mostly kept out of that path',
            'The Fair Housing Act of 1968 banned the practice',
            'Wealth passes down, so the gap outlasted the law',
          ],
        },
      },
      { say: 'Today the median white family holds several times the wealth of the median Black family. Homes are a large part of that story, but not all of it.' },
      { say: 'In Griggs v. Duke Power (1971), the Supreme Court held that job tests that screen out one race, with no job reason, can be illegal without intent.' },
      {
        check: {
          ask: 'A firm hires receptionists only if they can lift 100 pounds. Far fewer women pass. Lifting has nothing to do with the job. What is this?',
          replies: [
            'A stereotype and nothing else',
            'Not discrimination, because no one intended harm',
            'A neutral-looking rule with unequal effects and no job reason',
            'Merton’s timid bigot',
          ],
          right: 2,
          why: 'The rule looks neutral but screens out one group for no reason tied to the work. Under the Griggs idea, called disparate impact, that can be illegal even with clean intentions.',
        },
      },
      { say: 'How do you measure discrimination when people will not admit it? One answer is an audit study. You send matched applicants and change only one thing.' },
      {
        say: 'You met the best-known one in SOC 101. Here is the arithmetic of it.',
        board: {
          title: 'The résumé experiment (Bertrand and Mullainathan, 2004)',
          lines: [
            'Matched résumés, names assigned at random',
            'Boston and Chicago, real job ads',
            'Callbacks: 9.65% for white-sounding names',
            'Callbacks: 6.45% for Black-sounding names',
          ],
        },
      },
      { say: 'To say how much more: subtract, then divide by the smaller number. If 8 percent are called back against 4, that is 4 ÷ 4, or 100 percent more.' },
      {
        say: 'Last, talking about this well. These topics are hard because they are personal. A few ground rules make them workable.',
        board: {
          title: 'Talking about hard topics',
          lines: [
            'Give a claim, the evidence, and its source',
            'Talk about patterns in groups, not the person beside you',
            'Say what a study cannot show',
            'Disagree about evidence, not about anyone’s worth',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the cases',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four case cards. For each one, decide what kind of thing it is.',
          steps: [
            {
              do: 'Read case one',
              ask: 'A landlord tells one caller there are no vacancies, then tells a caller with a different accent there is one. What is this?',
              replies: [
                'Prejudice only',
                'Individual discrimination: unequal treatment by a person',
                'Structural discrimination',
              ],
              right: 1,
              why: 'It is an action, one person treating two callers differently. Structure would be a pattern built into rules that works with no one choosing it each time.',
            },
            {
              do: 'Read case two',
              ask: 'A teacher believes girls are weaker at math but grades every student by the same answer key. In Merton’s terms?',
              replies: [
                'Prejudiced, but not discriminating',
                'An active bigot',
                'An all-weather liberal',
              ],
              right: 0,
              why: 'The belief is prejudice. The answer key keeps it from becoming action. A fair process can limit what a belief does.',
            },
            {
              do: 'Read case three',
              ask: 'Schools in a state are funded mostly by local property taxes, so poor districts have less per student. Best description?',
              replies: [
                'A routine rule that produces unequal results: structural',
                'Individual prejudice by the school board',
                'Not a social pattern at all',
              ],
              right: 0,
              why: 'No one has to hold a prejudice for the rule to work this way. Neighborhoods shaped by earlier housing policy feed into school funding. That is how structures link up.',
            },
            {
              do: 'Read case four',
              ask: 'Why do researchers send matched résumés with different names, instead of just asking employers about bias?',
              replies: [
                'Because employers may not admit, or even notice, their own bias',
                'Because it costs less than a survey',
                'Because a name can never matter',
              ],
              right: 0,
              why: 'People rarely report discrimination about themselves. An audit design measures what they do, holding everything else equal.',
            },
          ],
          record: 'In your own words: how can a rule discriminate when no person involved holds a prejudice?',
          after: 'Intent and impact are two different questions. The law and the research ask about both.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between prejudice and discrimination, and give one example of structural discrimination.',
          look: ['attitude', 'action', 'rules', 'unequal', 'institution'],
          model: 'Prejudice is an attitude, a prejudgment about a group. Discrimination is an action, treating people unequally because of their group. Structural discrimination is when rules and routines of institutions produce unequal results even with no one intending it, as redlining did for housing and wealth.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'How much more?',
          prompt: 'In the 2004 résumé experiment, 9.65% of résumés with white-sounding names got a callback, against 6.45% for Black-sounding names. About what percent more callbacks did the first group get? Round to a whole number.',
          answer: 50,
          tolerance: 1,
          unit: 'percent more',
          hints: [
            'Subtract the smaller from the larger: 9.65 − 6.45 = 3.20.',
            'Divide that difference by the smaller number, 6.45, then multiply by 100. 3.20 ÷ 6.45 is about 0.50.',
          ],
          solution: 'Difference: 9.65 − 6.45 = 3.20. Divide by the smaller rate: 3.20 ÷ 6.45 ≈ 0.496. That is about 50 percent more callbacks.',
          after: 'Half again as many callbacks from résumés matched in quality, with only the name different. That is the result that made the study famous.',
        },
      },
      { say: 'Next time we turn to gender, and to what happens to it at work and at home.' },
    ],
    recap: [
      'A stereotype is a belief, prejudice an attitude, discrimination an action. Merton showed they can come apart.',
      'Structural discrimination is built into ordinary rules and institutions, and can work with no one intending it.',
      'Redlining shaped who built wealth through homes, and the gap outlasted the law. Disparate impact asks about a rule’s effects.',
      'Audit studies change one thing, like a name, to measure what people do. Discuss with claim, evidence and source.',
    ],
    words: [
      { term: 'prejudice', means: 'a prejudgment about a group, usually negative, held without good evidence' },
      { term: 'stereotype', means: 'an oversimplified belief about everyone in a group' },
      { term: 'discrimination', means: 'treating people unequally because of the group they belong to' },
      { term: 'structural discrimination', means: 'unequal results built into the rules and routines of institutions' },
      { term: 'redlining', means: 'refusing loans or services to whole neighborhoods, outlined on maps' },
      { term: 'disparate impact', means: 'a neutral-looking rule that harms one group and has no job reason' },
      { term: 'audit study', means: 'a test that sends matched applicants and changes one detail' },
    ],
    homework: {
      deed: 'Explain a gap with a claim, evidence and source, to a real person',
      how: 'Choose one gap you have heard about, such as home ownership or school funding. Find one number from a trustworthy source. Then tell a friend or relative the claim, the evidence and the source in under two minutes. Write down one question they asked.',
      link: 'https://www.census.gov/topics/housing.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc202-3',
    title: 'Gender, work and family',
    minutes: 13,
    goals: [
      'Separate sex, gender and gender identity',
      'Compute and read a pay ratio, and name what explains pay gaps',
      'Describe occupational segregation, the motherhood penalty and the second shift',
    ],
    steps: [
      {
        say: 'Today we take gender into the places where most adults spend their days: work and home. First, vocabulary.',
        board: {
          title: 'Lesson 3: Gender, Work and Family',
          lines: [
            'Sex, gender, gender identity',
            'The pay ratio, and what explains it',
            'Jobs, caregiving and the second shift',
          ],
        },
      },
      {
        say: 'Sociologists keep the words apart because they name different things.',
        board: {
          title: 'Three words',
          lines: [
            'Sex: biological categories, based on bodies',
            'Gender: the social meanings and roles attached to them',
            'Gender identity: how you see yourself, man, woman or neither',
          ],
        },
      },
      { say: 'Gender is learned early: clothes, toys, chores, praise. By school age most children know what is expected of boys and of girls.' },
      { say: 'In 1987 Candace West and Don Zimmerman called it “doing gender.” We act it out in daily interactions, and others hold us accountable for it.' },
      { say: 'At work, the first pattern is occupational segregation: many jobs are mostly one gender. Most nurses are women. Most electricians are men.' },
      { say: 'Census studies also find that when a job becomes more female, its pay tends to fall afterward. That suggests more than individual choice.' },
      {
        say: 'Now the pay gap. It is a ratio. Learn to compute it, because it gets misreported all the time.',
        board: {
          title: 'The pay ratio, worked',
          lines: [
            'Ratio = women’s median ÷ men’s median',
            '$900 ÷ $1,200 = 0.75, so women earn 75 cents per dollar',
            'The gap is 100% − 75% = 25%',
            'Ratio and gap are different numbers. Say which one.',
          ],
        },
      },
      { say: 'In recent years, women working full time in the U.S. have earned roughly 82 to 85 cents for each dollar men earn, depending on the measure.' },
      {
        check: {
          ask: 'A report says women’s median pay is 84% of men’s. Which sentence says the same thing?',
          replies: [
            'Women earn 84% more than men',
            'Women earn 84 cents for each dollar men earn',
            'The pay gap is 84%',
            'Women lose 84% of what men make',
          ],
          right: 1,
          why: 'The ratio is 0.84, so 84 cents per dollar. The gap is the rest: 16%. Mixing the two up is the most common error in headlines.',
        },
      },
      {
        say: 'Why the gap? Researchers find several parts, not one.',
        board: {
          title: 'What goes into the gap',
          lines: [
            'Different jobs and industries (segregation)',
            'Hours worked and years of experience',
            'Time out of work for caregiving',
            'Unequal treatment, which studies can also measure',
            'Often, a smaller gap remains after adjusting for these',
          ],
        },
      },
      { say: 'One measured piece: in a 2007 experiment led by Shelley Correll, apparent mothers were rated less competent and offered lower pay.' },
      { say: 'Apparent fathers were not penalized. Researchers call that the motherhood penalty.' },
      { say: 'Home is the other half. Arlie Hochschild’s 1989 book named it the second shift: employed women coming home to a second round of unpaid work.' },
      { say: 'Time-use surveys in the U.S. find that women do more housework and childcare on average than men. The gap has narrowed since the 1960s but not closed.' },
      {
        check: {
          ask: 'A man who teaches kindergarten is soon urged to apply for principal. Which term from the research fits best?',
          replies: [
            'Glass ceiling',
            'Second shift',
            'Glass escalator: men in female-dominated jobs often rise faster',
            'Occupational segregation, and nothing more',
          ],
          right: 2,
          why: 'Christine Williams found in 1992 that men in female-dominated jobs often get a lift upward. The glass ceiling is the barrier women meet near the top: about one in ten Fortune 500 CEOs is a woman.',
        },
      },
      {
        lab: {
          title: 'The pay table',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned a table of practice numbers. We will read it the way a careful researcher does.',
          steps: [
            {
              do: 'Read the first row',
              see: 'Practice numbers. Field A: women’s median weekly pay $1,000, men’s $1,250. The table says nothing yet about jobs, hours or age.',
            },
            {
              do: 'Compute the ratio',
              ask: 'What is women’s pay as a share of men’s in Field A?',
              replies: ['70%', '80%', '125%'],
              right: 1,
              why: '$1,000 ÷ $1,250 = 0.80, so 80%. The gap is 20%. The 125% flips it the wrong way: that is men’s pay as a share of women’s.',
            },
            {
              do: 'Read the second table',
              see: 'Practice numbers. Compare women and men in the same job, with the same hours and experience: the ratio rises to 94%.',
            },
            {
              do: 'Interpret it',
              ask: 'What does the jump from 80% to 94% suggest?',
              replies: [
                'Part of the gap comes from jobs and hours, but not all of it',
                'There is no gap',
                'Jobs and hours explain everything',
              ],
              right: 0,
              why: 'Adjusting shrinks the gap, so part of it is jobs and hours. Six points remain. Researchers keep asking what explains that rest, and what shaped the jobs and hours.',
            },
            {
              do: 'Pick the strongest test',
              ask: 'Which finding best tests unequal treatment, not just differences in choices?',
              replies: [
                'Matched résumés that differ only in signaling parenthood get different offers',
                'Women and men pick different majors',
                'Women work fewer paid hours on average',
              ],
              right: 0,
              why: 'Same qualifications, different treatment: that isolates treatment. The others are patterns. Sociologists ask what shapes majors and hours too.',
            },
          ],
          record: 'In your own words: why do sociologists ask what shapes “choices” instead of just accepting them?',
          after: 'Choices are made inside a world of norms, costs and options. That world is exactly what we study.',
        },
      },
      { note: { prompt: 'Think of a job someone in your family or neighborhood does. Is it mostly men or women? Why do you think it ended up that way?', example: 'My aunt is a dental hygienist. Almost all hygienists are women. It was marketed as a women’s job.' } },
      { pause: PAUSE },
      {
        solve: {
          title: 'Read the ratio',
          prompt: 'In a practice table, women’s median weekly pay in a field is $1,020 and men’s is $1,200. Women’s pay is what percent of men’s?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Women’s median goes on top, men’s on the bottom: $1,020 ÷ $1,200.',
            '1,020 ÷ 1,200 = 0.85. Multiply by 100 to get a percent.',
          ],
          solution: 'Ratio = women’s median ÷ men’s median = 1,020 ÷ 1,200 = 0.85, or 85%. That is 85 cents per dollar. The gap is 100% − 85% = 15%.',
          after: 'Now you can catch the headline that says “gap of 85%.” Ratio and gap are different numbers.',
        },
      },
      { say: 'Last lesson turns to a group that is changing the country’s makeup: immigrants.' },
    ],
    recap: [
      'Sex names bodies, gender the social meanings attached to them, and gender identity a person’s own sense of self.',
      'Pay ratio = women’s median ÷ men’s median. The gap is what is left over. Do not mix them.',
      'The gap has parts: jobs and industries, hours, caregiving breaks and unequal treatment, and some usually remains unexplained.',
      'Mothers face a measured penalty at hiring, and women still do more unpaid work at home on average, the second shift.',
    ],
    words: [
      { term: 'gender', means: 'the social meanings, roles and expectations attached to being a man or a woman' },
      { term: 'gender identity', means: 'a person’s own sense of being a man, a woman, both or neither' },
      { term: 'occupational segregation', means: 'the clustering of men and women in different kinds of jobs' },
      { term: 'pay ratio', means: 'one group’s median pay divided by another’s' },
      { term: 'motherhood penalty', means: 'the lower pay and ratings mothers receive, compared with others' },
      { term: 'second shift', means: 'the unpaid housework and childcare done after paid work' },
      { term: 'glass escalator', means: 'the faster rise men often get in female-dominated jobs' },
    ],
    homework: {
      deed: 'Compute the pay ratio for one real occupation from the BLS',
      how: 'On the Bureau of Labor Statistics page for median weekly earnings by sex and occupation, pick one job. Divide women’s median by men’s. Write the ratio, the gap and one reason the gap might exist.',
      link: 'https://www.bls.gov/cps/earnings.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc202-4',
    title: 'Immigration and a changing society',
    minutes: 14,
    goals: [
      'Say who counts as foreign-born and tell the main legal statuses apart',
      'Describe the waves of U.S. immigration and the main theories of assimilation',
      'Report what the research says about immigrants, crime and wages, with its limits',
    ],
    steps: [
      {
        say: 'Our last topic is one of the most argued about, so evidence matters most here. Who immigrants are, how they fit in, and what we know.',
        board: {
          title: 'Lesson 4: Immigration and a Changing Society',
          lines: [
            'Who counts, and the waves',
            'Assimilation: three views',
            'What the research says, and its limits',
          ],
        },
      },
      {
        say: 'Foreign-born means born outside the United States. That group is not one status. Five kinds matter.',
        board: {
          title: 'The foreign-born',
          lines: [
            'Naturalized citizens',
            'Permanent residents (green card holders)',
            'Refugees and people granted asylum',
            'Temporary visa holders (students, workers)',
            'Unauthorized residents',
          ],
        },
      },
      { say: 'A refugee is approved for protection before coming to the U.S. An asylum seeker asks after reaching the border or being inside the country.' },
      { say: 'Roughly one in seven U.S. residents was born abroad. That is near the peak of almost 15 percent in 1890. The low was under 5 percent around 1970.' },
      {
        say: 'Who came has changed over time.',
        board: {
          title: 'The waves',
          lines: [
            '1820s–1880s: mostly Ireland and Germany',
            '1880–1920: Italy, Poland, Eastern Europe, many Jews',
            '1882: Chinese Exclusion Act; 1924: national-origins quotas',
            '1965: quotas ended; family ties and skills count',
            'After 1965: more from Latin America and Asia',
          ],
        },
      },
      { say: 'The 1965 Immigration and Nationality Act ended quotas that had favored northern Europe. Who came changed a great deal in the decades after.' },
      { say: 'Assimilation is the old question: do newcomers become like everyone else? The classic answer: yes, over generations, in language, jobs and homes.' },
      { say: 'A familiar pattern: the first generation speaks the home language, the second is bilingual, and the third mostly speaks English only.' },
      {
        say: 'Newer research found that one road does not fit everyone.',
        board: {
          title: 'Three views of fitting in',
          lines: [
            'Classic assimilation: converge with the mainstream over time',
            'Segmented: the path depends on where you land',
            'Portes and Zhou: school, neighborhood, community, money',
            'Pluralism: keep distinct cultures, and society changes too',
          ],
        },
      },
      {
        check: {
          ask: 'Maria was born in Texas to parents who arrived from Guatemala. What generation do sociologists usually call her?',
          replies: [
            'First generation',
            'Second generation: U.S.-born with a foreign-born parent',
            'Third generation',
            'She is not in a generation',
          ],
          right: 1,
          why: 'Sociologists usually count the foreign-born as first generation. Their U.S.-born children are second. Everyday speech sometimes uses the words differently, so check which meaning a source uses.',
        },
      },
      { say: 'Now evidence on two common claims. Crime first: a 2015 National Academies report found immigrants less likely to commit crimes than the U.S.-born.' },
      { say: 'Chicago studies led by Robert Sampson found the same: lower violence among immigrants than among the U.S.-born in similar neighborhoods.' },
      { say: 'Second, the economy. A 2016 National Academies review found immigration helps long-run growth, with a small average effect on U.S.-born wages.' },
      {
        say: 'It found the clearest wage losses among earlier immigrants and U.S.-born workers without a high school diploma. Averages hide who bears a cost.',
        board: {
          title: 'What research can and cannot tell you',
          lines: [
            'Averages hide differences by place, job and year',
            'A study measures a pattern, not any one person',
            'Costs and benefits land on different groups',
            'Evidence cannot settle what we should value',
          ],
        },
      },
      {
        check: {
          ask: 'A review finds immigration’s average effect on U.S.-born workers’ wages is small. Which conclusion is fair?',
          replies: [
            'No worker is ever hurt',
            'Wages rose for everyone',
            'The average can still hide a real cost to some groups',
            'Immigration has no effect on the economy',
          ],
          right: 2,
          why: 'An average mixes winners, losers and no change. Small on average is compatible with a real cost for particular groups, which is what the review found.',
        },
      },
      {
        lab: {
          title: 'Read the wall',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned numbers, a family card and a headline. Read each one the way a researcher would.',
          steps: [
            {
              do: 'Read the town card',
              see: 'Practice numbers. A town has 20,000 residents. The wall says 3,000 of them were born abroad.',
            },
            {
              do: 'Find the share',
              ask: 'What percent of the town is foreign-born?',
              replies: ['3%', '15%', '30%'],
              right: 1,
              why: '3,000 ÷ 20,000 = 0.15, or 15%. It is the part divided by the whole. The 30% flips it the wrong way.',
            },
            {
              do: 'Read the family card',
              ask: 'Mina was born in Seoul and came to the U.S. at age 6. What generation is she usually called?',
              replies: ['Second generation', 'First generation (some say 1.5)', 'Third generation'],
              right: 1,
              why: 'She was born abroad, so she is foreign-born, the first generation. Some researchers write 1.5 for children who arrive young, but she is still counted as foreign-born.',
            },
            {
              do: 'Test segmented assimilation',
              ask: 'Two children arrive the same year and end up in different places. Which fits segmented assimilation?',
              replies: [
                'The setting they land in differs: school, neighborhood, resources',
                'Their genes differ',
                'Assimilation always moves upward',
              ],
              right: 0,
              why: 'Portes and Zhou argued that where newcomers land, and what support is around them, shapes their path. Sameness of arrival does not mean sameness of outcome.',
            },
            {
              do: 'Read the headline',
              ask: 'A friend says, “Immigrants increase crime.” What is the best next move?',
              replies: [
                'Ask which study, what it measured and where, then compare crime rates per person',
                'Agree, since it sounds right',
                'Reply that every study shows the opposite',
              ],
              right: 0,
              why: 'Claim, evidence and source, from last time. Then compare rates, not counts, since more people means more of everything. The best studies say the opposite of the friend’s claim, with limits.',
            },
          ],
          record: 'In your own words: what would you want to know before believing a headline about immigrants?',
          after: 'That habit works on any topic: who, how measured, where, compared with what.',
        },
      },
      { note: { prompt: 'Trace your own family: when did they arrive here, or when did they live here before that? Which generation are you, by today’s definition?', example: 'My mom was born in Ohio, her parents in Poland. I am third generation.' } },
      { pause: PAUSE },
      {
        solve: {
          title: 'The foreign-born share',
          prompt: 'A county has 40,000 residents. The Census reports that 9,200 of them were born abroad. What percent of the county is foreign-born?',
          answer: 23,
          unit: 'percent',
          hints: [
            'Share = part ÷ whole. The part is 9,200, the whole is 40,000.',
            '9,200 ÷ 40,000 = 0.23. Multiply by 100.',
          ],
          solution: 'Share = 9,200 ÷ 40,000 = 0.23, or 23%. Compare that with the national figure of about one in seven, 14 percent.',
          after: 'Always divide by the right whole. A count tells you how many; a share tells you how common.',
        },
      },
      {
        code: {
          title: 'A fair summary',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, summarize what research says about immigrants and either crime or wages. Name the source and give one limit.',
          starter: 'Immigrants are good for the country.',
          tests: [
            { name: 'Names a source or researchers', uses: 'national academies|sampson|researchers|study|studies|report|review', flags: 'i' },
            { name: 'Says what was found (crime, wages or growth)', uses: 'crime|violence|wage|growth|economy', flags: 'i' },
            { name: 'Gives a limit (average, varies, depends, cannot)', uses: 'average|vary|varies|depend|cannot|can’t|not all|limit|some groups|earlier immigrants', flags: 'i' },
            { name: 'Does not claim proof', lacks: 'proves|prove that|everyone knows|always|never', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Start with the source: the National Academies, or Robert Sampson’s Chicago research. Say what it found about crime or wages.',
            'Then add a limit: averages hide differences, or the wage cost falls on earlier immigrants and U.S.-born workers without a high school diploma.',
          ],
          solution: 'The National Academies’ 2015 report found that immigrants are less likely to commit crimes than people born in the United States. Robert Sampson’s studies in Chicago found lower violence among immigrants than among the U.S.-born in similar neighborhoods. These are patterns for groups, not statements about any one person. They also say nothing about whether the country should admit more or fewer people, which depends on values as well as evidence.',
          review: 'A good answer names a source, states a finding in the source’s own measured terms, and says what the finding cannot show, without claiming proof or settling the policy argument.',
          after: 'That is the voice to aim for in any hard debate: what was found, by whom, and how far it goes.',
        },
      },
      { say: 'That is the class. Look at your own street again. Who lives on it, and where did their families come from?' },
    ],
    recap: [
      'Foreign-born means born abroad: citizens, residents, refugees, temporary visa holders and unauthorized residents. About one in seven U.S. residents.',
      'Waves changed who came: northwest Europe, then southern and eastern Europe, then, after 1965, mostly Latin America and Asia.',
      'Classic assimilation expects convergence; segmented assimilation says the setting matters; pluralism says cultures stay and society changes.',
      'Research finds immigrants less likely to commit crime, and a small average wage effect that falls on some groups. Evidence cannot settle values.',
    ],
    words: [
      { term: 'foreign-born', means: 'a person born outside the United States, whatever their status' },
      { term: 'refugee', means: 'a person approved for protection before arriving in the country' },
      { term: 'asylum', means: 'protection requested after arriving at the border or inside the country' },
      { term: 'assimilation', means: 'the process by which newcomers come to resemble the mainstream' },
      { term: 'segmented assimilation', means: 'the view that newcomers’ paths depend on where they land' },
      { term: 'pluralism', means: 'keeping distinct cultures within one society' },
      { term: 'first generation', means: 'people born abroad who moved to the country' },
      { term: 'second generation', means: 'U.S.-born people with at least one foreign-born parent' },
    ],
    homework: {
      deed: 'Interview someone about moving to a new place and write it up',
      how: 'Talk with a relative, neighbor or classmate who moved from another country or another part of the country. Ask: what was hardest, what helped, what changed about who you are. Write one page. Ask first and change names if they prefer.',
      link: 'https://www.census.gov/topics/population/foreign-born.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair is described correctly?',
    replies: [
      'Race is mostly claimed from inside; ethnicity is mostly assigned from outside',
      'Ethnicity is shared ancestry and culture; race is a social category based on traits seen as physical',
      'Race is shared culture; ethnicity is skin color',
      'They are two names for the same biological fact',
    ],
    right: 1,
    why: 'Ethnicity is about shared ancestry, culture and language, and is mostly claimed. Race is a category society assigns, based on traits seen as physical.',
  },
  {
    ask: 'The 1930 Census listed “Mexican” as a race and the 1940 Census did not. What does this best show?',
    replies: [
      'Mexican Americans changed biologically',
      'The 1930 form was misread',
      'Race is entirely imaginary and has no effects',
      'Racial categories are drawn by officials and can be redrawn',
    ],
    right: 3,
    why: 'The people did not change. The category did. That is what social construction means, and it does not mean the categories have no effects.',
  },
  {
    ask: 'A teacher privately holds a stereotype about girls and math, but grades every student by the same answer key. In Merton’s terms she is…',
    replies: [
      'An active bigot',
      'An all-weather liberal',
      'Prejudiced but not discriminating',
      'A fair-weather liberal',
    ],
    right: 2,
    why: 'She holds a prejudice, but a fair process keeps it from becoming action. Prejudice without discrimination is Merton’s timid bigot.',
  },
  {
    ask: 'A bank in the 1930s refuses loans to a whole neighborhood outlined in red on a map, mostly because of who lives there. This is called…',
    replies: [
      'Zoning',
      'Redlining',
      'Naturalization',
      'Symbolic ethnicity',
    ],
    right: 1,
    why: 'Redlining denied loans and services to outlined neighborhoods. Because home ownership built family wealth, its effects outlasted the 1968 Fair Housing Act.',
  },
  {
    ask: 'An employer’s hiring test screens out far more Black applicants and has no link to job performance. Under the idea from Griggs v. Duke Power, this can be…',
    replies: [
      'Fine, because no one intended harm',
      'Only a stereotype',
      'Impossible to challenge in court',
      'Illegal under disparate impact, even without intent',
    ],
    right: 3,
    why: 'Griggs held that a test with unequal effects and no job relation can violate the law without proof of bad intent.',
  },
  {
    ask: 'In an audit study, 9% of résumés with one set of names get callbacks and 6% with another. About how much more is that?',
    replies: [
      'About 3% more',
      'About 33% more',
      'About 50% more',
      'About 67% more',
    ],
    right: 2,
    why: 'Take the difference, 3 points, and divide by the smaller rate: 3 ÷ 6 = 0.5, so about 50 percent more.',
  },
  {
    ask: 'Women’s median weekly pay in a field is $900 and men’s is $1,200. Which statement is right?',
    replies: [
      'Women earn 75 cents per dollar, a 25% gap',
      'The pay gap is 75%',
      'Women earn 125% of what men earn',
      'Women earn 25 cents per dollar',
    ],
    right: 0,
    why: '$900 ÷ $1,200 = 0.75, so 75 cents per dollar. The gap is the rest, 25%. Ratio and gap are different numbers.',
  },
  {
    ask: 'A study finds apparent mothers get lower pay offers than equally qualified applicants who seem to be non-mothers, while apparent fathers do not. This is the…',
    replies: [
      'Glass escalator',
      'Second shift',
      'Disparate impact',
      'Motherhood penalty',
    ],
    right: 3,
    why: 'The motherhood penalty is the lower rating and pay mothers receive. Fathers in the same experiment were not penalized.',
  },
  {
    ask: 'Two children arrive in the U.S. in the same year and end up on very different paths. Which idea says the setting they land in shapes their path?',
    replies: [
      'Classic assimilation',
      'Segmented assimilation',
      'Symbolic ethnicity',
      'The glass escalator',
    ],
    right: 1,
    why: 'Segmented assimilation (Portes and Zhou) holds that school, neighborhood, community and money shape where newcomers end up. Classic assimilation expects one road toward the mainstream.',
  },
  {
    ask: 'Priya was born in Mumbai and moved to the U.S. at age 20. Her daughter was born in Ohio. Which description is standard?',
    replies: [
      'Priya is second generation and her daughter is first',
      'Both are second generation',
      'Priya is first generation and her daughter is second',
      'Neither belongs to a generation',
    ],
    right: 2,
    why: 'Sociologists usually count the foreign-born as first generation and their U.S.-born children as second.',
  },
];
