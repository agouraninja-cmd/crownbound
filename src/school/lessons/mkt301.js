// MKT 301 — Consumer Behavior. Professor Seraphina Okpabi, the Brand Studio
// (the Launch Yard). Why people buy (needs, motives, habits); perception, memory
// and attitudes; decisions and persuasion; culture, groups and ethics. Its
// stations: 0 the demonstration table, 1 the mock-up wall (Imogen: what a glance
// takes in; which ad claims cross a line), 2 the focus-group table (Kofi: a
// shopper's week of habits; a menu with a decoy). MKT 201 taught segments, the
// four Ps and campaign measures; this class asks why a person chooses.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mkt301-1',
    title: 'Why people buy: needs, motives and habits',
    minutes: 13,
    goals: [
      'Name the functional, emotional and social motives behind a purchase',
      'Tell routine, limited and extensive decisions apart',
      'Explain how a habit forms and what can break it',
    ],
    steps: [
      {
        say: 'Welcome back to the Brand Studio. In 201 we asked who the customer is. In 301 we ask something harder: why does that person choose what they choose?',
        board: {
          title: 'MKT 301 · Lesson 1: Why people buy',
          lines: [
            'Needs and motives, three kinds',
            'How much thought a purchase gets',
            'Habits: the choices nobody makes',
            'What really moves a shopper',
          ],
        },
      },
      { say: 'People are not spreadsheets. Ask a shopper why she bought and you get a tidy reason. The real reason is often one she could not name.' },
      {
        say: 'Psychologist Abraham Maslow sorted human needs into five layers. Marketers still use it as a checklist of what a purchase might be serving.',
        board: {
          title: 'Maslow’s five needs',
          lines: [
            'Physiological: food, sleep, warmth',
            'Safety: security, health, a stable income',
            'Belonging: friends, family, community',
            'Esteem: respect, status, achievement',
            'Self-actualization: growth, becoming who you could be',
          ],
        },
      },
      { say: 'A caution. People do not climb it like a ladder. A hungry artist still wants to make art. Use it as a list of motives, not a strict order.' },
      {
        say: 'In practice marketers sort motives into three kinds. One purchase often serves more than one.',
        board: {
          title: 'Three kinds of motive',
          lines: [
            'Functional: it does a job (keeps me dry)',
            'Emotional: it makes me feel something (safe, proud)',
            'Social: it says something to others (I belong)',
            'Rain jacket: dry · cozy · the brand my friends wear',
          ],
        },
      },
      {
        check: {
          ask: 'A student pays $180 for sneakers when $60 pairs run just as well. The logo is one her friends recognize. Which motive is doing the most work?',
          replies: ['Functional', 'Social', 'Physiological', 'None: it is irrational'],
          right: 1,
          why: 'The extra $120 buys no running performance. It buys a signal to friends, a social motive. It is not irrational: it just serves a goal the sneaker’s specs do not show.',
        },
      },
      { say: 'Now, how hard does a person think? That depends on involvement: how much the purchase matters to them and how much it costs if they are wrong.' },
      {
        say: 'High involvement buys get real research. Low involvement buys barely get a thought. Marketers name three levels of decision.',
        board: {
          title: 'Three levels of decision',
          lines: [
            'Routine: a cheap, familiar item (milk). Little thought.',
            'Limited: some comparing (a new shampoo)',
            'Extensive: big, risky, rare (a laptop, a car)',
            'The more it matters, the more the buyer searches',
          ],
        },
      },
      {
        check: {
          ask: 'Which purchase is most likely an extensive decision for a student?',
          replies: ['A pack of gum at checkout', 'A laptop for the next four years', 'The usual cereal', 'A refill of printer paper'],
          right: 1,
          why: 'It is costly, rare and hard to undo, so people read reviews, compare and ask friends. The others are low-risk and repeated, so they run on routine.',
        },
      },
      {
        say: 'Many everyday purchases are routine, and many of those are habits. A habit is a loop: a cue, then a routine, then a reward.',
        board: {
          title: 'The habit loop',
          lines: [
            'Cue: a trigger in the setting (walking past the café)',
            'Routine: the act (buy the usual iced coffee)',
            'Reward: the payoff (a small lift, a break)',
            'Repeat in the same setting and it runs without thought',
          ],
        },
      },
      { say: 'For a marketer that changes the goal. For a habit buyer, the work is not to persuade each time. It is to be the default when the cue shows up.' },
      {
        lab: {
          title: 'A shopper’s week at the focus-group table',
          at: 2,
          intro: 'Come over to the focus-group table. Kofi has a week of purchase notes from one student, Maya. Let’s read her habits.',
          steps: [
            {
              do: 'Read Maya’s diary',
              see: 'Mon, Tue, Wed and Fri: iced coffee at the same café at 8:10 AM, the same order, on the way to class. Thursday: no class, no coffee. Saturday: tried a new café with a friend.',
            },
            {
              do: 'Name the pattern',
              ask: 'What is the cue for Maya’s weekday coffee?',
              replies: ['A coupon in her email', 'Walking past the café on the way to class', 'The price of coffee that day'],
              right: 1,
              why: 'Four weekdays, same time, same place, same order: a habit cued by her route. No class on Thursday, so no cue and no coffee.',
            },
            {
              do: 'Ask Maya why she picks that café',
              see: 'Maya: “I don’t know. It’s just where I go.” Kofi: “That is common. When a habit runs, people make up a reason afterward, or have none to give.”',
            },
            {
              do: 'Predict what breaks the habit',
              ask: 'Which is most likely to break Maya’s weekday habit?',
              replies: ['A rival’s 10% coupon', 'Her class moving to the afternoon', 'A billboard for another café'],
              right: 1,
              why: 'Habits are tied to context. When the cue goes, the habit often goes with it. Moves, new jobs and new schedules are when buyers are most open to a switch.',
            },
          ],
          record: 'In your own words: why is “why did you buy it?” an unreliable question for a habit?',
          after: 'Exactly. Kofi’s trick is to ask what happened before the purchase, not what the person thinks of it.',
        },
      },
      { say: 'Habits give a brand a hidden advantage and a hidden risk. The advantage is steady sales. The risk is a life change that takes away the cue.' },
      {
        check: {
          ask: 'A grocery chain sees many shoppers switch stores right after they move to a new town. What does habit theory say?',
          replies: [
            'Moving made them dislike the old store',
            'Their cues and routes changed, so the old habit lost its trigger',
            'They suddenly became price sensitive',
            'Habits never matter for groceries',
          ],
          right: 1,
          why: 'A new town means new routes and new surroundings, so the cues for the old habit are gone. It is a good moment to win a customer’s first few shops.',
        },
      },
      {
        note: {
          prompt: 'Think of something you buy without thinking. What is the cue, the routine and the reward?',
          example: 'Cue: leaving the gym. Routine: protein shake from the same stand. Reward: a quiet five minutes.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now put the idea to work. Pick a purchase you made recently and read its motives, the way a researcher would.',
        board: {
          title: 'Your turn: read a purchase',
          lines: [
            'What did you buy, and what job did it do? (functional)',
            'How did it make you feel? (emotional)',
            'What did it say to others, or about you? (social)',
          ],
        },
      },
      {
        code: {
          title: 'Read the motives behind a purchase',
          kind: 'write',
          prompt: 'Describe one thing you bought. In 3 to 6 sentences, name its functional, emotional and social motives, using those three words.',
          starter: 'I bought ',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Mentions a functional motive', uses: '\\bfunctional\\b', flags: 'i' },
            { name: 'Mentions an emotional motive', uses: '\\bemotional\\b', flags: 'i' },
            { name: 'Mentions a social motive', uses: '\\bsocial\\b', flags: 'i' },
            { name: 'Between 35 and 140 words', words: [35, 140] },
          ],
          hints: [
            'One sentence for what you bought, then one for each of the three motives.',
            'Use the words directly: “The functional reason was …”, “The emotional reason was …”, “The social reason was …”.',
          ],
          solution: 'I bought a pair of wireless earbuds. The functional reason was that my old wired ones broke and I need music on the bus. The emotional reason was that they make my commute feel calmer. The social reason was that my friends all have the same ones, and I did not want to be the one still tangled in a cord.',
          review: 'The professor looks for three DIFFERENT motives that fit the purchase, each tied to the actual product, not three restatements of the same one.',
          after: 'Good. Next time you see an ad, ask which of the three it is working on. Most work on more than one.',
        },
      },
      { say: 'Today in one line: people buy for the job, the feeling and the signal, and a lot of buying is habit that no one is deciding at all.' },
    ],
    recap: [
      'Maslow’s needs are a checklist of motives, not a strict ladder.',
      'A purchase can serve functional, emotional and social motives at once.',
      'Routine, limited and extensive decisions get more thought as the stakes rise.',
      'A habit is a cue, a routine and a reward. It breaks most easily when the cue changes.',
    ],
    words: [
      { term: 'motive', means: 'the reason that drives a person to act or buy' },
      { term: 'functional motive', means: 'wanting a product for the job it does' },
      { term: 'emotional motive', means: 'wanting a product for how it makes you feel' },
      { term: 'social motive', means: 'wanting a product for what it says to other people' },
      { term: 'involvement', means: 'how much a purchase matters to the buyer and how much thought it gets' },
      { term: 'habit loop', means: 'a cue, a routine and a reward, repeated until it runs without thought' },
    ],
    homework: {
      deed: 'Keep a three-day purchase diary and label each habit',
      how: 'For three days, write down every purchase you make, large or small. Beside each note the cue (what was happening just before), the routine and the reward. Mark each one routine, limited or extensive. At the end circle the one that is most a habit and say what would change it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mkt301-2',
    title: 'Perception, memory and attitudes',
    minutes: 14,
    goals: [
      'Explain why shoppers notice some things and miss others',
      'Tell recall from recognition and say what each means for a brand',
      'Compute a simple multi-attribute attitude score',
    ],
    steps: [
      {
        say: 'A shopper meets a thousand things in a store and sees a few. Today a message travels from the shelf into the mind: noticed, remembered, believed.',
        board: {
          title: 'MKT 301 · Lesson 2: Perception, memory, attitudes',
          lines: [
            'Noticing: exposure and attention',
            'Meaning: how a person reads what they notice',
            'Memory: recall and recognition',
            'Attitudes: what a person thinks of a brand',
          ],
        },
      },
      {
        say: 'Perception has three steps. Exposure: the shopper is in range. Attention: she notices it. Interpretation: she decides what it means.',
        board: {
          title: 'Perception in three steps',
          lines: [
            'Exposure: the message reaches the senses',
            'Attention: the mind picks it out from the rest',
            'Interpretation: the mind gives it a meaning',
            'A message can fail at any one step',
          ],
        },
      },
      { say: 'Attention is selective. You miss truck ads until you shop for a truck. Then they are everywhere. The ads did not change. Your needs did.' },
      { say: 'Things also win attention by contrast: a bright color among dull ones, a surprise, a face. That is why a package must stand out among its neighbors.' },
      {
        lab: {
          title: 'The three-second shelf at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has a shelf of six cereal boxes. You get a three-second glance. Then she asks what you saw.',
          steps: [
            {
              do: 'Glance at the shelf for three seconds',
              see: 'Five boxes are blue with white type. One box is orange with a large black number “12g protein” on its front. All six are the same size.',
            },
            {
              do: 'Say which one you noticed first',
              ask: 'Which box is most likely to be noticed first?',
              replies: ['A blue box in the middle', 'The orange box with the large number', 'The box on the far left'],
              right: 1,
              why: 'It differs from its neighbors in color and carries one clear, large claim. Contrast and a simple message win attention in a busy aisle.',
            },
            {
              do: 'Cover the shelf and recall it',
              see: 'Imogen: “Tell me the brands on the shelf.” You recall the orange box’s big claim but cannot name a single blue box. Shown a list afterward, you recognize several of them.',
            },
            {
              do: 'Work out what that shows',
              ask: 'What is the difference between what you could name and what you recognized?',
              replies: ['Recall is harder than recognition', 'Recognition is harder than recall', 'There is no difference'],
              right: 0,
              why: 'Recall means pulling a name from memory with no help. Recognition means knowing it when you see it. Recognition is much easier, and many brands only get that far.',
            },
          ],
          record: 'In your own words: what makes a package get noticed in three seconds, and what did the blue boxes fail to do?',
          after: 'That is the job of a package: be seen, be understood in a glance, and be remembered. Imogen designs for those three seconds.',
        },
      },
      { say: 'Interpretation comes next. Shoppers read cues: heavier feels better made, a darker color feels richer, a higher price suggests higher quality.' },
      { say: 'Expectations color what people taste, too. The same juice in a plain cup or a fancy bottle can earn two verdicts. Packaging is part of the product.' },
      {
        say: 'One more law of noticing. The smallest change you can notice depends on the starting level. A dollar on a $5 lunch shows. On a $500 phone, no.',
        board: {
          title: 'The just noticeable difference',
          lines: [
            'Noticing a change depends on the change as a share of the start',
            '$1 on $5 is 20%: noticed',
            '$1 on $500 is 0.2%: usually missed',
            'Weber’s law: the threshold grows with the starting level',
          ],
        },
      },
      {
        check: {
          ask: 'A snack maker wants a price rise shoppers will not notice. By Weber’s law, which is most likely to slip past them?',
          replies: ['10 cents on a $1 bar', '10 cents on a $10 box', '$1 on a $1 bar', '10 cents on a 50 cent bar'],
          right: 1,
          why: 'A small share of the starting price is the hardest to notice. 10 cents is 1% of $10 but 10% of $1 and 20% of 50 cents.',
        },
      },
      {
        say: 'Memory has stages. Short-term memory holds only a handful of items and fades in seconds. Repetition and meaning move a message into long-term memory.',
        board: {
          title: 'How a brand is remembered',
          lines: [
            'Unaided recall: name brands in a category, no help',
            'Top of mind: the first one named',
            'Aided recognition: you know it when you see it',
            'Brands with strong recall win the shortlist',
          ],
        },
      },
      {
        check: {
          ask: 'Asked to name any running-shoe brand, a woman names one at once, and then says “oh, and Brooks” when shown a list. What is the first one called?',
          replies: ['Aided recognition', 'Top of mind', 'Brand loyalty', 'Selective exposure'],
          right: 1,
          why: 'The brand she named first, with no help, is top of mind. Brooks was only recognized once she saw it, which is aided recognition.',
        },
      },
      {
        say: 'Now attitudes. An attitude is a lasting overall judgment of a thing. It has three parts: what you believe, feel and tend to do.',
        board: {
          title: 'The three parts of an attitude',
          lines: [
            'Cognition: what I believe (this bag is sturdy)',
            'Affect: how I feel (I love it)',
            'Behavior: what I tend to do (I will buy it)',
            'Change any one and the attitude can move',
          ],
        },
      },
      { say: 'Attitudes are built from beliefs, and beliefs can be measured. That lets us put a number on how a shopper sees a brand, and compare brands fairly.' },
      {
        say: 'A simple model scores an attitude from beliefs. Weigh each feature by how much the buyer cares, rate the brand on it from 1 to 10, then add it up.',
        board: {
          title: 'Multi-attribute attitude score',
          lines: [
            'score = sum of (importance × rating)',
            'Weights: battery 0.5 · camera 0.3 · price 0.2',
            'Phone X: battery 8 · camera 6 · price 5',
            '0.5×8 + 0.3×6 + 0.2×5 = 4.0 + 1.8 + 1.0 = 6.8',
          ],
        },
      },
      {
        solve: {
          title: 'Score a rival phone',
          prompt: 'Same buyer, same weights: battery 0.5, camera 0.3, price 0.2. Phone Y is rated battery 6, camera 9, price 8. What is Y’s attitude score? (Phone X scored 6.8.)',
          answer: 7.3,
          tolerance: 0.05,
          hints: [
            'Multiply each rating by its weight: battery 0.5 × 6, camera 0.3 × 9, price 0.2 × 8.',
            'That is 3.0, 2.7 and 1.6. Add the three.',
          ],
          solution: '0.5 × 6 = 3.0. 0.3 × 9 = 2.7. 0.2 × 8 = 1.6. Total = 3.0 + 2.7 + 1.6 = 7.3. Phone Y scores higher than X (6.8).',
          after: 'Y wins on the model even though X has the better battery: Y’s lead on camera and price outweighs it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: by this model, what are two ways a brand with a lower score could raise it?',
          look: ['belief', 'rating', 'importance', 'attribute', 'change'],
          model: 'It can change a belief, by showing the shopper it is better on a feature than they thought. Or it can raise the importance of a feature it is strong on, or add a new feature the shopper cares about.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: a message must be seen, understood, remembered and believed, and it can fail at every step.' },
    ],
    recap: [
      'Perception runs through exposure, attention and interpretation, and attention is selective.',
      'Weber’s law: the smallest noticeable change grows with the starting level.',
      'Recall is harder than recognition. Top-of-mind brands win the shortlist.',
      'An attitude has beliefs, feelings and tendencies. A score is the sum of importance × rating.',
    ],
    words: [
      { term: 'selective attention', means: 'noticing what matters to you now and screening out the rest' },
      { term: 'just noticeable difference', means: 'the smallest change in a stimulus a person can detect' },
      { term: 'unaided recall', means: 'naming brands from memory with no cues' },
      { term: 'aided recognition', means: 'knowing a brand when you are shown it' },
      { term: 'top of mind', means: 'the first brand a person names in a category' },
      { term: 'attitude', means: 'a lasting overall judgment of a brand or product' },
      { term: 'multi-attribute model', means: 'scoring a brand by adding up importance × rating for each feature' },
    ],
    homework: {
      deed: 'Run a mini recall test on five friends and score two brands',
      how: 'Ask five people to name as many brands as they can in one category, such as sneakers, with no help. Note who is named first and how often. Then pick one person and two brands: ask them to weigh three features out of 1, rate each brand 1 to 10, and compute both scores with importance × rating. Write one line on what surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mkt301-3',
    title: 'Decision-making and persuasion',
    minutes: 14,
    goals: [
      'Walk through the five stages of a purchase decision',
      'Name common mental shortcuts and where marketers use them',
      'Predict how a decoy option changes a choice',
    ],
    steps: [
      {
        say: 'A purchase is rarely one moment. It is a path with five stages. Where a shopper is on that path decides what a marketer should say.',
        board: {
          title: 'MKT 301 · Lesson 3: Decisions and persuasion',
          lines: [
            'The five stages of a buying decision',
            'How shoppers cut the list down',
            'Shortcuts the mind takes',
            'Persuasion tools, and where they work',
          ],
        },
      },
      {
        say: 'Here is the path. It was named long ago and it still maps most considered purchases.',
        board: {
          title: 'Five stages of a purchase',
          lines: [
            '1. Need recognition: I notice a gap',
            '2. Information search: I look around',
            '3. Evaluation of alternatives: I compare',
            '4. Purchase: I buy (or not)',
            '5. After purchase: I judge how it went',
          ],
        },
      },
      { say: 'People do not weigh every brand. They keep a short list, the consideration set, of a few names. If you are not on it, you are not in the contest.' },
      {
        say: 'They compare in two styles. In a compensatory choice, a strength can offset a weakness. In a non-compensatory one, a single dealbreaker ends it.',
        board: {
          title: 'Two ways to compare',
          lines: [
            'Compensatory: great camera can offset a high price',
            '(last lesson’s importance × rating model)',
            'Non-compensatory: “must be under $500,” no matter what',
            'A dealbreaker removes a brand before any scoring',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer says, “I only consider hotels with free cancellation. Then I choose on price.” Which style is the first rule?',
          replies: ['Compensatory', 'Non-compensatory: a dealbreaker', 'Habit', 'Recognition'],
          right: 1,
          why: 'No strength can make up for missing free cancellation, so hotels without it are out before price is looked at. That is a non-compensatory rule.',
        },
      },
      { say: 'The fifth stage is where a brand is judged. Satisfaction is what you got against what you expected. Beat it and win a fan. Miss it and meet a critic.' },
      { say: 'After a big purchase, many people doubt: did I choose right? That is cognitive dissonance. A thank-you note and a clear return policy ease it.' },
      {
        say: 'Psychologist Daniel Kahneman wrote about System 1, fast and automatic, and System 2, slow and deliberate. Much everyday buying runs on System 1.',
        board: {
          title: 'Shortcuts the fast mind takes',
          lines: [
            'Anchoring: the first number sets the scale (“was $120”)',
            'Social proof: if many choose it, it must be good',
            'Scarcity: what is rare seems more valuable',
            'Default: the pre-chosen option usually wins',
          ],
        },
      },
      { say: 'These shortcuts are not stupidity. A mind that checked every claim would never finish shopping. They usually work, so they can be abused.' },
      { say: 'Another is loss aversion: losing $20 stings more than finding $20 pleases. “Free trial” and “money-back” offers remove the fear of loss.' },
      {
        say: 'Robert Cialdini studied why people say yes. His six principles are a list of the same shortcuts, seen from the persuader’s side.',
        board: {
          title: 'Cialdini’s six principles',
          lines: [
            'Reciprocity: a free sample invites a return favor',
            'Commitment: a small yes leads to a bigger one',
            'Social proof (“many chose it”) · Authority (a real expert)',
            'Liking: we say yes to people we like',
            'Scarcity: limited time or stock',
          ],
        },
      },
      {
        check: {
          ask: 'A store tags a jacket “Was $120, now $79.” Which shortcut is the tag leaning on most?',
          replies: ['Reciprocity', 'Authority', 'Anchoring', 'Liking'],
          right: 2,
          why: 'The old price of $120 sets the scale, so $79 feels like a bargain. Whether it is honest depends on whether the jacket really sold at $120.',
        },
      },
      {
        lab: {
          title: 'A decoy on the menu at the focus-group table',
          at: 2,
          intro: 'Come over to the focus-group table. Kofi has two menus for a streaming service. One group sees each. Let’s predict what changes.',
          steps: [
            {
              do: 'Read menu 1',
              see: 'Two plans. Basic: $8 a month, with ads, one screen. Premium: $14 a month, no ads, four screens, downloads.',
            },
            {
              do: 'Read menu 2',
              see: 'Three plans. Basic $8 as before. Premium $14 as before. A new one, Plus: $13.50, no ads but one screen and no downloads.',
            },
            {
              do: 'Predict the shift',
              ask: 'Which plan gains the most buyers on menu 2, compared with menu 1?',
              replies: ['Basic', 'Plus', 'Premium'],
              right: 2,
              why: 'Plus is only 50 cents less than Premium and clearly worse, so Premium looks like a bargain by comparison. Researchers have seen this decoy effect many times.',
            },
            {
              do: 'Ask Kofi who picks Plus',
              see: 'Kofi: “Almost no one. It is not there to sell. It is there to make the choice next to it look good. Whether it works in your market, you have to test.”',
            },
            {
              do: 'Judge the use',
              ask: 'Is adding a decoy plan a fair practice?',
              replies: ['Always: it is only a menu', 'Never: it is a trick', 'It depends on whether the buyer still gets what they need'],
              right: 2,
              why: 'A real option that helps people compare is fine. A fake one built to push buyers toward a worse deal is not. We will build a test for that in lesson 4.',
            },
          ],
          record: 'In your own words: how does a decoy change a choice without anyone choosing the decoy?',
          after: 'Context changes choices. That is useful for a designer to know, and for a shopper too.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do shoppers use shortcuts like social proof, and why do they usually work?',
          look: ['fast', 'effort', 'time', 'usually', 'good'],
          model: 'Choosing carefully is slow and tiring. Shortcuts like “many people picked it” are usually right, so the mind relies on them. They fail when someone fakes the signal.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now you try. Pick a recent purchase you made that was not routine, and walk it through the five stages in a short paragraph.',
        board: {
          title: 'Your turn: five stages',
          lines: [
            'What triggered the need?',
            'Where did you search?',
            'What did you compare, and what decided it?',
            'How did you feel afterward?',
          ],
        },
      },
      {
        code: {
          title: 'Walk a purchase through the five stages',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, tell the story of one real purchase through all five stages. Name what triggered it, where you searched, what you compared and how you felt after.',
          starter: '',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Says what set it off (need, noticed, broke, wanted)', uses: '\\b(need|needed|noticed|broke|broken|died|stopped|cracked|lost|wanted|ran out)\\b', flags: 'i' },
            { name: 'Says where you searched or looked', uses: '\\b(search|searched|looked|read|reviews?|asked|compared online)\\b', flags: 'i' },
            { name: 'Says what you compared', uses: '\\b(compar\\w*|alternatives?|options?|versus|vs|cheaper|better)\\b', flags: 'i' },
            { name: 'Says what you bought', uses: '\\b(bought|purchased|ordered|picked|chose)\\b', flags: 'i' },
            { name: 'Says how you felt afterward', uses: '\\b(after|afterward|since|now|happy|regret|glad|satisfied|disappointed)\\b', flags: 'i' },
            { name: 'Between 50 and 160 words', words: [50, 160] },
          ],
          hints: [
            'One sentence or two per stage: trigger, search, compare, buy, afterward.',
            'Start with what went wrong or what you noticed, then “I looked at…”, “I compared…”, “I bought…”, “Afterward I felt…”.',
          ],
          solution: 'My laptop battery died after three years, so I needed a new one before finals. I searched for reviews and asked two friends what they used. I compared three laptops on battery life and price, and ruled out one that was too heavy. I bought the cheaper of the other two. Afterward I was glad, though I felt a little doubt the first week, until the battery lasted all day.',
          review: 'The professor looks for all five stages in order, specific details, and honesty about the doubt or satisfaction afterward.',
          after: 'Nice. Notice where you were closest to a habit and where you were really deciding. That tells a marketer where to speak.',
        },
      },
      { say: 'Today in one line: people move through five stages, narrow the list, lean on shortcuts, and context shapes the choice.' },
    ],
    recap: [
      'The five stages: need recognition, search, evaluation, purchase, after-purchase judgment.',
      'Shoppers hold a short consideration set, and a dealbreaker rule can remove a brand before scoring.',
      'Mental shortcuts such as anchoring, social proof, scarcity and defaults usually help people and can be misused.',
      'A decoy changes a choice by changing the comparison, not by being chosen.',
    ],
    words: [
      { term: 'consideration set', means: 'the short list of brands a shopper actually weighs' },
      { term: 'compensatory rule', means: 'a choice rule where strengths can make up for weaknesses' },
      { term: 'non-compensatory rule', means: 'a choice rule with a dealbreaker that no strength can offset' },
      { term: 'cognitive dissonance', means: 'the discomfort after a choice, from doubt that it was the right one' },
      { term: 'anchoring', means: 'letting the first number you see set the scale for what follows' },
      { term: 'loss aversion', means: 'feeling a loss more strongly than an equal gain' },
      { term: 'decoy effect', means: 'an extra, rarely chosen option that makes another option look better' },
    ],
    homework: {
      deed: 'Find three persuasion shortcuts in the ads or pages you see today',
      how: 'Over one day, collect three real ads, store tags or web pages. For each, name which shortcut it uses: anchoring, social proof, scarcity, default, reciprocity or another from the board. Write whether the claim looks true or merely hopeful and what would make you check. Ten to fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mkt301-4',
    title: 'Culture, groups and ethical marketing',
    minutes: 13,
    goals: [
      'Describe how culture, reference groups and family shape a purchase',
      'Judge whether a marketing claim or tactic is honest',
      'Rewrite a pushy message so it is truthful and still persuasive',
    ],
    steps: [
      {
        say: 'So far we looked inside one head. But nobody shops alone. Culture, friends and family are in every cart. And persuasion has limits. We end on both.',
        board: {
          title: 'MKT 301 · Lesson 4: Culture, groups, ethics',
          lines: [
            'Culture and subculture',
            'Reference groups and influencers',
            'Roles in a household purchase',
            'Where persuasion becomes manipulation',
          ],
        },
      },
      {
        say: 'Culture is the shared values, customs and meanings of a group. It teaches what a gift should be, what a good meal is and what a color means.',
        board: {
          title: 'Culture and subculture',
          lines: [
            'Culture: shared values, customs and meanings',
            'Subculture: a smaller group with its own (gamers, runners)',
            'Meanings differ: white is for weddings in the U.S.,',
            'and for mourning in parts of East Asia',
          ],
        },
      },
      { say: 'Subcultures matter at home, too. A gamer, a runner and a knitter in one town each have their own words, heroes and shops.' },
      { say: 'The lesson for a marketer: never assume your meaning travels. Test a name, color and slogan with people from the culture you are entering.' },
      {
        say: 'People also look to groups they are in, want to be in or want to avoid. Those are reference groups.',
        board: {
          title: 'Reference groups',
          lines: [
            'Membership: groups I belong to (my team, my class)',
            'Aspirational: groups I want to join (pro athletes)',
            'Dissociative: groups I want to avoid being mistaken for',
            'An opinion leader is a trusted voice inside a group',
          ],
        },
      },
      {
        check: {
          ask: 'A teenager buys the shoes a famous pro uses, though she has never played at that level. Which kind of reference group is the pro?',
          replies: ['Membership', 'Aspirational', 'Dissociative', 'Family'],
          right: 1,
          why: 'She wants to be like the pro, not part of the pro’s world today. That is an aspirational reference group. Brands pay for endorsements to borrow that pull.',
        },
      },
      { say: 'Word of mouth is the oldest reference group at work. People often trust a friend’s tip more than an ad, which is why brands court opinion leaders.' },
      { say: 'Households have roles too: one starts the idea, one influences, one decides, one buys, one uses. A parent may buy the cereal a child chose.' },
      {
        check: {
          ask: 'A toy ad is aimed at a six-year-old, but a parent will pay. Which role is the child most likely to play?',
          replies: ['Buyer', 'Decider with the budget', 'Initiator or influencer', 'None'],
          right: 2,
          why: 'Children often start the request and push for it, but the adult holds the money and makes the final call. A good marketer speaks to both.',
        },
      },
      {
        say: 'Now the hard part. The same tools that help a shopper decide can also be used to fool her. Where is the line? Start with what the law asks.',
        board: {
          title: 'Where the line sits',
          lines: [
            'In the U.S., the Federal Trade Commission polices',
            'deceptive ads and hidden paid endorsements.',
            'A claim must be true and backed by evidence.',
            'A paid endorser must clearly disclose the payment.',
          ],
        },
      },
      {
        lab: {
          title: 'Three ads at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has pinned up three ads that a client has asked her to approve. Judge each one.',
          steps: [
            {
              do: 'Read ad A',
              ask: 'A supplement says “Clinically proven to boost energy.” The client has no study. What is wrong?',
              replies: ['Nothing: ads can exaggerate', 'It states a fact it cannot support', 'It is too short'],
              right: 1,
              why: 'A claim of proof needs evidence behind it. Saying “clinically proven” with no study is deception, and in the U.S. it can draw action from the FTC.',
            },
            {
              do: 'Read ad B',
              ask: 'A shop’s “Sale ends in 10:00” timer resets to 10:00 each time the page loads. What is it?',
              replies: ['Clever urgency', 'A fake deadline that deceives the buyer', 'A fair use of scarcity'],
              right: 1,
              why: 'Scarcity and urgency are fair when real. A timer that never runs out makes up a deadline, so the buyer is misled about the time they have.',
            },
            {
              do: 'Read ad C',
              ask: 'A creator is paid to praise a backpack but posts it as if she just loves it. What is missing?',
              replies: ['A bigger logo', 'A clear disclosure of the payment', 'More hashtags'],
              right: 1,
              why: 'Followers weigh a friend’s praise differently from a paid ad. In the U.S. a material connection must be disclosed clearly where viewers will see it.',
            },
            {
              do: 'Ask Imogen what she does',
              see: 'Imogen: “I ask one thing. If the customer saw exactly how this was made and why, would they feel cheated? If yes, we change it.”',
            },
          ],
          record: 'In your own words: what is the difference between urgency that is real and urgency that is made up?',
          after: 'Good eyes. Imogen’s question is a good test of your own: would they feel cheated if they saw how it worked?',
        },
      },
      {
        say: 'Persuasion helps a person reach a choice that serves them. Manipulation works by getting around their judgment. Use four questions to tell them apart.',
        board: {
          title: 'Four ethics questions',
          lines: [
            'Is it true, and can I show the evidence?',
            'Would the buyer feel cheated if they saw how it worked?',
            'Does it exploit a weakness (fear, a child, a crisis)?',
            'Does the buyer still end up with something useful?',
          ],
        },
      },
      { say: 'Take extra care with the vulnerable. Kids judge ads less well, and in the U.S. a law, COPPA, limits collecting data from kids under 13 online.' },
      {
        check: {
          ask: 'A cancel button is hidden five screens deep, while sign-up takes one click. Using the four questions, what is the problem?',
          replies: [
            'Nothing: customers can search',
            'The buyer would feel cheated seeing how it works',
            'It lowers revenue',
            'The button is too small',
          ],
          right: 1,
          why: 'The design makes quitting hard on purpose. Customers who saw the intent would feel tricked, which is the sign of a manipulative design and a loss of trust.',
        },
      },
      {
        note: {
          prompt: 'Think of a time a company’s sales tactic made you feel pushed or tricked. What did it do?',
          example: 'A shop kept a countdown banner that reset when I came back the next day.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last task: take a pushy message and make it honest without making it dull. Honest persuasion sells again next month.',
        board: {
          title: 'Your turn: tell it straight',
          lines: [
            'Keep the real fact (the price, the real end date)',
            'Drop fake pressure and guilt',
            'Give the buyer a reason to act that is true',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite a pushy ad honestly',
          kind: 'write',
          prompt: 'Pushy ad: “LAST CHANCE!! Sale ends in minutes! Everyone is buying this $40 backpack — you will regret missing out!!” The real sale ends Sunday. Rewrite it in 2 to 4 honest sentences.',
          starter: 'LAST CHANCE!! ',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'Gives the real end date, Sunday', uses: '\\bSunday\\b', flags: 'i' },
            { name: 'Gives the real price, $40', uses: '\\$\\s?40\\b' },
            { name: 'No fake-pressure words', lacks: 'last chance|in minutes|will regret|missing out|everyone is|everyone.s buying|hurry up|!!', flags: 'i' },
            { name: 'Names a real reason to buy the backpack', uses: '\\b(because|so|which|that)\\b', flags: 'i' },
            { name: 'Between 18 and 60 words', words: [18, 60] },
          ],
          hints: [
            'Say the price and the real end date plainly: “$40 through Sunday.”',
            'Add one true reason to want the backpack, such as what it carries or how it is made, and drop the guilt and the shouting.',
          ],
          solution: 'Our trail backpack is $40 through Sunday, when the sale ends. It has a padded laptop sleeve and a water-resistant shell, so it holds up on a rainy commute. Take a look and see if it fits how you carry your things.',
          review: 'The professor looks for the true facts kept (price, Sunday), the fake pressure gone, and at least one real reason to buy, in a friendly voice.',
          after: 'That version could run for years, and no one will feel tricked by it. Honest ads also survive a screenshot.',
        },
      },
      { say: 'Today in one line: culture and groups shape the choice, and a good marketer persuades with facts the customer would be glad to see.' },
    ],
    recap: [
      'Culture and subculture give products their meanings, and the meanings differ between groups.',
      'Reference groups and opinion leaders influence what people buy. Households split the roles.',
      'Fair persuasion is true, supported and does not hide how it works.',
      'Fake deadlines, hidden payments and traps to cancel are the kind of tactic buyers resent.',
    ],
    words: [
      { term: 'culture', means: 'the shared values, customs and meanings of a group of people' },
      { term: 'subculture', means: 'a smaller group inside a culture with its own values and habits' },
      { term: 'reference group', means: 'a group whose views a person uses to judge their own choices' },
      { term: 'opinion leader', means: 'a trusted person inside a group whose view others follow' },
      { term: 'endorsement', means: 'a public statement of support for a product, often paid' },
      { term: 'deceptive advertising', means: 'a claim likely to mislead a reasonable buyer on something that matters' },
    ],
    homework: {
      deed: 'Audit one ad or website against the four ethics questions',
      how: 'Find one real ad, promo email or checkout page. Write its main claim and how it tries to move you. Ask the four questions: is it true, would a buyer feel cheated, does it exploit a weakness, does the buyer still gain? Give it a verdict of fine, borderline or not fine, and write one sentence on how you would fix it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mkt301-5',
    title: 'Practice: laddering a motive',
    minutes: 13,
    goals: [
      'Climb from a product feature to a personal value with “why” questions',
      'Spot the leading question and the shallow answer',
      'Check a ladder of your own so each rung explains the one below',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the ideas. Now you practice them on real people’s words until you are sure of them.',
        board: {
          title: 'MKT 301 · Lesson 5: Laddering a motive',
          lines: [
            'Unit 2: practice until you are sure',
            'From a feature to a value',
            'A worked ladder, then one with Kofi, then yours',
            'The mistakes interviewers really make',
          ],
        },
      },
      { say: 'In lesson one you named functional, emotional and social motives. People rarely say them out loud. You have to dig, gently.' },
      {
        say: 'The tool is called laddering. It comes from means-end chain theory, which researchers have used since the 1980s. It has three rungs.',
        board: {
          title: 'The ladder',
          lines: [
            'Attribute: what the product has (a hood)',
            'Consequence: what that does for me (I stay dry)',
            'Value: why that matters to me (I feel in control)',
            'Climb by asking: “Why is that important to you?”',
          ],
        },
      },
      { say: 'Here is a worked one. A runner says she likes her watch’s GPS. Why does that matter? “I see my exact pace.” And why does that matter?' },
      {
        say: '“I stop going out too fast.” And why is that important? “I finish races proud instead of wrecked.” Now we have reached a value.',
        board: {
          title: 'Worked ladder: a running watch',
          lines: [
            'Attribute: built-in GPS',
            'Consequence: I see my exact pace',
            'Consequence: I stop starting too fast',
            'Value: I finish proud, not wrecked (achievement)',
          ],
        },
      },
      {
        check: {
          ask: 'In the watch ladder, which rung is the value?',
          replies: ['Built-in GPS', 'I see my exact pace', 'I finish proud, not wrecked', 'I stop starting too fast'],
          right: 2,
          why: 'A value is about the person, not the product: pride and achievement. GPS is an attribute. Seeing the pace and pacing better are consequences.',
        },
      },
      { say: 'Why bother? Because the value tells a marketer what to say. Ads for that watch talk about finishing strong, not about satellites.' },
      {
        say: 'Now the mistakes. These are the ones I still catch in paid researchers, so watch for them in yourself.',
        board: {
          title: 'Mistakes that break a ladder',
          lines: [
            'Leading: “Is it because it was cheaper?”',
            'Stopping at the feature: “I like the hood.”',
            'Pushing too far: asking “why” ten times',
            'Writing your reason instead of theirs',
          ],
        },
      },
      { say: 'Two or three “why” steps are usually enough. When the person starts repeating or looks annoyed, you have reached the top. Thank them.' },
      { say: 'Vary the question so it does not feel like a test: “What does that do for you?” “What would happen if it didn’t?” “How does that feel?”' },
      {
        lab: {
          title: 'Laddering a water bottle with Kofi',
          at: 2,
          intro: 'Come over to the focus-group table. Kofi is talking to a student about her steel water bottle. You choose his next question.',
          steps: [
            {
              do: 'Hear her first answer',
              see: 'Student: “I like that it keeps water cold all day.” That is an attribute. Kofi nods and waits for you.',
            },
            {
              do: 'Choose the next question',
              ask: 'Which question climbs the ladder without leading her?',
              replies: [
                'Why does cold water matter to you?',
                'Isn’t it also good for the planet?',
                'Would you pay more for one?',
              ],
              right: 0,
              why: 'It asks “why” about her own words. The second puts a reason in her mouth. The third jumps to price and stops the climb.',
            },
            {
              do: 'Listen to her answer',
              see: 'Student: “If it’s cold I actually drink it. I used to get headaches by the afternoon. Now I can focus in my last class.”',
            },
            {
              do: 'Name the rung',
              ask: '“I actually drink it, so no headaches” is which rung?',
              replies: ['Attribute', 'Consequence', 'Value'],
              right: 1,
              why: 'It is what the cold water does for her. One more “why” would likely reach a value, such as doing well in school or feeling in control.',
            },
          ],
          record: 'In your own words: why did Kofi wait for you instead of offering her a reason?',
          after: 'Good. Notice that the ad you would write is about focus, not insulation. That is what laddering is for.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “So you switched banks because of the fees, right?” What is wrong?',
          replies: [
            'Nothing, fees are a common reason',
            'It is a leading question that suggests the answer',
            'It asks about the past instead of the future',
          ],
          right: 1,
          why: 'It hands her a reason and invites a polite yes. Ask “What made you switch?” and let her tell you, even if the answer surprises you.',
        },
      },
      {
        note: {
          prompt: 'Write a three-rung ladder for something you own and like: attribute, consequence, value.',
          example: 'Attribute: noise-canceling. Consequence: I can study on the bus. Value: I feel in charge of my own time.',
        },
      },
      { pause: PAUSE },
      { say: 'Now one on your own at your writing desk. Use someone else’s words if you can, a friend or a family member. Your own will do for now.' },
      {
        code: {
          title: 'Write a ladder in plain sentences',
          kind: 'write',
          prompt: 'Choose a product someone you know likes. In 3 to 6 sentences, climb its ladder, naming the attribute, the consequence and the value with those words.',
          starter: 'The product I chose is ',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Names the attribute', uses: '\\battribute\\b', flags: 'i' },
            { name: 'Names the consequence', uses: '\\bconsequence\\b', flags: 'i' },
            { name: 'Names the value', uses: '\\bvalue\\b', flags: 'i' },
            { name: 'Between 35 and 140 words', words: [35, 140] },
          ],
          hints: [
            'One sentence for the product and who uses it, then one for each rung.',
            'Try: “The attribute is …”, “The consequence is that …”, “The value underneath is …”.',
          ],
          solution: 'The product I chose is my dad’s cordless drill. The attribute he likes is the battery that lasts all weekend. The consequence is that he finishes a project without stopping to recharge or borrow tools. The value underneath is independence: he likes fixing things himself instead of waiting for someone.',
          review: 'The professor looks for three rungs that truly climb: each one answers “why does that matter?” for the one below, and the value is about the person, not the product.',
          after: 'Read it top down now: “He values independence, so he wants to finish without stopping, so he needs a long battery.” If it reads true, it holds.',
        },
      },
      { say: 'That top-down read is your self-check. If any link sounds forced, you probably supplied it yourself. Go back and ask again.' },
      { say: 'Today in one line: features lead to consequences, consequences lead to values, and a good interviewer climbs without pushing.' },
    ],
    recap: [
      'Laddering climbs from an attribute to a consequence to a personal value by asking “why is that important to you?”.',
      'Two or three steps are usually enough. Stop when the person repeats or tires.',
      'Leading questions and stopping at the feature are the two most common mistakes.',
      'Check a ladder by reading it top down: each rung should explain the one below it.',
    ],
    words: [
      { term: 'laddering', means: 'an interview method that climbs from a product feature to a personal value by asking why' },
      { term: 'means-end chain', means: 'the link from a product attribute, to what it does for a person, to the value it serves' },
      { term: 'attribute', means: 'a feature a product has, such as a hood or a long battery' },
      { term: 'consequence', means: 'what an attribute does for the person who uses it' },
      { term: 'personal value', means: 'a lasting goal a person cares about, such as security, pride or belonging' },
      { term: 'leading question', means: 'a question that suggests the answer the asker wants' },
    ],
    homework: {
      deed: 'Ladder two people about a recent purchase and write both ladders',
      how: '1. Ask two people (a friend, a roommate, a family member) about something they bought in the last month and like.\n2. Ask what they like about it, then “why is that important to you?” two or three times. Do not suggest reasons.\n3. Write each ladder: attribute, consequence(s), value, using their words in quotes.\n4. Under each, write one line an honest ad could say to someone like them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mkt301-6',
    title: 'Practice: attention, recall and shrinking packs',
    minutes: 13,
    goals: [
      'Run a quick glance test and an unaided recall test fairly',
      'Work out a unit price change and judge if shoppers will notice',
      'Avoid the common mistakes in testing what people remember',
    ],
    steps: [
      {
        say: 'Lesson two gave you perception, memory and Weber’s law. Today you use them the way a brand team does: on a real pack and a real price.',
        board: {
          title: 'MKT 301 · Lesson 6: Attention and recall, practiced',
          lines: [
            'A five-second glance test',
            'Unaided recall, then aided',
            'Unit prices and shrinking packs',
            'Mistakes that fool the tester',
          ],
        },
      },
      { say: 'A shopper passes a shelf in a few seconds. The question for any pack is simple: what does a stranger take in at a glance?' },
      {
        say: 'Brand teams test it cheaply. Show the pack for five seconds, hide it, and ask what the person remembers. Write it down word for word.',
        board: {
          title: 'The five-second glance test',
          lines: [
            'Show the pack or page for 5 seconds, then hide it',
            'Ask: “What do you remember seeing?”',
            'Then: “What is it, and who is it for?”',
            'Write their words, not your summary',
            'Five strangers beat fifty friends',
          ],
        },
      },
      {
        lab: {
          title: 'A glance test at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has two versions of a granola pack. Five shoppers saw each one for five seconds.',
          steps: [
            {
              do: 'Read the answers for pack A',
              see: 'Pack A, a busy design with six claims: four of five people remembered “a mountain picture.” One remembered the brand. None could say what made it different.',
            },
            {
              do: 'Read the answers for pack B',
              see: 'Pack B, one big claim, “10 g protein,” on a plain background: four of five remembered “protein.” Three remembered the brand name.',
            },
            {
              do: 'Judge the two packs',
              ask: 'Which pack does a better job on a busy shelf?',
              replies: [
                'Pack A: more claims means more reasons to buy',
                'Pack B: one clear claim and the brand got through',
                'Neither: five seconds is too short to judge',
              ],
              right: 1,
              why: 'Attention is limited. Pack A’s six claims competed, and the picture won. Pack B said one thing and the brand came along with it.',
            },
          ],
          record: 'In your own words: why did more claims lead to less being remembered?',
          after: 'That is selective attention at work. Imogen’s rule: one promise, readable at arm’s length.',
        },
      },
      { say: 'Notice what that test did not need: no budget and no software. Five strangers, a timer on a phone and a notebook. You can run it this week.' },
      { say: 'Next, memory. Always ask unaided recall first: “Which brands of granola can you name?” Only then show a list for aided recognition.' },
      { say: 'The gap between the two tells you a lot. A brand many recognize but few recall is known, yet not the one that comes to mind when they shop.' },
      {
        check: {
          ask: 'A tester shows a list of brands, then asks people which granola brands come to mind. What went wrong?',
          replies: [
            'Nothing, the order does not matter',
            'The list primed them, so the unaided answers are no longer unaided',
            'He should have used a bigger list',
          ],
          right: 1,
          why: 'Once people have seen the list, those names are fresh in mind. Unaided recall must come first, or it measures your list, not their memory.',
        },
      },
      {
        say: 'Now price. Recall Weber’s law: people notice a change by its share of the start, not its size. Brands use that, and sometimes abuse it.',
        board: {
          title: 'Shrinking packs (“shrinkflation”)',
          lines: [
            'Same price, less product: 16 oz becomes 14.5 oz',
            'The shelf price does not move, so few notice',
            'The real test: the unit price (per ounce)',
            'Unit price = price ÷ amount',
          ],
        },
      },
      { say: 'Some U.S. states require stores to post a unit price on the shelf tag; others leave it voluntary. Check your state. Either way you can work it out.' },
      {
        solve: {
          title: 'How much did the price really rise?',
          prompt: 'A bag of coffee was 16 oz for $9.99. It is now 14.5 oz, still $9.99. By what percent did the price per ounce rise? Round to one decimal place.',
          answer: 10.3,
          tolerance: 0.1,
          unit: '%',
          accept: ['10.3%'],
          hints: [
            'Work out the price per ounce before and after: $9.99 ÷ 16 and $9.99 ÷ 14.5.',
            'Or skip the dollars: the rise is 16 ÷ 14.5 − 1. That is about 0.103.',
          ],
          solution: 'Before: $9.99 ÷ 16 = $0.624 an ounce. After: $9.99 ÷ 14.5 = $0.689 an ounce. $0.689 ÷ $0.624 = 1.103, a rise of about 10.3%, with no change on the price tag.',
          after: 'A 10% rise that most shoppers never see. That is why the unit price line on a shelf tag is worth reading.',
        },
      },
      { say: 'Is shrinking a pack legal? In the U.S., usually yes, if the label states the true net amount. Many buyers still feel cheated when they find out.' },
      { say: 'And that is the brand’s risk. Once shoppers notice and post about it, the trust lost costs far more than the ounces saved.' },
      {
        check: {
          ask: 'A cereal box keeps its size, but the bag inside holds 10% less. The net weight on the label is correct. What is the biggest risk to the brand?',
          replies: [
            'A fine for a false label',
            'Shoppers who notice feel tricked and stop trusting it',
            'Weber’s law says nobody will ever notice',
          ],
          right: 1,
          why: 'With a true net weight the label is legal. But a box with more air than before feels like a trick when found, and trust is slow to win back.',
        },
      },
      {
        say: 'Last, the mistakes that fool a tester. I have made every one of these.',
        board: {
          title: 'Mistakes in testing memory',
          lines: [
            'Testing on yourself or the team: you know it too well',
            'Showing the list before asking unaided recall',
            'Asking “Did you notice the logo?”: that is a hint',
            'Writing a summary instead of their exact words',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why must unaided recall be asked before aided recognition?',
          look: ['list', 'remind', 'first', 'memory', 'unaided'],
          model: 'Showing a list reminds people of names they might not have thought of. If you ask unaided recall afterward, you are measuring your list, not what was already in their memory. So unaided comes first.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: test a glance with strangers, ask recall before showing a list, and judge a price by its unit price, not its tag.' },
    ],
    recap: [
      'A five-second glance test with a few strangers shows what a pack or page really gets across.',
      'Ask unaided recall first, then aided recognition. A list shown early spoils the test.',
      'Unit price = price ÷ amount. A smaller pack at the same price is a hidden price rise.',
      'Shrinking a pack is usually legal in the U.S. with a true label, but it can cost trust.',
    ],
    words: [
      { term: 'glance test', means: 'showing a pack or page for a few seconds, then asking what the person remembers' },
      { term: 'unaided recall', means: 'brands a person can name with no list or hint' },
      { term: 'aided recognition', means: 'brands a person picks out when shown a list or a picture' },
      { term: 'unit price', means: 'the price for one unit of amount, such as per ounce: price ÷ amount' },
      { term: 'shrinkflation', means: 'keeping a product’s price while quietly giving less of it' },
      { term: 'priming', means: 'when something seen first shapes what a person thinks of next' },
    ],
    homework: {
      deed: 'Run a five-second glance test and check three unit prices',
      how: '1. Pick a pack, an app screen or a web page. Show it to three people for five seconds each, then hide it.\n2. Ask: “What do you remember seeing?” and “What is it, and who is it for?” Write their exact words.\n3. At a store or a grocery website, find three products in two sizes. Work out each unit price and note which size is cheaper per unit.\n4. Write two sentences: what the glance test showed, and one unit price that surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mkt301-7',
    title: 'Practice: defaults, framing and choice sets',
    minutes: 14,
    goals: [
      'Apply a dealbreaker and a weighted score to a real set of options',
      'Recognize how defaults and framing change a choice',
      'Catch the arithmetic slips people make when scoring options',
    ],
    steps: [
      {
        say: 'In lesson three you met decision rules, the decoy and anchoring. Today you work them on harder cases, then add two more forces: defaults and framing.',
        board: {
          title: 'MKT 301 · Lesson 7: Choices, practiced',
          lines: [
            'Dealbreakers first, then the weighted score',
            'Defaults: the choice made for you',
            'Framing: the same fact, said two ways',
            'How to check your own scoring',
          ],
        },
      },
      { say: 'Real buyers usually mix the two kinds of rule. First they cut with a dealbreaker. Then they weigh what is left.' },
      {
        say: 'Here is a worked case. Lena will not pay over $900 for a laptop. Then she weighs battery 0.5, screen 0.3 and weight 0.2, each scored out of 10.',
        board: {
          title: 'Lena’s laptops (scores out of 10)',
          lines: [
            'A: $850 · battery 7 · screen 8 · weight 6',
            'B: $950 · battery 9 · screen 9 · weight 9',
            'C: $799 · battery 8 · screen 6 · weight 7',
            'Rule: over $900 is out. Weights: 0.5 · 0.3 · 0.2',
          ],
        },
      },
      { say: 'Laptop B is out before any scoring, however good it is. That is what a dealbreaker does. Now you score the two that are left.' },
      { say: 'Work it on paper. Multiply each score by its weight, then add the three. Do A first, then C.' },
      {
        solve: {
          title: 'Which laptop wins, and by what score?',
          prompt: 'Use the board. B is out at $950. Score A and C with weights 0.5 (battery), 0.3 (screen), 0.2 (weight). What is the winning score?',
          answer: 7.2,
          tolerance: 0.05,
          hints: [
            'A: 0.5 × 7 + 0.3 × 8 + 0.2 × 6. C: 0.5 × 8 + 0.3 × 6 + 0.2 × 7.',
            'A is 3.5 + 2.4 + 1.2 = 7.1. C is 4.0 + 1.8 + 1.4.',
          ],
          solution: 'A: 3.5 + 2.4 + 1.2 = 7.1. C: 4.0 + 1.8 + 1.4 = 7.2. C wins with 7.2, narrowly. B would have scored 9.0, but the $900 dealbreaker removed it first.',
          after: 'A close race. Small changes in weights could flip it, which is why marketers try to change what buyers weigh.',
        },
      },
      {
        say: 'Before you trust any score, run these checks. They catch the slips I see most often in student work and in real reports.',
        board: {
          title: 'Check your scoring',
          lines: [
            'Do the weights add up to 1 (or 100%)?',
            'Was the dealbreaker applied before scoring?',
            'Is each score on the same scale, 1 to 10?',
            'Does the winner make sense when you say it aloud?',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate scores phones with weights 0.5, 0.4 and 0.3. What is wrong?',
          replies: [
            'Nothing, any weights will do',
            'The weights add to 1.2, so every score is inflated and they cannot be read as shares',
            'Weights must all be equal',
          ],
          right: 1,
          why: 'Weights should add up to 1 so each one is a share of what matters. At 1.2 the scores run high and the weights no longer mean what they say.',
        },
      },
      { say: 'Now defaults. When one option is chosen for you unless you act, most people keep it. Doing nothing is the easiest choice there is.' },
      { say: 'A famous study by Johnson and Goldstein in 2003 compared European countries. Where organ donation was the default, sign-up rates were far higher.' },
      {
        say: 'Framing is the same fact, said two ways. In a classic 1988 study, beef labeled “75% lean” was rated better than beef labeled “25% fat.”',
        board: {
          title: 'Defaults and framing',
          lines: [
            'Default: what happens if you do nothing',
            'Most people keep the default',
            'Framing: “75% lean” vs “25% fat”',
            'Gain frame vs loss frame: “save $20” vs “lose $20”',
          ],
        },
      },
      { say: 'A word on choice overload. A 2000 jam study found fewer choices sold more. Later reviews found the effect is often small or absent. Test it.' },
      { say: 'Defaults and frames are not wrong in themselves. Every form has a default and every fact is said some way. The question is whose interest they serve.' },
      {
        check: {
          ask: 'A retirement plan enrolls new workers at 3% unless they opt out, and opting out takes one click. What is this?',
          replies: [
            'A dark pattern, since it was chosen for them',
            'A helpful default that most would pick and that is easy to change',
            'Framing, since it is said as a gain',
          ],
          right: 1,
          why: 'U.S. plans with automatic enrollment raise saving a lot, most workers say they want to save, and leaving is one click. That is a default working for the person.',
        },
      },
      {
        lab: {
          title: 'Two sign-up pages at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi tested two versions of a tutoring site’s checkout, each with 200 visitors.',
          steps: [
            {
              do: 'Read version 1',
              see: 'Version 1: the box for “add weekly practice sheets, $5 a month” starts unchecked. 24 of 200 checked it: 12%.',
            },
            {
              do: 'Read version 2',
              see: 'Version 2: the same box starts checked. 130 of 200 kept it checked: 65%. Refund requests for the sheets rose sharply the next month.',
            },
            {
              do: 'Read the result',
              ask: 'What explains the jump from 12% to 65%?',
              replies: [
                'People suddenly wanted practice sheets',
                'The pre-checked box made buying the default',
                'Version 2 had a lower price',
              ],
              right: 1,
              why: 'Nothing changed but the default. Most people kept what was set for them, and the refunds show many did not mean to buy.',
            },
            {
              do: 'Judge it',
              ask: 'Should the site use version 2?',
              replies: [
                'Yes, more revenue is always better',
                'No, a pre-checked paid add-on is a trap that buyers resent',
              ],
              right: 1,
              why: 'A paid extra that is on unless you notice is a dark pattern, and U.S. regulators have acted against it. The refunds show the cost.',
            },
          ],
          record: 'In your own words: when is a default helpful, and when is it a trap?',
          after: 'Good. A default is fair when it is what most people would pick if they thought about it, and easy to change.',
        },
      },
      {
        note: {
          prompt: 'Find one default in your own life (a phone setting, a subscription, a tip screen). Who chose it, and does it serve you?',
          example: 'My music app defaults to auto-renew yearly. It serves the company more than me, so I set a reminder a week before.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: buyers cut, then weigh; defaults stick; and the frame of a fact changes how it feels. Check your weights add up to one.' },
    ],
    recap: [
      'Buyers often apply a dealbreaker first, then weigh what is left. Score only the options that survive.',
      'Weights must add to 1, every score must use the same scale, and the winner should make sense aloud.',
      'Defaults stick because doing nothing is easiest. A fair default is what most would choose and easy to change.',
      'Framing (“75% lean” vs “25% fat”) changes how the same fact feels.',
    ],
    words: [
      { term: 'default', means: 'the option that happens if a person does nothing' },
      { term: 'framing', means: 'presenting the same fact in a way that changes how it feels, such as gain or loss' },
      { term: 'choice overload', means: 'when too many options make choosing harder; in studies the effect is often small or absent' },
      { term: 'weighted score', means: 'each attribute’s score times its weight, added up' },
      { term: 'dealbreaker', means: 'a rule that removes an option however good it is otherwise' },
    ],
    homework: {
      deed: 'Score three real options with a dealbreaker and weights',
      how: '1. Pick something you or a friend might really buy (headphones, a phone plan, a gym).\n2. Write one dealbreaker and three attributes with weights that add to 1.\n3. Look up three real options online and score each attribute 1 to 10.\n4. Apply the dealbreaker, then work out each weighted score in a table on paper or in a spreadsheet.\n5. Write one line: which wins, and whether a small change in weights would flip it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mkt301-8',
    title: 'Practice: spotting dark patterns',
    minutes: 13,
    goals: [
      'Name the common dark patterns on real websites and apps',
      'Know the main U.S. rules on fake reviews, hidden fees and cancellation',
      'Rewrite a manipulative screen so it is honest and still clear',
    ],
    steps: [
      {
        say: 'Lesson four asked where persuasion crosses a line. Today you practice finding that line on real screens, where most of it happens now.',
        board: {
          title: 'MKT 301 · Lesson 8: Spotting dark patterns',
          lines: [
            'What a dark pattern is',
            'Six you will see this week',
            'What U.S. rules say',
            'Rewrite one so it is honest',
          ],
        },
      },
      { say: 'A dark pattern is a design that steers people into a choice they would not make if they saw clearly. The term was coined by Harry Brignull in 2010.' },
      {
        say: 'The U.S. Federal Trade Commission published a report on them in 2022. Here are six you will meet often.',
        board: {
          title: 'Six common dark patterns',
          lines: [
            'Fake urgency: a countdown that resets',
            'Fake scarcity: “only 2 left” that is never true',
            'Sneaking: fees added at the last step',
            'Obstruction: easy to join, hard to cancel',
            'Confirmshaming and pre-checked add-ons',
          ],
        },
      },
      { say: 'Confirmshaming is the “No thanks, I don’t like saving money” button. It makes saying no feel foolish. It works a little, and people remember it.' },
      { say: 'Why do firms use them? Because on a dashboard they raise this week’s sign-ups. The cost shows up later, in refunds, complaints and lost trust.' },
      {
        check: {
          ask: 'A hotel site shows $129 a night, then adds a $35 “resort fee” on the last screen. Which pattern is it?',
          replies: ['Confirmshaming', 'Sneaking, also called drip pricing', 'Fake scarcity', 'A fair default'],
          right: 1,
          why: 'A required fee held back until the end is drip pricing. Since May 2025 an FTC rule requires hotels and live-event ticket sellers to show the total price up front.',
        },
      },
      {
        say: 'Here is what the main U.S. rules say. They change, so check the FTC’s site and your state before you rely on them at work.',
        board: {
          title: 'U.S. rules worth knowing (check for updates)',
          lines: [
            'FTC Act: no unfair or deceptive practices',
            'Fake reviews rule (2024): no fake or bought reviews',
            'Fees rule (2025): total price up front, hotels and tickets',
            'ROSCA: clear terms and a simple way to cancel online',
            'Many states add their own cancellation rules',
          ],
        },
      },
      { say: 'The FTC’s wider “click to cancel” rule was struck down by a federal appeals court in 2025. The older federal law, ROSCA, and state laws still apply.' },
      {
        lab: {
          title: 'Walking a checkout at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen pinned up five screens from a meal-kit sign-up. Walk it as a shopper would.',
          steps: [
            {
              do: 'Read screen 1',
              see: '“Only 3 spots left at this price!” with a timer at 09:59. Imogen reloads the page: the timer is back at 09:59 and still 3 spots left.',
            },
            {
              do: 'Name screen 1',
              ask: 'Which pattern is screen 1?',
              replies: ['Fake urgency and fake scarcity', 'Drip pricing', 'An honest limited offer'],
              right: 0,
              why: 'A deadline that resets and a stock that never moves are not real limits. They exist only to rush the buyer.',
            },
            {
              do: 'Read screens 3 and 5',
              see: 'Screen 3: a “gift wrap, $4.99” box already checked. Screen 5: to cancel, “call us Monday to Friday, 9 to 5.” Joining took two clicks online.',
            },
            {
              do: 'Name screen 5',
              ask: 'Which pattern is screen 5?',
              replies: ['Confirmshaming', 'Obstruction: hard to cancel', 'Framing'],
              right: 1,
              why: 'Joining online but cancelling only by phone in office hours is obstruction. ROSCA and many state laws expect cancelling to be about as easy as joining.',
            },
          ],
          record: 'In your own words: which of the five screens would bother you most as a buyer, and why?',
          after: 'Three dark patterns in five screens. That is common. Next you fix one.',
        },
      },
      {
        check: {
          ask: 'A shop pays people a free product to post five-star reviews without trying the product. Under the FTC’s 2024 rule, this is…',
          replies: [
            'Fine, if the reviews are positive',
            'Banned: buying fake or unearned reviews is unlawful',
            'Fine, if fewer than ten reviews are bought',
          ],
          right: 1,
          why: 'The FTC rule bans fake reviews and buying reviews that must be positive. Free products for honest reviews are allowed only with clear disclosure.',
        },
      },
      { say: 'Fixing a dark pattern does not mean hiding the offer. It means saying it plainly, letting the buyer choose, and making “no” as easy as “yes.”' },
      { say: 'At work, you may be asked to build one. Say what it is, show the refund and complaint risk, and offer an honest version to test instead.' },
      {
        say: 'Here is the recipe for an honest version.',
        board: {
          title: 'Make it honest',
          lines: [
            'State the real price and any end date that is true',
            'Leave paid extras unchecked',
            'Give “no” a neutral label: “No thanks”',
            'Cancel the same way you joined',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a real limited offer and fake urgency?',
          look: ['true', 'deadline', 'real', 'rush', 'resets'],
          model: 'A real limited offer has a true end date or a true limited stock, and it ends when it says. Fake urgency invents a deadline or a shortage to rush the buyer, like a timer that resets on every visit.',
        },
      },
      { pause: PAUSE },
      { say: 'Now your turn at the writing desk. The starter is a real kind of pop-up. Make it honest without making it dull.' },
      {
        code: {
          title: 'Rewrite a pushy pop-up honestly',
          kind: 'write',
          starter: 'WAIT! Only 2 minutes left to claim 20% off! Button: Yes, save me money. Button: No thanks, I like paying full price.',
          prompt: 'Rewrite this email sign-up pop-up for a shoe shop. Keep the 20% offer, drop the fake timer, and give the “no” button a neutral label. Write 2 to 5 sentences.',
          tests: [
            { name: 'Keeps the 20% offer', uses: '20\\s?%|20 percent', flags: 'i' },
            { name: 'No fake countdown', lacks: 'minutes? left|hurry|wait!', flags: 'i' },
            { name: 'No shaming “no” button', lacks: 'full price|i like paying|i don.t like', flags: 'i' },
            { name: 'Offers a plain “no thanks”', uses: 'no thanks', flags: 'i' },
            { name: '2 to 5 sentences', sentences: [2, 5] },
          ],
          hints: [
            'Say what the buyer gets and what they give: 20% off for an email address.',
            'End with two plain buttons, such as “Yes, send my code” and “No thanks”. If the offer has a real end date, state it.',
          ],
          solution: 'Get 20% off your first order when you join our email list. We send about two emails a month, and you can unsubscribe any time. Button: Yes, send my code. Button: No thanks.',
          review: 'The professor looks for the same offer said plainly, what the buyer gives in return, no invented deadline, and a “no” that does not insult the reader.',
          after: 'That pop-up will get fewer clicks than the pushy one on day one. It will also get fewer unsubscribes and fewer angry posts. Over a year, honest usually wins.',
        },
      },
      { say: 'Today in one line: name the pattern, know the rule, and fix it so “no” is as easy and respectful as “yes.”' },
    ],
    recap: [
      'Dark patterns include fake urgency, fake scarcity, sneaking fees, obstruction, confirmshaming and pre-checked add-ons.',
      'In the U.S. the FTC bans deceptive practices and fake reviews; hotels and ticket sellers must show the total price up front.',
      'ROSCA and many state laws expect a simple way to cancel. Rules change, so check the FTC and your state.',
      'An honest screen states the real offer, leaves extras unchecked and makes “no” easy and neutral.',
    ],
    words: [
      { term: 'dark pattern', means: 'a design that steers people into choices they would not make if they saw clearly' },
      { term: 'drip pricing', means: 'showing a low price first and adding required fees later in checkout' },
      { term: 'confirmshaming', means: 'wording the “no” option to make the person feel foolish for choosing it' },
      { term: 'obstruction', means: 'making an action, such as cancelling, much harder than its opposite' },
      { term: 'FTC', means: 'the Federal Trade Commission, the U.S. agency that enforces rules against deceptive marketing' },
      { term: 'ROSCA', means: 'a U.S. law requiring clear terms, consent and a simple cancel method for online subscriptions' },
    ],
    homework: {
      deed: 'Audit one real sign-up or checkout for dark patterns',
      how: '1. Pick a real site or app you use. Walk its sign-up or checkout up to the final “pay” button, then stop. Do not buy anything.\n2. Screenshot or sketch each screen.\n3. Mark every dark pattern you see and name it.\n4. Find how to cancel and count the steps it takes, compared with joining.\n5. Write a half-page note: what you found, and one specific fix for the worst one.',
      link: 'https://www.ftc.gov/reports/bringing-dark-patterns-light',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mkt301-9',
    title: 'On the job: mapping a customer journey',
    minutes: 14,
    goals: [
      'Build a customer journey map from real records and reviews',
      'Find the stage where customers are lost and say why',
      'Report one finding and one recommendation to a manager by email',
    ],
    steps: [
      {
        say: 'Welcome to unit three. For four lessons you work as paid researchers do: a real kind of client, real tools, and a result someone acts on.',
        board: {
          title: 'MKT 301 · Lesson 9: The customer journey',
          lines: [
            'Unit 3: on the job',
            'The case: a climbing gym loses first-timers',
            'The tool: a customer journey map',
            'The result: an email the manager can act on',
          ],
        },
      },
      { say: 'Here is the request. Dana manages a climbing gym. She writes: “Most first-time visitors never come back. Can you find out why?”' },
      { say: 'Notice she did not ask for an ad. A good marketer first finds out where and why people leave. The ad, if any, comes later.' },
      {
        say: 'The standard tool is a customer journey map. It lays out every stage, what the customer does and feels, and where it goes wrong.',
        board: {
          title: 'A customer journey map',
          lines: [
            'Stages across the top: hear · decide · first visit · after',
            'Touchpoints: every place they meet the brand',
            'Doing, thinking, feeling at each stage',
            'Pain points: where it goes wrong',
            'Evidence: where each claim came from',
          ],
        },
      },
      { say: 'Most teams build it in a spreadsheet, a slide or on a wall of sticky notes. The tool matters less than the evidence behind each box.' },
      { say: 'Where does the evidence come from? Dana’s check-in software, her online reviews, the front-desk staff and a few short talks with real visitors.' },
      {
        solve: {
          title: 'How many first-timers come back?',
          prompt: 'Dana’s check-in records show 240 first-time visitors last quarter. 84 of them came back within 30 days. What percent returned?',
          answer: 35,
          unit: '%',
          accept: ['35%'],
          hints: [
            'Return rate = those who returned ÷ all first-timers.',
            '84 ÷ 240 = 0.35.',
          ],
          solution: '84 ÷ 240 = 0.35, so 35% came back within 30 days. 65% did not. Now you know the size of the problem, before you guess at its cause.',
          after: 'Always size the problem first. A number gives you a baseline to beat later.',
        },
      },
      {
        lab: {
          title: 'Reading the evidence at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has laid out Dana’s reviews, notes from her front desk and three short visitor interviews.',
          steps: [
            {
              do: 'Read the reviews',
              see: 'Twelve recent reviews. Nine praise the walls and the staff. Five mention the first visit: “40 minutes of forms and a safety video before I touched a wall.”',
            },
            {
              do: 'Read the front-desk notes',
              see: 'Staff note: “First-timers often arrive at 6 PM, our busiest hour. The intro class is full, so they climb alone and don’t know anyone.”',
            },
            {
              do: 'Read the interviews',
              see: 'A visitor: “It was fun but I felt like I was in everyone’s way. I didn’t know what to try next, so I didn’t go back.”',
            },
            {
              do: 'Find the pain point',
              ask: 'Which stage is losing Dana the most customers?',
              replies: [
                'Hearing about the gym: nobody knows it exists',
                'The first visit: slow start, crowded, alone, no next step',
                'The price: it is too expensive',
              ],
              right: 1,
              why: 'People find the gym and like the walls. They are lost during and right after the first visit: long forms, a crowded hour, no guide and no next step.',
            },
          ],
          record: 'In your own words: which piece of evidence convinced you most, and why?',
          after: 'Three sources pointing the same way. That is the moment you can trust a finding.',
        },
      },
      {
        say: 'Here is the journey as the evidence shows it. Look at where the feeling drops.',
        board: {
          title: 'Dana’s first-timer journey',
          lines: [
            'Hear: a friend or a map search. Curious, keen',
            'Decide: good reviews, fair price. Confident',
            'First visit: 40 min of forms, 6 PM crowd. Lost',
            'After: no follow-up, no next step. Drifts away',
          ],
        },
      },
      { say: 'The low point is clear: the first visit and the days after it. The walls are fine. The welcome is not.' },
      {
        check: {
          ask: 'Why use three kinds of evidence instead of only the reviews?',
          replies: [
            'Reviews are always fake',
            'Each source has gaps, and agreement across sources makes a finding trustworthy',
            'Managers like long reports',
          ],
          right: 1,
          why: 'Reviews come mostly from people with strong feelings. Staff see patterns but not reasons. Interviews give reasons but few people. Together they cover each other’s gaps.',
        },
      },
      { say: 'A word on ethics. Use reviews and interviews to find patterns, not to single people out. Do not name a reviewer or a visitor in your report.' },
      {
        say: 'Now the result. A manager is busy. The email leads with the finding, gives the evidence briefly, and asks for one decision.',
        board: {
          title: 'The findings email',
          lines: [
            'Subject: the finding in a few words',
            'Line 1: what you found, with the number',
            'Then: the evidence, two or three points',
            'Then: one recommendation and its cost',
            'Close: what you need from them, by when',
          ],
        },
      },
      { say: 'Make the recommendation small and testable. “Offer a free 20-minute guided first climb at quieter hours, and track the return rate for two months.”' },
      {
        check: {
          ask: 'Which first line is best for Dana’s email?',
          replies: [
            'I have been looking into the gym and have some thoughts.',
            'We lose 65% of first-timers, mostly during a crowded, unguided first visit.',
            'Climbing is a growing sport with many benefits.',
          ],
          right: 1,
          why: 'It gives the finding and the size of it at once. Dana knows in one line why to keep reading and what the email is about.',
        },
      },
      {
        note: {
          prompt: 'Think of a place you tried once and never went back to. At which stage of the journey did it lose you?',
          example: 'A pottery studio: booking was easy, but nobody greeted me and I never knew what class to take next. Lost at “after.”',
        },
      },
      { pause: PAUSE },
      { say: 'Now write it at your writing desk. Short and plain. Dana should be able to say yes or no from her phone.' },
      {
        code: {
          title: 'Write the findings email to Dana',
          kind: 'write',
          prompt: 'Write Dana a short email. Lead with the finding and the 65% figure, give two pieces of evidence, and make one small, testable recommendation.',
          starter: 'Hi Dana,\n\nI looked into things and have some thoughts about the gym.',
          tests: [
            { name: 'Gives the number', uses: '65\\s?%|35\\s?%', flags: 'i' },
            { name: 'Names the first visit', uses: 'first visit|first-time|first time', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest|propose)', flags: 'i' },
            { name: 'Says how to measure it', uses: 'track|measure|return rate|compare', flags: 'i' },
            { name: '60 to 180 words', words: [60, 180] },
          ],
          hints: [
            'Start with the finding: “We lose 65% of first-timers, mostly during the first visit.”',
            'Then two pieces of evidence (reviews, staff notes, interviews), one recommendation, and how you will measure it.',
          ],
          solution: 'Hi Dana,\n\nWe lose 65% of first-time visitors within 30 days, and the evidence points to the first visit itself. Five reviews mention 40 minutes of forms before climbing, and staff say most first-timers arrive at 6 PM, when the intro class is full and they climb alone.\n\nI recommend a free 20-minute guided first climb at quieter hours, with forms done online beforehand. We can track the 30-day return rate for two months and compare it with last quarter’s 35%.\n\nCan we decide by Friday?\n\nThanks,\nSam',
          review: 'The professor looks for the finding first, with its number; evidence that is specific; one recommendation small enough to test; and a clear ask.',
          after: 'That email gets a decision. Notice it never names a reviewer and never promises a result, only a test.',
        },
      },
      { say: 'Today in one line: size the problem, map the journey from real evidence, find the stage that loses people, and ask for one testable change.' },
    ],
    recap: [
      'A customer journey map lays out stages, touchpoints, actions, feelings and pain points, each backed by evidence.',
      'Size the problem first, such as a return rate, so you have a baseline to beat.',
      'Trust a finding when several kinds of evidence agree. Never single out a reviewer or visitor.',
      'A findings email leads with the finding and number, gives brief evidence and asks for one testable decision.',
    ],
    words: [
      { term: 'customer journey map', means: 'a chart of every stage a customer goes through, with what they do, feel and where it goes wrong' },
      { term: 'touchpoint', means: 'any place a customer meets the brand, such as a website, a sign or the front desk' },
      { term: 'pain point', means: 'a moment in the journey that frustrates or loses the customer' },
      { term: 'return rate', means: 'the share of first-time customers who come back within a set time' },
      { term: 'triangulation', means: 'checking a finding against several different kinds of evidence' },
    ],
    homework: {
      deed: 'Map your own last first visit somewhere and find its pain point',
      how: '1. Pick a place or service you tried for the first time recently (a café, a gym, an app, a clinic’s website).\n2. On one page, draw four columns: hear, decide, first visit, after. Under each, write what you did, thought and felt.\n3. Read five recent online reviews of it and add any pain points others mention.\n4. Circle the single biggest pain point.\n5. Write a three-sentence email to its manager (you need not send it): the finding, the evidence and one small fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mkt301-10',
    title: 'On the job: the switch interview',
    minutes: 14,
    goals: [
      'Run a customer interview about a real switch, using the four forces',
      'Get consent and handle recordings and incentives properly',
      'Write an interview guide a teammate could use',
    ],
    steps: [
      {
        say: 'Today’s client is a meal-kit company. Its product lead writes: “Too many customers cancel in the first month. Talk to some and tell us why.”',
        board: {
          title: 'MKT 301 · Lesson 10: The switch interview',
          lines: [
            'The case: why do meal-kit customers cancel?',
            'Jobs to be done and the four forces',
            'Consent, recording and incentives',
            'Write a guide a teammate could use',
          ],
        },
      },
      { say: 'Product teams often use a “jobs to be done” view. People do not buy a meal kit. They hire it for a job, like “get dinner on the table without stress.”' },
      { say: 'When they cancel, they fire it and usually hire something else: takeout, a grocery app, cooking on Sunday. Your interview finds out what, and why.' },
      {
        say: 'A switch interview looks for four forces. Two push toward a change, two hold the person back.',
        board: {
          title: 'The four forces of a switch',
          lines: [
            'Push: the problem with what they had',
            'Pull: what attracted them to the new thing',
            'Anxiety: worries about the new thing',
            'Habit: comfort with the old way',
            'A switch happens when push + pull beat anxiety + habit',
          ],
        },
      },
      { say: 'The method: rebuild the story of the switch like a timeline. When did you first think about it? What were you doing? What happened next?' },
      {
        say: 'Ask about facts and moments, not opinions. “What did you eat the night you cancelled?” teaches more than “What do you think of our service?”',
        board: {
          title: 'Weak question → strong question',
          lines: [
            '“Why did you cancel?” → “What happened that day?”',
            '“Do you like cooking?” → “What did you eat last night?”',
            '“Would you come back?” → “What do you use now?”',
            '“Was it too pricey?” → “What almost kept you?”',
          ],
        },
      },
      {
        check: {
          ask: 'A former customer says, “The boxes piled up because I worked late three nights a week.” Which force is that?',
          replies: ['Pull', 'Push away from the meal kit', 'Habit', 'Anxiety'],
          right: 1,
          why: 'It is a problem with the current solution that pushed her to cancel. The kit did not fit her real week, so the job was not getting done.',
        },
      },
      {
        say: 'Before any interview, the paperwork and the ethics. These are standard at any company that does it well.',
        board: {
          title: 'Before you start',
          lines: [
            'Say who you are and why you are asking',
            'Ask consent to take notes or to record',
            'Recording laws differ by state: check yours',
            'Disclose any thank-you gift, the same for all',
            'Keep notes private; use first names or codes',
          ],
        },
      },
      { say: 'In the U.S., some states require everyone on a call to agree to a recording. The rule at work: always ask everyone, and note that they said yes.' },
      {
        lab: {
          title: 'A switch interview at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi plays Jordan, who cancelled a meal kit after three weeks. You choose the questions.',
          steps: [
            {
              do: 'Open the interview',
              ask: 'How should you open?',
              replies: [
                'Thanks for coming. I’m researching meal kits. May I take notes? No answer is wrong.',
                'Why did you cancel our great product?',
                'On a scale of 1 to 10, how likely are you to come back?',
              ],
              right: 0,
              why: 'It explains the purpose, asks consent and lowers the pressure. The second is defensive, and a score gives you no story.',
            },
            {
              do: 'Ask about the first moment',
              see: 'Jordan: “I signed up after a friend posted her dinners. I wanted to stop ordering takeout every night. It felt grown-up.”',
            },
            {
              do: 'Ask about the cancel night',
              see: 'Jordan: “I had three kits in the fridge. The fish was about to go off. I felt guilty, ordered pizza anyway, and cancelled on my phone right there.”',
            },
            {
              do: 'Sort the forces',
              ask: 'What is the strongest push away from the kit in Jordan’s story?',
              replies: [
                'Guilt over wasted food when the week went off plan',
                'The price of pizza',
                'The friend’s posts',
              ],
              right: 0,
              why: 'The friend’s posts were a pull toward the kit. The push away was kits going bad on busy nights, which turned a grown-up feeling into guilt.',
            },
          ],
          record: 'In your own words: what job did Jordan hire the meal kit for, and why did it fail at that job?',
          after: 'Ten interviews like that, and the team stops guessing. Maybe the fix is skipping weeks easily, not a lower price.',
        },
      },
      { say: 'How many interviews? For a focused question, the main patterns often repeat after about eight to twelve. Stop when you hear nothing new.' },
      { say: 'A thank-you gift, such as a $25 gift card, is common and fine. Give the same to everyone, and say so up front, so no one feels paid to praise you.' },
      {
        check: {
          ask: 'A teammate wants to record calls without telling customers, “so they act natural.” What do you say?',
          replies: [
            'Fine, as long as the notes stay private',
            'No: always ask everyone’s consent. In some states it is also illegal not to',
            'Fine, if the call is under ten minutes',
          ],
          right: 1,
          why: 'Secret recording breaks trust, and in U.S. states that require all-party consent it breaks the law. Ask, and most people say yes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why ask “what happened the night you cancelled?” instead of “why did you cancel?”',
          look: ['story', 'moment', 'real', 'remember', 'reason'],
          model: 'Asked why, people give a tidy reason, often price. Asked about the moment, they tell the real story, with the details that show what actually pushed them. The real cause is in the story.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the guide at your writing desk. A good guide lets a teammate who missed this lesson run the same interview tomorrow.' },
      {
        code: {
          title: 'Write a switch interview guide',
          kind: 'write',
          prompt: 'Write a short guide for interviewing someone who cancelled a subscription. Include a consent line and at least four questions, each on its own line ending in a question mark.',
          starter: 'Questions:\nDo you like our product?',
          tests: [
            { name: 'Asks consent', uses: 'consent|may i (take notes|record)|is it ok(ay)? (if|to)', flags: 'i' },
            { name: 'At least five questions in all', count: '\\?', min: 5 },
            { name: 'Asks about a moment or the first time', uses: 'when did|last time|first time|that (day|night|week)', flags: 'i' },
            { name: 'Asks what they use now', uses: 'instead|now use|replace|use now', flags: 'i' },
            { name: 'No leading “do you like”', lacks: 'do you like', flags: 'i' },
          ],
          hints: [
            'Open with who you are, the purpose, and “May I take notes?”',
            'Walk the timeline: when did you first think about it, what happened the day you cancelled, what do you use instead, what almost kept you?',
          ],
          solution: 'Opening: Hi, I am researching why people start and stop meal kits. There are no wrong answers. May I take notes?\n\nQuestions:\nWhen did you first think about trying a meal kit, and what was going on?\nWhat did you hope it would do for you?\nWhat happened the day you cancelled?\nWhat do you use instead now?\nWhat almost kept you from cancelling?\n\nClose: Thank you. Is there anything I should have asked?',
          review: 'The professor looks for consent first, questions about real moments in time order, the replacement, a question on what nearly held them, and nothing leading.',
          after: 'That guide would work at a real company tomorrow. The closing question often brings out the best answer of all.',
        },
      },
      { say: 'Today in one line: people hire products for jobs, a switch is push and pull against anxiety and habit, and you get the story with consent.' },
    ],
    recap: [
      'People hire a product to do a job. A cancel means it was fired, usually for something else.',
      'The four forces: push and pull drive a switch; anxiety and habit hold it back.',
      'Ask about real moments in time order, not opinions. Patterns often repeat after eight to twelve interviews.',
      'Get consent to take notes or record (state laws differ), give every person the same disclosed thank-you, and keep notes private.',
    ],
    words: [
      { term: 'jobs to be done', means: 'the view that people hire a product to make a specific progress in their life' },
      { term: 'switch interview', means: 'an interview that rebuilds, step by step, the story of why someone changed products' },
      { term: 'push', means: 'a problem with the current way that drives someone to change' },
      { term: 'pull', means: 'what attracts someone toward a new product' },
      { term: 'informed consent', means: 'agreement given after a person knows what is being asked and how it will be used' },
      { term: 'interview guide', means: 'the written plan of questions, in order, for an interview' },
    ],
    homework: {
      deed: 'Run one switch interview and sort the story into four forces',
      how: '1. Find one person who recently switched something: a phone plan, a streaming service, a coffee shop, an app.\n2. Ask consent to take notes. Use your guide from class.\n3. Rebuild the timeline: first thought, what happened, the switch day, what they use now.\n4. After, sort their words into push, pull, anxiety and habit on one page.\n5. Write one sentence: the job they hired the new thing to do.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mkt301-11',
    title: 'On the job: reading a customer survey',
    minutes: 14,
    goals: [
      'Work out a Net Promoter Score and read it with care',
      'Sort open comments into themes and count them',
      'Spot non-response bias and say what it means for the results',
    ],
    steps: [
      {
        say: 'Today’s client is a small coffee roaster that sells online. The owner sent a survey to her customers and wants to know what it says.',
        board: {
          title: 'MKT 301 · Lesson 11: Reading a survey',
          lines: [
            'The case: a coffee roaster’s customer survey',
            'Net Promoter Score: how it is worked out',
            'Open comments: sort, count, quote',
            'Who did not answer, and why that matters',
          ],
        },
      },
      { say: 'Most small firms run surveys in a free form tool such as Google Forms, export the answers to a spreadsheet and read them there. So will you.' },
      {
        say: 'Her first question is the most common one in business: how likely are you to recommend us to a friend, from 0 to 10? That gives a Net Promoter Score.',
        board: {
          title: 'Net Promoter Score (NPS)',
          lines: [
            '“How likely are you to recommend us?” 0 to 10',
            'Promoters: 9 or 10',
            'Passives: 7 or 8 (not counted in the score)',
            'Detractors: 0 to 6',
            'NPS = % promoters − % detractors (−100 to +100)',
          ],
        },
      },
      { say: 'NPS was introduced by Fred Reichheld in 2003. It is simple, which is why it is everywhere. It is also blunt, so read it with the comments.' },
      {
        solve: {
          title: 'The roaster’s NPS',
          prompt: '200 customers answered. 90 gave a 9 or 10, 70 gave a 7 or 8, and 40 gave 0 to 6. What is the Net Promoter Score?',
          answer: 25,
          accept: ['+25'],
          hints: [
            'Promoters are 90 of 200, detractors 40 of 200. Turn each into a percent.',
            '45% promoters minus 20% detractors.',
          ],
          solution: 'Promoters: 90 ÷ 200 = 45%. Detractors: 40 ÷ 200 = 20%. NPS = 45 − 20 = 25. Passives are left out of the score, though they still count in the 200.',
          after: 'A 25 is decent. But the number alone says nothing about why, so we go to the comments.',
        },
      },
      {
        check: {
          ask: 'A teammate says, “Ninety promoters and forty detractors, so the NPS is 50.” What went wrong?',
          replies: [
            'Nothing, 90 − 40 is 50',
            'NPS subtracts percentages, not counts: 45% − 20% = 25',
            'Passives should have been added',
          ],
          right: 1,
          why: 'NPS is a difference of percentages of everyone who answered. Subtracting raw counts gives a number that changes with the survey size.',
        },
      },
      { say: 'Now the open comments. The method is called coding: read them all, give each a short theme label, then count how many fall under each theme.' },
      {
        say: 'Coding takes discipline. These steps keep it honest, whether you use cards on a table or a column in a spreadsheet.',
        board: {
          title: 'Coding open comments',
          lines: [
            'Read every comment once before labeling any',
            'Make short theme labels: shipping, price, taste',
            'One comment can carry two labels',
            'Count each theme; keep two real quotes',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting comments at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has printed the 40 detractor comments on cards. We sort them into themes.',
          steps: [
            {
              do: 'Read a handful of cards',
              see: '“Bag arrived a week late.” “Love the beans, hate the shipping.” “Coffee was stale by the time it came.” “Too pricey for what it is.” “Box was crushed.”',
            },
            {
              do: 'Sort all forty',
              see: 'Shipping and delivery: 22 cards. Price: 9. Taste: 5. Website trouble: 4. Kofi tapes a label above each pile.',
            },
            {
              do: 'Read the piles',
              ask: 'What should the owner hear first?',
              replies: [
                'Customers dislike the taste',
                'Over half of detractors complain about shipping, not the coffee',
                'Price is the main problem',
              ],
              right: 1,
              why: '22 of 40 is 55% of detractors, and several praise the beans in the same comment. The product is fine; the delivery is losing her fans.',
            },
          ],
          record: 'In your own words: why count the piles instead of quoting the angriest comment?',
          after: 'Counting keeps one loud voice from steering the whole decision. Then you quote one or two cards to make the count feel real.',
        },
      },
      {
        say: 'One more thing to check before you report: who did not answer? That can change everything.',
        board: {
          title: 'Non-response bias',
          lines: [
            'She emailed 2,000 customers; 200 answered (10%)',
            'Who answers? Often the happiest and the angriest',
            'Quiet, drifting customers may not answer at all',
            'Report the response rate next to every result',
          ],
        },
      },
      { say: 'So the honest report says: “Of the 10% who answered.” It does not claim to speak for every customer. That one phrase protects your credibility.' },
      {
        check: {
          ask: 'Only 10% answered. Which statement belongs in the report?',
          replies: [
            'All our customers rate us 25 on NPS',
            'Among the 10% who answered, NPS was 25; quiet customers may differ',
            'The survey failed and should be ignored',
          ],
          right: 1,
          why: 'It reports the result and its limit. A 10% response is normal for an email survey, so the data is useful, just not the whole picture.',
        },
      },
      {
        note: {
          prompt: 'Write the three lines you would put at the top of the report to the roaster’s owner.',
          example: 'NPS 25 among the 10% who answered. Over half of detractors cite shipping, not taste. Recommend testing a faster carrier for one month.',
        },
      },
      { say: 'At work, the report is often one page or a few slides: the score, top themes with counts, two quotes, the response rate and one recommendation.' },
      { say: 'Then compare over time. Run the same survey every few months with the same questions, so a change in the score means something.' },
      { say: 'Keep the data private. Share themes and counts, and quotes without names or emails. Customers trusted her with their words.' },
      { pause: PAUSE },
      { say: 'Today in one line: NPS is percent promoters minus percent detractors, comments tell you why, and always report who answered.' },
    ],
    recap: [
      'NPS = % promoters (9–10) − % detractors (0–6). Passives count in the total but not in the score.',
      'Code open comments into themes and count them, then quote one or two to make the count real.',
      'Report the response rate. Those who answer may not be like those who stay quiet.',
      'Share themes, counts and nameless quotes. Keep customers’ details private.',
    ],
    words: [
      { term: 'Net Promoter Score', means: 'percent of promoters (9–10) minus percent of detractors (0–6) on a 0–10 recommend question' },
      { term: 'promoter', means: 'a customer who answers 9 or 10 on the recommend question' },
      { term: 'detractor', means: 'a customer who answers 0 to 6 on the recommend question' },
      { term: 'coding', means: 'labeling open comments with short themes so they can be counted' },
      { term: 'response rate', means: 'the share of people asked who answered the survey' },
      { term: 'non-response bias', means: 'when the people who do not answer differ from those who do, skewing the results' },
    ],
    homework: {
      deed: 'Run a two-question NPS survey and code the comments',
      how: '1. Make a free Google Form with two questions: “How likely are you to recommend [a place you all know]?” (0–10) and “Why?”\n2. Send it to at least eight friends or classmates who know the place, with their consent.\n3. Put the answers in a spreadsheet. Work out the NPS.\n4. Code the “why” answers into themes and count them.\n5. Write three lines: the score with the response rate, the top theme with its count, and one recommendation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mkt301-12',
    title: 'On the job: nudges, tests and privacy',
    minutes: 14,
    goals: [
      'Design an ethical nudge and test it against the current version',
      'Work out a lift and read a test result with care',
      'Name the U.S. privacy and email rules a marketer must follow',
    ],
    steps: [
      {
        say: 'Today’s client is a city library. The manager writes: “People forget to return books and pay late fees. Can we get more to sign up for reminders?”',
        board: {
          title: 'MKT 301 · Lesson 12: Nudges, tests, privacy',
          lines: [
            'The case: library reminder sign-ups',
            'An honest nudge, built from this class',
            'A simple A/B test and its lift',
            'The privacy and email rules you must follow',
          ],
        },
      },
      { say: 'A nudge, in Thaler and Sunstein’s book of that name, is a change in how a choice is presented that helps people without forcing or tricking them.' },
      {
        say: 'Here is the test for a fair nudge. If it fails any line, it is a dark pattern, and you have seen those.',
        board: {
          title: 'An honest nudge',
          lines: [
            'It helps the person, by their own goals',
            'It is easy to see and easy to undo',
            'It would still work if you explained it',
            'Nobody pays for something they did not choose',
          ],
        },
      },
      { say: 'Use what you know. Social proof: “Thousands of borrowers here get reminders.” A default: the reminder box at sign-up starts checked.' },
      { say: 'Social proof must be true. Only 4% choose reminders now, so “most borrowers do” would be false. Count first, then say what is honest.' },
      { say: 'Is a checked box fair here? Yes: it is free, it serves the borrower’s own goal of avoiding fees, and unchecking it takes one tap.' },
      {
        lab: {
          title: 'Choosing a nudge at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has three draft sign-up screens for the library’s reminders. Pick the one to test.',
          steps: [
            {
              do: 'Read draft A',
              see: 'Draft A: “Get a text two days before your books are due. Thousands of borrowers here already do.” A checked box, and a plain line: “You can turn this off any time.”',
            },
            {
              do: 'Read drafts B and C',
              see: 'Draft B: “Only irresponsible readers skip reminders.” Draft C: reminders on, plus a pre-checked box for “partner offers by text.”',
            },
            {
              do: 'Choose the draft',
              ask: 'Which draft should you test against the current screen?',
              replies: [
                'A: helpful, true, easy to undo',
                'B: shame works',
                'C: more sign-ups for everything',
              ],
              right: 0,
              why: 'A passes every line of the honest nudge test. B is confirmshaming. C sneaks in marketing texts nobody asked for, which also raises legal risk.',
            },
          ],
          record: 'In your own words: which line of the honest nudge test does draft C fail?',
          after: 'Good. Now we test A against the current screen, because a nudge that sounds good may still do nothing.',
        },
      },
      {
        say: 'The library runs an A/B test for four weeks: half of new sign-ups see the old screen, half see draft A, chosen at random.',
        board: {
          title: 'The test result',
          lines: [
            'Old screen: 2,000 sign-ups, 80 chose reminders (4.0%)',
            'Draft A: 2,000 sign-ups, 300 kept reminders (15.0%)',
            'Lift = (new rate − old rate) ÷ old rate',
          ],
        },
      },
      {
        solve: {
          title: 'The lift from the nudge',
          prompt: 'The old screen got 4.0% of sign-ups to choose reminders. Draft A got 15.0%. What is the relative lift, in percent?',
          answer: 275,
          unit: '%',
          accept: ['275%'],
          hints: [
            'Lift = (15.0 − 4.0) ÷ 4.0.',
            '11 ÷ 4 = 2.75, which is 275%.',
          ],
          solution: '(15.0 − 4.0) ÷ 4.0 = 11 ÷ 4 = 2.75, a lift of 275%. In plain words, almost four times as many people now get reminders. That is 11 percentage points more.',
          after: 'Say both: “up 11 points, from 4% to 15%.” A big lift on a tiny base can mislead, so give the plain rates too.',
        },
      },
      {
        check: {
          ask: 'Which is the clearest way to report the result to the manager?',
          replies: [
            'Sign-ups rose 275%!',
            'Reminders went from 4% to 15% of new borrowers in four weeks: about 220 more people',
            'The nudge worked',
          ],
          right: 1,
          why: 'It gives both rates, the time and the real number of people. A bare 275% sounds bigger and says less.',
        },
      },
      {
        say: 'Now the rules. Any marketer who handles people’s data or sends messages must know these. They differ by place, so check yours.',
        board: {
          title: 'U.S. rules a marketer must know',
          lines: [
            'No single federal privacy law; many states have one',
            'California’s CCPA: know, delete, opt out of sale',
            'COPPA: parent consent for data from kids under 13',
            'CAN-SPAM: honest email, a working unsubscribe',
            'Marketing texts need prior written consent (TCPA)',
          ],
        },
      },
      { say: 'Under CAN-SPAM, an unsubscribe request must be honored within ten business days. Marketing texts are stricter: get clear consent before the first one.' },
      { say: 'Library records are especially private. Most U.S. states have laws protecting what you borrow, so the library will be careful, and so should you.' },
      { say: 'The plain rule underneath them all: collect only what you need, say how you will use it, keep it safe, and delete it when you are done.' },
      {
        check: {
          ask: 'The library wants to share reminder sign-ups’ phone numbers with a bookstore for promotions. What do you advise?',
          replies: [
            'Go ahead, the numbers are already collected',
            'No: they were given for reminders. Other marketing needs separate, clear consent',
            'Only share half of them',
          ],
          right: 1,
          why: 'Data given for one purpose should not be used for another without consent. Marketing texts also need prior written consent under federal law, and many states add rules.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a nudge honest rather than a dark pattern?',
          look: ['help', 'goal', 'undo', 'explain', 'choose'],
          model: 'An honest nudge helps people reach their own goals, is easy to see and undo, and would still work if you told them about it. A dark pattern serves the firm against the person and only works if they do not notice.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: nudge for the person’s own goal, test it against what you have, report plain rates, and treat people’s data as theirs.' },
    ],
    recap: [
      'An honest nudge helps people by their own goals, is easy to undo, and works even when explained.',
      'Relative lift = (new rate − old rate) ÷ old rate. Report the plain rates and real numbers too.',
      'U.S. privacy law is a patchwork: state laws such as California’s CCPA, plus COPPA for children under 13.',
      'CAN-SPAM requires honest email and a working unsubscribe; marketing texts need prior written consent.',
    ],
    words: [
      { term: 'nudge', means: 'a change in how a choice is shown that helps people without forcing or tricking them' },
      { term: 'A/B test', means: 'showing two versions at random to similar people and comparing the results' },
      { term: 'relative lift', means: 'how much a rate grew compared to where it started: (new − old) ÷ old' },
      { term: 'percentage point', means: 'the plain difference between two percentages, such as 4% to 15% is 11 points' },
      { term: 'CAN-SPAM', means: 'the U.S. law on commercial email: honest headers and subject lines, an address, a working unsubscribe' },
      { term: 'CCPA', means: 'California’s consumer privacy law: the right to know, delete and opt out of the sale of personal data' },
    ],
    homework: {
      deed: 'Write an honest nudge and a one-page test plan for something real',
      how: '1. Pick a real small goal you can help with: more club members filling in a form, more housemates signing up for a chore chart, more of your followers reading a post.\n2. Write the current message and an honest nudge version. Check it against the four lines of the honest nudge test.\n3. Write a one-page test plan: what you will show each group, how you will split them, what you will count and for how long.\n4. Add one line on what data you will collect and how you will keep it private.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mkt301-13',
    title: 'Project: plan a consumer insight study',
    minutes: 14,
    goals: [
      'Choose a real buying decision and a real person or group the study will help',
      'Write a research question a handful of interviews can answer',
      'Plan who to talk to, how to get consent and how to keep notes',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one real project from plan to finished result. It is yours to keep and to show.',
        board: {
          title: 'MKT 301 · Lesson 13: Plan the study',
          lines: [
            'The project: a consumer insight study',
            'Five interviews about one real buying decision',
            'One insight and one recommendation',
            'This lesson: the question and the plan',
          ],
        },
      },
      { say: 'The project is a small study of why people choose what they choose. You will talk to five people, map their decisions and find one insight.' },
      { say: 'It needs no money: a phone or a notebook, five conversations of about twenty minutes, and your care. It uses everything from this class.' },
      {
        say: 'Pick a decision and someone the answer would help. Some choices that work well:',
        board: {
          title: 'Pick your decision and your “client”',
          lines: [
            'A local café: why do people pick it, or a rival?',
            'A club or team: why do people join, or quit?',
            'Your own side project: why would someone buy it?',
            'A category: how students choose a phone plan',
          ],
        },
      },
      { say: 'If your client is a real business or club, ask the owner first and agree what you will share with them. If it is a category, you are the client.' },
      {
        say: 'Next, the research question. It must be one a few interviews can answer, about behavior, not a vote on an idea.',
        board: {
          title: 'A good research question',
          lines: [
            'About a real past decision, not a future guess',
            'Narrow: one decision, one kind of person',
            'Open: “how” and “why,” not “yes or no”',
            'E.g. How do students pick where to study off campus?',
          ],
        },
      },
      {
        check: {
          ask: 'Which research question suits a five-interview study best?',
          replies: [
            'Would students buy a new energy drink?',
            'How do first-year students decide where to buy coffee near campus, and why do they switch?',
            'What do all Americans think about coffee?',
          ],
          right: 1,
          why: 'It is about real past behavior, narrow enough for five people, and open. The first asks for a guess about the future. The third is far too broad.',
        },
      },
      {
        lab: {
          title: 'Sharpening a question at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has three draft questions from last year’s students. Help him sharpen one.',
          steps: [
            {
              do: 'Read the draft',
              see: 'Draft: “What do people think about gyms?” Kofi: “Which people? Which gyms? Think about it how? I could talk for a year and not answer it.”',
            },
            {
              do: 'Pick a sharper version',
              ask: 'Which rewrite is best?',
              replies: [
                'Do people like gyms?',
                'How did adults who joined a gym this year choose it, and what nearly stopped them?',
                'What is the best gym?',
              ],
              right: 1,
              why: 'It names the people, the decision and the time, and it opens two angles you know: the stages of the decision and the forces that hold people back.',
            },
            {
              do: 'Plan who to ask',
              ask: 'Who should be in this study?',
              replies: [
                'Five adults who joined a gym in the past year',
                'Five friends, whether or not they go to a gym',
                'Only the gym’s owner',
              ],
              right: 0,
              why: 'Talk to people who made the decision you are studying, recently enough to remember it. Friends are fine to start with if they fit.',
            },
          ],
          record: 'Write your own draft question, then rewrite it once to make it narrower.',
          after: 'Good. A sharp question does half the work. Everything else follows from it.',
        },
      },
      { say: 'Now the people. Five adults who made the decision recently. Friends and classmates are fine. Do not interview children for this project.' },
      {
        say: 'Then the plan for each conversation. Use the tools you already have.',
        board: {
          title: 'Your interview plan',
          lines: [
            'Consent: say why, ask to take notes',
            'Timeline: first thought, search, choice, after',
            'Ladder one thing they mention (lesson 5)',
            'Four forces of any switch (lesson 10)',
            'Close: “Anything I should have asked?”',
          ],
        },
      },
      { say: 'Plan your notes too. One page per person, with a code such as P1 instead of a name, and their exact words in quotes.' },
      { say: 'Set the dates now. Five interviews in a week is very doable. Put each one in your calendar like a class.' },
      {
        check: {
          ask: 'How should you label your notes so they stay private?',
          replies: [
            'By full name, so you remember who said what',
            'With a code such as P1, keeping any list of names separate and private',
            'By their phone number',
          ],
          right: 1,
          why: 'A code keeps the notes safe to share with your client. If you need to know who is who, keep that list separately and delete it when you finish.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why study a decision people already made instead of asking if they would buy something new?',
          look: ['past', 'guess', 'real', 'remember', 'behavior'],
          model: 'People are poor at predicting what they will do, and they say yes to be polite. A decision they already made is real behavior, with real reasons and details they can remember.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the plan at your writing desk. It is the first page of your finished project.' },
      {
        code: {
          title: 'Write your one-page study plan',
          kind: 'write',
          prompt: 'Write your study plan: the client, the research question (ending in a question mark), who you will interview and how many, and how you will get consent.',
          starter: 'I will find out what people think.',
          tests: [
            { name: 'Names a client', uses: '\\bclient\\b', flags: 'i' },
            { name: 'States the research question', uses: 'research question', flags: 'i' },
            { name: 'The question ends in a question mark', uses: '\\?' },
            { name: 'Says who and how many', uses: '\\b(five|5|four|4|six|6)\\b', flags: 'i' },
            { name: 'Mentions consent', uses: 'consent|permission', flags: 'i' },
            { name: '50 to 160 words', words: [50, 160] },
          ],
          hints: [
            'One line each: Client. Research question. Who and how many. Consent. Dates.',
            'For example: “Client: Bean There café. Research question: How do students near campus choose where to buy coffee, and why do they switch?”',
          ],
          solution: 'Client: Bean There, a café near campus; the owner agreed I can share findings with her.\nResearch question: How do students near campus choose where to buy coffee, and why do they switch?\nWho: five students who bought coffee near campus in the past month, all adults.\nConsent: I will explain the study, ask permission to take notes, and label notes P1 to P5.\nDates: all five interviews by next Sunday.',
          review: 'The professor looks for a narrow, open question about past behavior; people who really made the decision; a clear consent step; and dates.',
          after: 'That is a plan a real research team would accept. Now go and book the five conversations.',
        },
      },
      { say: 'Today in one line: one real decision, one sharp question, five people who made it, and consent before the first word of notes.' },
    ],
    recap: [
      'The project is a consumer insight study: five interviews on one real buying decision, ending in one insight and one recommendation.',
      'A good research question is about past behavior, narrow and open.',
      'Interview adults who made the decision recently. Ask the owner first if your client is a real business.',
      'Plan consent, a timeline guide using laddering and the four forces, and coded notes such as P1.',
    ],
    words: [
      { term: 'consumer insight', means: 'a fresh, true understanding of why people behave as they do, that a business can act on' },
      { term: 'research question', means: 'the one question a study sets out to answer' },
      { term: 'participant', means: 'a person who takes part in a study' },
      { term: 'study plan', means: 'a page stating the client, question, participants, method, consent and dates' },
      { term: 'participant code', means: 'a label such as P1 used instead of a name to keep notes private' },
    ],
    homework: {
      deed: 'Write your study plan and book five interviews',
      how: '1. Choose your decision and client. If the client is a real business or club, ask the owner and agree what you will share.\n2. Write the one-page plan: client, research question, who and how many, consent, dates.\n3. Write your interview guide: a consent line and five to seven timeline questions.\n4. Ask five adults who made the decision recently, and put each interview in your calendar.\n5. Make a notes page for each, labeled P1 to P5.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mkt301-14',
    title: 'Project: run the interviews',
    minutes: 13,
    goals: [
      'Run a calm, neutral interview that rebuilds a real decision',
      'Take notes that keep the person’s own words',
      'Write up each interview the same day in the same format',
    ],
    steps: [
      {
        say: 'Today you run the study. We will practice the parts that go wrong, then you go and do five real interviews this week.',
        board: {
          title: 'MKT 301 · Lesson 14: Run the interviews',
          lines: [
            'Open well, then follow the timeline',
            'Stay neutral: listen more than you talk',
            'Notes in their words',
            'Write it up the same day',
          ],
        },
      },
      { say: 'Start the same way each time: thank them, say what the study is for, ask to take notes, and tell them no answer is wrong.' },
      { say: 'Then follow the decision in time order. Lesson three’s five stages are your map: the need, the search, comparing, the choice, and after.' },
      {
        say: 'Keep these habits through the whole talk. They come from researchers who do this for a living.',
        board: {
          title: 'During the interview',
          lines: [
            'Ask, then wait: silence brings more',
            'Follow up on the surprising, not the expected',
            '“Tell me more about that” beats any clever question',
            'Never correct them or sell your idea',
          ],
        },
      },
      { say: 'The hardest part is the silence after a question. Count to five in your head. Most people fill it with the most useful thing they say.' },
      {
        check: {
          ask: 'Halfway through, the person says your client’s café is “kind of overpriced.” What is the best response?',
          replies: [
            'Explain why the prices are fair',
            '“Tell me more. When did you notice that?”',
            'Move quickly to the next question',
          ],
          right: 1,
          why: 'You are there to learn, not defend. Asking for the moment turns an opinion into a story, and the story shows what “overpriced” really means to them.',
        },
      },
      {
        say: 'Now notes. Write their exact words for anything important, in quotes. Your own thoughts go in brackets, so you never mix them up.',
        board: {
          title: 'Notes that stay true',
          lines: [
            'Quotes: “I go where my friends already are”',
            'Facts: went Tues, paid $5.50, switched in March',
            '[Brackets]: your own thought or guess',
            'One page per person, coded P1, P2 …',
          ],
        },
      },
      {
        lab: {
          title: 'Practice notes at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi plays a student talking about choosing a café. You take the notes, then compare with his.',
          steps: [
            {
              do: 'Listen to the answer',
              see: '“I used to go to Bean There. Then my study group started meeting at the library café, and honestly it’s just easier. The coffee’s worse though.”',
            },
            {
              do: 'Pick the better note',
              ask: 'Which note keeps the truth?',
              replies: [
                'P2 prefers the library café because it is better.',
                'P2: “group moved to library café … just easier … coffee’s worse” [group, not taste?]',
              ],
              right: 1,
              why: 'The first note gets it wrong: she says the coffee is worse. The second keeps her words, and your guess sits in brackets for later.',
            },
            {
              do: 'Name what you heard',
              ask: 'What from this class explains her switch?',
              replies: [
                'A reference group changed her routine, and convenience beat taste',
                'Weber’s law',
                'Fake scarcity',
              ],
              right: 0,
              why: 'Her group moved, so her cue and setting moved, and she followed. Habits, groups and convenience: lessons one and four, in a single sentence.',
            },
          ],
          record: 'In your own words: why do we keep our guesses in brackets?',
          after: 'Good notes are boring and exact. The interesting part comes later, when you read all five together.',
        },
      },
      {
        say: 'If the person wants to stop or skip a question, thank them and move on. Their comfort matters more than your data.',
        board: {
          title: 'Their rights, your duties',
          lines: [
            'They may skip any question or stop at any time',
            'You give no advice on what to buy',
            'Notes stay private, coded P1 to P5',
            'You keep any promise you made about sharing',
          ],
        },
      },
      {
        check: {
          ask: 'Twenty minutes in, the person says, “Can we stop? I have to go.” What do you do?',
          replies: [
            'Ask for five more minutes to finish the guide',
            'Thank them and stop; write up what you have',
            'Delete the interview because it is incomplete',
          ],
          right: 1,
          why: 'They may stop at any time. A partial interview is still useful data, and leaving them glad they helped matters more than one more answer.',
        },
      },
      { say: 'If they ask for advice on what to buy, smile and say you are only listening today. You are a researcher, not a salesperson.' },
      { say: 'Bring a backup: a second question in case the first falls flat, and a short way to end early if time runs out.' },
      { say: 'Within a few hours, write the interview up. Memory fades fast. Use the same short format for all five, so you can compare them later.' },
      {
        note: {
          prompt: 'Write the opening lines you will say at the start of every interview, word for word.',
          example: 'Thanks for your time. I’m studying how students choose where to buy coffee. May I take notes? There are no wrong answers.',
        },
      },
      { pause: PAUSE },
      { say: 'Now practice the write-up at your writing desk, using the notes from Kofi’s student, P2.' },
      {
        code: {
          title: 'Write up one interview',
          kind: 'write',
          prompt: 'Write up P2’s interview in the standard format: a line for the decision, a line for what pushed the switch, one exact quote, and your guess in brackets.',
          starter: 'P2 likes the library café better.',
          tests: [
            { name: 'Uses the participant code', uses: '\\bP2\\b' },
            { name: 'Names the decision', uses: 'decision', flags: 'i' },
            { name: 'Says what pushed the switch', uses: '\\bpush', flags: 'i' },
            { name: 'Includes an exact quote', uses: '[“"][^”"]{8,}[”"]' },
            { name: 'Puts your guess in brackets', uses: '\\[[^\\]]{5,}\\]' },
          ],
          hints: [
            'Four labeled lines: Decision. Push. Quote. [Guess].',
            'Use her words in quote marks for the quote, and put your idea about groups and convenience in square brackets.',
          ],
          solution: 'P2, student, interviewed Tuesday.\nDecision: switched from Bean There to the library café this spring.\nPush: her study group started meeting at the library café.\nQuote: “It’s just easier. The coffee’s worse though.”\n[My guess: the group, not the coffee, decides where she buys. Check whether others say the same.]',
          review: 'The professor looks for her real words in quotes, the decision and the push stated as facts, and a guess kept clearly separate in brackets.',
          after: 'Do that for each of your five and you will have a clean set of data, ready for next lesson.',
        },
      },
      { say: 'Today in one line: open the same way, follow the timeline, wait through the silence, keep their words, and write it up the same day.' },
    ],
    recap: [
      'Open every interview the same way: purpose, consent, no wrong answers. Then follow the decision in time order.',
      'Ask, then wait. Follow surprises with “tell me more.” Never defend or sell.',
      'Notes keep exact quotes and facts. Your own guesses go in brackets.',
      'Write up each interview within a few hours, in the same format, with a participant code.',
    ],
    words: [
      { term: 'probe', means: 'a follow-up question that asks for more detail, such as “tell me more about that”' },
      { term: 'verbatim', means: 'in exactly the words the person used' },
      { term: 'write-up', means: 'the short, standard summary of one interview, made soon after it' },
      { term: 'neutral stance', means: 'listening without defending, correcting or selling anything' },
    ],
    homework: {
      deed: 'Run your five interviews and write each one up the same day',
      how: '1. Run each interview with your guide, after asking consent to take notes. About 15 to 20 minutes each.\n2. Keep exact quotes in quote marks and your own thoughts in brackets.\n3. Within a few hours, write each one up on a single page in the same format: code, decision, stages, push and pull, two quotes, your guess.\n4. If someone cancels, find a replacement who fits. Five write-ups are the goal.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mkt301-15',
    title: 'Project: find the pattern and test it',
    minutes: 14,
    goals: [
      'Sort five interviews into themes and count how many share each',
      'Write an insight that is true, surprising and useful',
      'Check your insight for bias and strengthen it with one more source',
    ],
    steps: [
      {
        say: 'You have five write-ups. Today you turn them into one insight, and then you try hard to prove yourself wrong.',
        board: {
          title: 'MKT 301 · Lesson 15: Find the pattern',
          lines: [
            'Sort quotes into themes',
            'Count: how many of five?',
            'Write the insight',
            'Check it for bias, then improve it',
          ],
        },
      },
      { say: 'Copy every quote onto its own sticky note or spreadsheet row, with its code: P1, P2 and so on. Then group the ones that say the same thing.' },
      { say: 'This is the same coding you did with Kofi’s survey cards. Label each group, then count how many different people are in it, not how many quotes.' },
      {
        say: 'Here is what one student’s café study looked like after sorting.',
        board: {
          title: 'A worked example: café study, five students',
          lines: [
            'Go where my friends or group already are: P1 P2 P4 P5',
            'Price matters only above about $6: P3 P5',
            'Taste mentioned as a reason to switch: nobody',
            'Mobile ordering saves time before class: P1 P3',
          ],
        },
      },
      {
        solve: {
          title: 'How strong is the top theme?',
          prompt: 'In the worked example, what percent of the five participants named the “friends or group” theme?',
          answer: 80,
          unit: '%',
          accept: ['80%', '4/5'],
          hints: [
            'Count the codes on that line: P1, P2, P4, P5.',
            '4 of 5 people is 4 ÷ 5.',
          ],
          solution: 'Four participants (P1, P2, P4, P5) out of five: 4 ÷ 5 = 0.8, or 80%. Report it as “four of five,” since with five people a percent can sound more precise than it is.',
          after: 'With a small sample, say “four of five.” It is honest about the size.',
        },
      },
      {
        say: 'Now the insight. It is not just a finding. It names a behavior, the reason behind it, and the tension a business could act on.',
        board: {
          title: 'Writing an insight',
          lines: [
            'Behavior: what people really do',
            'Because: the motive underneath',
            'But: the tension or the unmet need',
            'E.g. Students go where their group meets,',
            'because it is easy, but they miss the better coffee',
          ],
        },
      },
      {
        check: {
          ask: 'Which is an insight rather than a plain finding?',
          replies: [
            'Four of five students drink coffee',
            'Students follow their group’s café because it is easy, but miss their old café’s coffee',
            'Coffee is popular near campus',
          ],
          right: 1,
          why: 'It has a behavior, a reason and a tension a café could act on, say with a table groups can book. The others are facts with nothing to act on.',
        },
      },
      { say: 'A good insight should make the client say, “Huh, I never thought of it that way.” If it only repeats what they knew, dig further.' },
      { say: 'Now try to break it. Every researcher has blind spots. Here are the ones that catch most beginners.' },
      {
        lab: {
          title: 'Stress-testing an insight at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a past student’s insight and her notes. Let us test it as a skeptical client would.',
          steps: [
            {
              do: 'Read her insight',
              see: '“Students choose cafés mainly for the coffee’s taste.” She had expected this before she began, and her guide asked, “How important is taste to you?”',
            },
            {
              do: 'Find the problem',
              ask: 'What went wrong?',
              replies: [
                'Confirmation bias and a leading question shaped the answers',
                'She interviewed too many people',
                'Nothing, the insight is solid',
              ],
              right: 0,
              why: 'She went in expecting taste and asked a question that pointed to taste. People agree politely. The result echoes her guess, not their behavior.',
            },
            {
              do: 'Check another source',
              see: 'You read 30 online reviews of nearby cafés. 19 mention seating, wifi or groups; 6 mention taste. The reviews point the other way.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best next step?',
              replies: [
                'Drop the reviews because they disagree',
                'Re-interview two people with a neutral timeline question and weigh all the evidence',
                'Keep the insight and add more adjectives',
              ],
              right: 1,
              why: 'A neutral question and a second source let the evidence decide. Improving the work means changing the method, not defending the answer.',
            },
          ],
          record: 'In your own words: what would make you change your own insight?',
          after: 'That is the hardest habit in research: looking for what would prove you wrong. It is also what makes clients trust you.',
        },
      },
      {
        say: 'Run this checklist on your own insight before you show anyone.',
        board: {
          title: 'Check your insight',
          lines: [
            'Did I expect this before I began? Then look harder',
            'Did any of my questions lead?',
            'Is it from 3+ people, or one vivid story?',
            'Does a second source agree (reviews, a visit)?',
          ],
        },
      },
      {
        check: {
          ask: 'Your one most vivid interview strongly supports your insight, but the other four do not mention it. What do you do?',
          replies: [
            'Lead with it: a vivid story convinces clients',
            'Treat it as one person’s view and look for a pattern shared by more',
            'Drop the other four interviews',
          ],
          right: 1,
          why: 'One vivid story is memorable, not representative. An insight needs a pattern across people, so report it as one view and keep looking.',
        },
      },
      { say: 'Then improve it. Usually that means one more interview with a neutral question, or a visit to watch what people really do for half an hour.' },
      { say: 'Write down what you changed and why. “I re-asked two people neutrally, and the insight moved from taste to groups” is a strong story to tell later.' },
      { say: 'If you watch in a public place, just observe and count, such as how many people come in groups. Do not photograph or record people.' },
      {
        explain: {
          ask: 'In your own words: why is “four of five” better than “80%” in your report?',
          look: ['small', 'five', 'honest', 'precise', 'sample'],
          model: 'With only five people, 80% sounds like a big survey and more precise than it is. “Four of five” tells the reader the real size, so they can judge how much to trust it.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: count people, not quotes; write behavior, because, but; then hunt for your own bias and fix it with more evidence.' },
    ],
    recap: [
      'Put every quote on its own note or row with its code, group them into themes, and count the people in each.',
      'An insight names a behavior, the reason underneath and a tension a business can act on.',
      'Check for confirmation bias, leading questions and single vivid stories. Seek a second source.',
      'Improve with a neutral follow-up interview or a short public observation. Report small counts as “four of five.”',
    ],
    words: [
      { term: 'theme', means: 'a pattern shared by several participants, labeled in a few words' },
      { term: 'insight statement', means: 'a sentence naming a behavior, its reason and the tension a business can act on' },
      { term: 'confirmation bias', means: 'noticing and favoring evidence that fits what you already believed' },
      { term: 'observation', means: 'watching and counting what people do, rather than asking them' },
      { term: 'sample size', means: 'how many people a study includes' },
    ],
    homework: {
      deed: 'Sort your interviews into themes and write your insight',
      how: '1. Copy each quote from your five write-ups onto a sticky note or a spreadsheet row, with its code.\n2. Group them into themes and count the people in each.\n3. Write one insight: behavior, because, but.\n4. Run the four-line checklist on it. Write down any bias you find.\n5. Improve it with one more source: a neutral follow-up interview, 20 online reviews, or 30 minutes of watching and counting in a public place. Note whether the insight held or changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mkt301-16',
    title: 'Project: the insight brief and what comes next',
    minutes: 14,
    goals: [
      'Write a one-page insight brief with a clear recommendation',
      'Present the study to its client in a few minutes',
      'Describe the project on a résumé and in an interview, and pick a next step',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. Today you finish the project, show it to the person it was for, and learn how to talk about it.',
        board: {
          title: 'MKT 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page insight brief',
            'Showing it to your client',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'The finished product is a one-page insight brief. Real research teams send exactly this, because busy people read one page.' },
      {
        say: 'Here is its shape. Every part comes from the work you already did.',
        board: {
          title: 'The one-page insight brief',
          lines: [
            'Question and method: five interviews, plus your second source',
            'Three themes, each with a count and a quote',
            'The insight: behavior, because, but',
            'One recommendation, small and testable',
            'Limits: who you did not hear from',
          ],
        },
      },
      { say: 'The limits section is not weakness. It shows you know what five interviews can and cannot prove. Clients trust that.' },
      {
        check: {
          ask: 'Which recommendation fits a five-interview café study best?',
          replies: [
            'Rebuild the whole café',
            'For one month, offer a bookable table for study groups, and count group visits',
            'Cut all prices by half',
          ],
          right: 1,
          why: 'It follows from the insight, it is cheap and it can be tested. Five interviews can justify a test, not a rebuild.',
        },
      },
      {
        lab: {
          title: 'A practice showing at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Imogen and Kofi play your client. You have three minutes. Choose how to run it.',
          steps: [
            {
              do: 'Choose your opening',
              ask: 'How should you start?',
              replies: [
                'With the insight in one sentence, then the evidence',
                'With a long story of how you found each person',
                'With an apology that it is only five interviews',
              ],
              right: 0,
              why: 'Lead with what they get. The method and limits come after, briefly. An apology at the start makes them doubt what follows.',
            },
            {
              do: 'Show the evidence',
              see: 'You read one quote per theme and show the counts. Imogen nods at “I go where my group already is.” Kofi asks about the people you did not reach.',
            },
            {
              do: 'Answer the hard question',
              ask: 'Kofi asks, “Five people? Why should I trust this?” Your best answer?',
              replies: [
                '“You are right, ignore it.”',
                '“It’s a start: four of five agreed, reviews agree, and a test will tell us more.”',
                '“Five is plenty for anything.”',
              ],
              right: 1,
              why: 'It owns the limit and shows why the finding is still worth a cheap test. That is how researchers answer this question every week.',
            },
          ],
          record: 'Write the one sentence you will open with when you show your own study.',
          after: 'Three minutes, one insight, one test. That is a professional showing.',
        },
      },
      { say: 'Send the brief to your client, or show it in person, and ask one question: “What would you do with this?” Write down what they say.' },
      { say: 'If your client is you, share it with a classmate or a friend in the field. Feedback from one real reader improves it more than any rewrite.' },
      {
        say: 'Now name it well. A line on a résumé should say what you did, how, and what came of it.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: Led a 5-interview consumer study for a café;',
            'found a group-seating insight; proposed a 1-month test',
            'Portfolio: the brief, your guide, a redacted write-up',
            'Interview: the situation, your method, what you found',
          ],
        },
      },
      { say: 'In a job interview, this is your answer to “Tell me about a time you used data to make a recommendation.” Practice it aloud in under two minutes.' },
      { say: 'Before anything goes in a portfolio, take out names and details that could identify a participant. Ask your client before you share their name.' },
      {
        say: 'Where to go next, if you liked this work.',
        board: {
          title: 'What to learn next',
          lines: [
            'MKT 302 Marketing Research: surveys and samples',
            'Survey tools: Google Forms (free), then Qualtrics',
            'Read: Thinking, Fast and Slow by Daniel Kahneman',
            'Jobs: UX researcher, insights analyst, brand strategist',
          ],
        },
      },
      {
        check: {
          ask: 'What should you remove before putting your write-ups in a public portfolio?',
          replies: [
            'The quotes',
            'Any names or details that could identify a participant',
            'The research question',
          ],
          right: 1,
          why: 'People spoke to you in trust. Codes instead of names, and no telling details, let you show the work without exposing them.',
        },
      },
      {
        note: {
          prompt: 'What surprised you most in your own study, and what did it change about how you see your own buying?',
          example: 'I thought price drove everything. Most people followed friends. Now I notice how often I go where my friends already are.',
        },
      },
      { pause: PAUSE },
      { say: 'At your writing desk, write the core of your brief: the insight and the recommendation. The rest of the page builds around it.' },
      {
        code: {
          title: 'Write the heart of your insight brief',
          kind: 'write',
          prompt: 'Write the insight (behavior, because, but), one small testable recommendation, and one limit of your study. Use the words “because,” “but,” “recommend” and “limit.”',
          starter: 'People like coffee.',
          tests: [
            { name: 'Gives the reason: “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Gives the tension: “but”', uses: '\\bbut\\b', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'States a limit', uses: '\\blimit', flags: 'i' },
            { name: 'Gives a count', uses: '\\b(\\d|one|two|three|four|five|six)\\b of\\b', flags: 'i' },
            { name: '45 to 150 words', words: [45, 150] },
          ],
          hints: [
            'Start with the insight sentence: behavior, because, but.',
            'Then: “I recommend …” with a time frame and a count, then “One limit is …”.',
          ],
          solution: 'Insight: four of five students buy coffee wherever their study group meets because it is easy, but they miss the better coffee at their old café. I recommend that Bean There offer a bookable table for study groups for one month and count group visits each week. One limit is that I spoke only to five students from one campus, so the pattern needs the test to confirm it.',
          review: 'The professor looks for an insight with a behavior, a reason and a tension; a recommendation that is small, timed and countable; and an honest limit.',
          after: 'That paragraph is the heart of a real research brief. Congratulations: you have finished MKT 301 with something you can show.',
        },
      },
      { say: 'You started this class asking why people buy. Now you can find out in real life, honestly, and tell someone what to do about it. Well done.' },
    ],
    recap: [
      'The one-page insight brief: question and method, three themes with counts and quotes, the insight, one recommendation, the limits.',
      'Show it by leading with the insight, then the evidence. Own the limits and propose a cheap test.',
      'On a résumé, say what you did, how and what came of it. Remove identifying details before sharing.',
      'Next steps: MKT 302 Marketing Research, a survey tool, and jobs such as UX researcher or insights analyst.',
    ],
    words: [
      { term: 'insight brief', means: 'a one-page report of a study’s question, method, themes, insight, recommendation and limits' },
      { term: 'limitation', means: 'what a study cannot show, such as who it did not reach' },
      { term: 'redact', means: 'to remove names or details that could identify someone before sharing' },
      { term: 'UX researcher', means: 'a person who studies how people use products, to make them better' },
      { term: 'insights analyst', means: 'a person who turns customer data and research into findings a business can act on' },
    ],
    homework: {
      deed: 'Finish your insight brief, show it to your client and add a résumé line',
      how: '1. Write the one-page brief: question and method, three themes with counts and quotes, the insight, one recommendation and the limits.\n2. Remove names and identifying details.\n3. Send it to or show it to your client (or a classmate if you were the client). Ask: “What would you do with this?” Write down the answer.\n4. Write your résumé line and practice your two-minute interview story aloud once.\n5. Save the brief, your guide and one redacted write-up together as a portfolio piece.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A woman pays extra for a coat from a brand her coworkers wear, though a cheaper coat is just as warm. Which motive explains the extra cost?',
    replies: ['Functional', 'Social', 'Physiological', 'Dissociative'],
    right: 1,
    why: 'The warmth is the same in both coats. What the pricier one adds is a signal that she fits in with her coworkers, which is a social motive.',
  },
  {
    ask: 'A man buys the same brand of toothpaste every month without comparing. Which level of decision is that?',
    replies: ['Extensive', 'Limited', 'Routine', 'Compensatory'],
    right: 2,
    why: 'A cheap, repeated, low-risk purchase that gets little thought is a routine decision. Brands win here by being the default.',
  },
  {
    ask: 'A coffee shop loses regulars when its street is closed for months. Which idea best explains it?',
    replies: ['The cue that triggered the habit went away', 'Weber’s law', 'Cognitive dissonance', 'Selective attention to rivals'],
    right: 0,
    why: 'The route past the shop was the cue. With no cue, the routine stops, and regulars may form a new habit elsewhere.',
  },
  {
    ask: 'Four price rises: a $2 snack up 20 cents, a $2,000 laptop up $20, a $40 shirt up 20 cents, a $50 game up $20. By Weber’s law, which is shoppers most likely to miss?',
    replies: ['The $2 snack up 20 cents', 'The $2,000 laptop up $20', 'The $40 shirt up 20 cents', 'The $50 game up $20'],
    right: 2,
    why: 'What counts is the change as a share of the start. The shirt’s is 0.5%, the laptop’s 1%, the snack’s 10% and the game’s 40%. The smallest share is the one least likely to be noticed.',
  },
  {
    ask: 'Asked to name sneaker brands, a shopper names one first and then two more. Shown a list, she recognizes six. What does the first name show?',
    replies: ['Brand loyalty', 'Aided recognition', 'Selective exposure', 'Top of mind'],
    right: 3,
    why: 'The first brand named with no help is top of mind. The six recognized from the list are aided recognition, a weaker kind of memory.',
  },
  {
    ask: 'A shopper weighs battery 0.6 and price 0.4. Brand A rates battery 5, price 9. Brand B rates battery 9, price 5. Which brand scores higher?',
    replies: ['Brand A: 6.6', 'Brand B: 7.4', 'They tie at 7', 'Brand A: 7.4'],
    right: 1,
    why: 'A: 0.6×5 + 0.4×9 = 3.0 + 3.6 = 6.6. B: 0.6×9 + 0.4×5 = 5.4 + 2.0 = 7.4. B wins because this buyer weighs battery more.',
  },
  {
    ask: 'A buyer will only look at laptops under $900 and then picks on screen quality. What kind of rule is the first one?',
    replies: ['A compensatory rule', 'A habit loop', 'A non-compensatory rule: a dealbreaker', 'Cognitive dissonance'],
    right: 2,
    why: 'No quality can offset a price over $900, so those laptops are removed before any comparing. That is a non-compensatory rule.',
  },
  {
    ask: 'A menu lists a $9 small, a $14 large, and a $13 medium that is barely bigger than the small. The medium is there mainly to push people to what?',
    replies: ['The small', 'The medium', 'Leaving without buying', 'The large'],
    right: 3,
    why: 'The medium is a decoy. At $13 for little more than the small, it makes the $14 large look like a bargain.',
  },
  {
    ask: 'A phone shop shows a “was $800, now $599” tag and the phone never sold at $800. Which problem does this raise?',
    replies: [
      'Anchoring on a price that is not real is deceptive',
      'Loss aversion works against the shop',
      'The consideration set is too small',
      'Reciprocity is missing',
    ],
    right: 0,
    why: 'The $800 anchor makes $599 look like a deal. If the phone never sold at $800, the reference price is made up and the tag misleads the buyer.',
  },
  {
    ask: 'A creator is paid to promote a drink and posts it as her own pick. In the U.S., what should she do?',
    replies: ['Nothing: it is her opinion', 'Clearly disclose the paid connection', 'Delete the comments', 'Use more hashtags'],
    right: 1,
    why: 'Viewers weigh a friend’s praise differently from an ad. In the U.S. a material connection such as payment must be clearly disclosed where viewers will see it.',
  },
  {
    ask: 'In a laddering interview, a shopper says, “The jacket’s zip pockets mean I never lose my keys, so I feel in control of my day.” Which rung is “I feel in control”?',
    replies: ['A personal value', 'An attribute', 'A consequence', 'A leading question'],
    right: 0,
    why: 'Zip pockets are the attribute, never losing keys is the consequence, and feeling in control is the personal value at the top of the ladder.',
  },
  {
    ask: 'A 16 oz bag sold for $8.00 is cut to 12 oz at the same price. By how much did the price per ounce rise?',
    replies: ['25%', '4%', '0%, the price did not change', 'About 33%'],
    right: 3,
    why: 'Before: $8 ÷ 16 = $0.50 an ounce. After: $8 ÷ 12 = $0.667. That is 16 ÷ 12 − 1 ≈ 33% more per ounce, though the tag did not move.',
  },
  {
    ask: 'A brand tester shows people a list of ten brands, then asks which brands come to mind unprompted. What is wrong with the test?',
    replies: [
      'The list was too short',
      'Brands on a list must be shown in random order',
      'The list primed them, so the “unprompted” answers are no longer unaided',
      'Nothing, the order does not matter',
    ],
    right: 2,
    why: 'Seeing the list puts those names fresh in mind, so the second question measures the list, not memory. Ask unaided recall first, then show the list.',
  },
  {
    ask: 'A checkout adds a paid add-on that starts checked, and most buyers keep it. Many ask for refunds next month. What is it?',
    replies: ['A helpful default', 'A dark pattern: a pre-checked paid add-on', 'Framing', 'Social proof'],
    right: 1,
    why: 'People keep defaults because doing nothing is easiest. A paid extra that is on unless noticed serves the seller against the buyer, and the refunds show it.',
  },
  {
    ask: 'A hotel site shows $120 a night and adds a required $30 fee only on the last screen. In the U.S., what does an FTC rule in force since 2025 require?',
    replies: [
      'Nothing: fees may appear at any step',
      'The fee must be under 10% of the price',
      'A pop-up apology before payment',
      'The total price, with required fees, shown up front',
    ],
    right: 3,
    why: 'Adding required fees late is drip pricing. The FTC’s fees rule requires hotels, short-term rentals and live-event tickets to show the total price up front.',
  },
  {
    ask: 'A climbing gym had 240 first-time visitors last quarter, and 84 came back within 30 days. What is the 30-day return rate?',
    replies: ['35%', '65%', '84%', '29%'],
    right: 0,
    why: '84 ÷ 240 = 0.35, so 35% returned and 65% did not. Sizing the problem first gives you a baseline to beat with any change.',
  },
  {
    ask: 'In a switch interview, a former customer says, “I was nervous the new app would lose my saved playlists.” Which of the four forces is that?',
    replies: ['Push', 'Pull', 'Anxiety about the new thing', 'Habit'],
    right: 2,
    why: 'A worry about what might go wrong with the new product is anxiety. It holds people back from switching, along with habit.',
  },
  {
    ask: 'A survey gets 200 answers: 90 score 9–10, 70 score 7–8 and 40 score 0–6. What is the Net Promoter Score?',
    replies: ['50', '25', '45', '65'],
    right: 1,
    why: 'Promoters 90 ÷ 200 = 45%. Detractors 40 ÷ 200 = 20%. NPS = 45 − 20 = 25. Passives count in the total but not in the score.',
  },
  {
    ask: 'Only 10% of the customers emailed answered a survey. Which is the most honest way to report its result?',
    replies: [
      'Our customers rate us 25 on NPS',
      'The survey failed and should be ignored',
      'Every customer is a promoter',
      'Among the 10% who answered, NPS was 25; quiet customers may differ',
    ],
    right: 3,
    why: 'Those who answer often differ from those who stay quiet. Stating the response rate keeps the result useful without claiming more than it shows.',
  },
  {
    ask: 'Four of five people you interviewed named the same reason. How should a short research brief report it?',
    replies: [
      '“Four of five participants,” with a quote and the study’s limits',
      '“80% of customers,” to sound more convincing',
      '“All customers,” since most agreed',
      'Leave it out because five is too few',
    ],
    right: 0,
    why: 'With five people a percent sounds more precise than it is. “Four of five” shows the real size, and the limits tell the reader how far to trust it.',
  },
];
