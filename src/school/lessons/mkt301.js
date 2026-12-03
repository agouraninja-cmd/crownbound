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
        say: 'The biggest group of purchases is the routine kind, and many are habits. A habit is a loop: a cue, then a routine, then a reward.',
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
        say: 'A shopper meets a thousand things in a store and sees a few. Today we follow a message from the shelf into the mind: what gets noticed, what is remembered, what is believed.',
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
      { say: 'Attention is selective. You do not notice truck ads until you are shopping for a truck. Then they are everywhere. The ads did not change. Your needs did.' },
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
              see: 'Imogen: “Tell me the brands on the shelf.” Most people name the orange box’s claim and cannot name a single blue box. Shown a list afterward, they recognize several of them.',
            },
            {
              do: 'Work out what that shows',
              ask: 'What is the difference between what you could name and what you recognized?',
              replies: ['Recall is harder than recognition', 'Recognition is harder than recall', 'There is no difference'],
              right: 0,
              why: 'Recall means pulling a name from memory with no help. Recognition means knowing it when you see it. Recognition is much easier, and most brands only get that far.',
            },
          ],
          record: 'In your own words: what makes a package get noticed in three seconds, and what did the blue boxes fail to do?',
          after: 'That is the job of a package: be seen, be understood in a glance, and be remembered. Imogen designs for those three seconds.',
        },
      },
      {
        say: 'Interpretation comes next. Shoppers read cues: heavier feels better made, a darker color feels richer, a higher price suggests higher quality.',
        board: {
          title: 'Reading the cues',
          lines: [
            'Weight, color, type, shape: all send a message',
            'Price can signal quality (when little else is known)',
            'Expectations color what people see and taste',
            'Same product, different package, different judgment',
          ],
        },
      },
      {
        say: 'One more law of noticing. The smallest change a person can notice depends on what they started with. A dollar on a $5 sandwich shows. A dollar on a $500 phone does not.',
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
          why: 'A small share of the starting price is the hardest to notice. 10 cents is 1% of $10 but 10% of $1 and 20% of 50 cents. (Whether to raise prices quietly is an ethics question for lesson 4.)',
        },
      },
      {
        say: 'Memory has stages. A message enters short-term memory, which holds only a handful of items, and fades in seconds unless it is rehearsed. Repetition and meaning move it to long-term memory.',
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
        say: 'Now attitudes. An attitude is a lasting overall judgment of a thing. It has three parts: what you believe, how you feel and what you are inclined to do.',
        board: {
          title: 'The three parts of an attitude',
          lines: [
            'Cognition: what I believe (it lasts all day)',
            'Affect: how I feel (I love it)',
            'Behavior: what I tend to do (I will buy it)',
            'Change any one and the attitude can move',
          ],
        },
      },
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
          after: 'Y wins on the model, though X is the better battery. This buyer weighs the camera and price more than X’s strength counts.',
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
      { say: 'People do not weigh every brand. They hold a small shortlist, the consideration set, usually just a few names. If you are not on it, you are not in the contest.' },
      {
        say: 'When they compare, there are two styles. In a compensatory choice, a strength can make up for a weakness. In a non-compensatory choice, one dealbreaker ends it.',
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
      { say: 'The fifth stage is where a brand is really judged. Satisfaction is what you got compared with what you expected. Beat expectations and you have a fan. Miss them and you have a critic.' },
      { say: 'After a big purchase, many people feel a pang of doubt: did I choose right? Psychologists call it cognitive dissonance. A welcome note and a clear return policy ease it.' },
      {
        say: 'Psychologist Daniel Kahneman described two modes of thinking. System 1 is fast and automatic. System 2 is slow and deliberate. Most buying runs on System 1.',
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
      { say: 'Another is loss aversion: losing $20 stings more than finding $20 pleases. That is why “free trial” and “money-back guarantee” work. They remove the fear of loss.' },
      {
        say: 'Robert Cialdini studied why people say yes. His six principles are a list of the same shortcuts, seen from the persuader’s side.',
        board: {
          title: 'Cialdini’s six principles',
          lines: [
            'Reciprocity: a free sample makes people want to give back',
            'Commitment: a small yes leads to a bigger one',
            'Social proof: “Join 10,000 happy users”',
            'Authority: a real expert’s recommendation',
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
            { name: 'Says what set it off (need, noticed, broke, wanted)', uses: '\\b(need|needed|noticed|broke|broken|wanted|ran out)\\b', flags: 'i' },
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
        say: 'So far we have looked inside one head. But nobody shops alone. Culture, friends and family are in every cart. And persuasion has limits. We end on both.',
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
      { say: 'Households have roles too. One person starts the idea, another influences, one decides, one buys and one uses. A cereal might be bought by a parent and chosen by a child.' },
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
      { say: 'Be extra careful with the vulnerable. Children cannot judge ads as adults do, and in the U.S. a law, COPPA, limits collecting data from kids under 13 online.' },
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
            { name: 'No fake-pressure words', lacks: 'last chance|in minutes|regret|everyone|hurry|!!' , flags: 'i' },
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
    replies: ['Weber’s law', 'The cue that triggered the habit went away', 'Cognitive dissonance', 'Selective attention to rivals'],
    right: 1,
    why: 'The route past the shop was the cue. With no cue, the routine stops, and regulars may form a new habit elsewhere.',
  },
  {
    ask: 'A $4 cup of coffee goes up by 10 cents, and a $400 bike goes up by $10. By Weber’s law which increase is shoppers most likely to miss?',
    replies: [
      'Both are equally easy to notice',
      'The coffee, because 10 cents is small',
      'The bike, because $10 is a small share of $400',
      'Neither: shoppers notice all increases',
    ],
    right: 2,
    why: '$10 is 2.5% of $400. 10 cents is 2.5% of $4 too — the same share. Weber’s law concerns the share, so the dollar size misleads. The question’s pair is close; the key is to compare the percentages, which tie.',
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
    replies: ['The small', 'The medium', 'The large', 'Leaving without buying'],
    right: 2,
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
];
