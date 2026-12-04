// PHIL 202 — History of Western Philosophy. Professor Soraya Vandekamp, the
// Seminar Room in the Atheneum (stations: the demonstration table, the round
// table; Jun the graduate assistant). A guided walk from Athens to the
// nineteenth century, each thinker answering the one before: Socrates, Plato
// and Aristotle; late antiquity and the medieval thinkers (Christian, Islamic
// and Jewish); Descartes, Locke and Hume; Kant, Hegel, Mill and Nietzsche.
// The ethical theories themselves are PHIL 102's, logic is PHIL 201's, and the
// modern problems of knowledge and mind are PHIL 301's: here we meet the
// people and the turns of the argument. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil202-1',
    title: 'Socrates, Plato and Aristotle',
    minutes: 13,
    goals: [
      'Describe Socrates’s method and why it got him into trouble',
      'Summarize Plato’s theory of Forms and his cave',
      'Explain where Aristotle agreed with Plato and where he broke from him',
    ],
    steps: [
      {
        say: 'Welcome to PHIL 202. I’m Professor Vandekamp. This is a walk through twenty-five centuries, and every thinker we meet is answering the one before.',
        board: {
          title: 'PHIL 202 · Lesson 1: Athens',
          lines: [
            'Socrates: ask questions, expose confusion',
            'Plato: the Forms behind the world we see',
            'Aristotle: the forms are in the things themselves',
          ],
        },
      },
      { say: 'Start in Athens, around 400 BCE. A man with no book to his name walks the marketplace asking people what they mean. That man is Socrates.' },
      { say: 'He asks, “What is courage?” A soldier answers: standing your ground in battle. Socrates asks: what about a fighter who retreats on purpose to win?' },
      { say: 'The soldier sees his answer was too narrow and tries again. Socrates finds another case. The talk ends in confusion, and Socrates calls that progress.' },
      {
        say: 'That is the Socratic method: propose a definition, test it against cases, revise. Copy the loop down.',
        board: {
          title: 'The Socratic method',
          lines: [
            '1. Ask “What is X?” (courage, justice, piety)',
            '2. Someone offers a definition',
            '3. Test it with a case it gets wrong',
            '4. Revise the definition, and go round again',
            'Aim: see what you do not yet know',
          ],
        },
      },
      {
        check: {
          ask: 'Someone says, “Honesty means always saying exactly what you think.” Which reply is a Socratic test of that?',
          replies: [
            'Honesty is overrated anyway',
            'What if a friend asks if you like a gift you really dislike? Is cruelty honest?',
            'Everyone knows honesty is good',
            'Who are you to define honesty?',
          ],
          right: 1,
          why: 'A Socratic test offers a case the definition handles badly, so the definition can be improved. The others attack the person or dodge the question.',
        },
      },
      { say: 'Athens did not thank him. In 399 BCE a jury of citizens convicted him of impiety and corrupting the young. He chose death by hemlock over exile.' },
      { say: 'We know him mostly through his student Plato, who wrote dialogues starring his teacher. Plato founded a school, the Academy, around 387 BCE.' },
      {
        say: 'Plato took the “What is X?” question further. When we call many things beautiful, what do they share? Plato said: a perfect, unchanging Form.',
        board: {
          title: 'Plato’s Forms',
          lines: [
            'Many beautiful things share one Form of Beauty',
            'Forms are perfect, unchanging, known by reason',
            'Physical things are copies, and they change',
            'The senses give opinion; reason gives knowledge',
          ],
        },
      },
      {
        lab: {
          title: 'The cave at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has set up a lamp, a wall and some cutouts. We are going to reenact Plato’s cave from the Republic.',
          steps: [
            {
              do: 'Chain the prisoners to face the wall',
              see: 'Picture people who have faced a wall since birth. Behind them a fire burns, and people carry objects past it. The prisoners see only the shadows on the wall.',
            },
            {
              do: 'Hold a cutout of a horse before the lamp',
              ask: 'A prisoner sees a horse’s shadow. What does he take it to be?',
              replies: ['A shadow of something else', 'The real horse itself', 'Nothing at all'],
              right: 1,
              why: 'He has never seen anything else. Plato’s point: we take what we are used to for the whole of reality.',
            },
            {
              do: 'Unchain one prisoner and turn him around',
              see: 'The firelight hurts his eyes. The objects look less clear than the shadows he trusts. He wants to go back to what is familiar.',
            },
            {
              do: 'Lead him out into the sunlight',
              ask: 'In Plato’s story, what does the sun stand for?',
              replies: ['The Form of the Good, the source of truth', 'The senses', 'The government'],
              right: 0,
              why: 'The world outside stands for the Forms, and the sun for the Form of the Good, which makes everything else intelligible.',
            },
            {
              do: 'Send him back to tell the others',
              see: 'His eyes are dazzled in the dark. The prisoners laugh and say the trip ruined him. Plato adds that they would kill him if they could, as Athens killed Socrates.',
            },
          ],
          record: 'In your own words: what is something you were sure of until you saw it from a new angle?',
          after: 'That is the cave. It is a picture of education: turning around is hard, and people may resent the one who comes back.',
        },
      },
      { say: 'Plato’s best student, Aristotle, spent twenty years in the Academy. He later tutored young Alexander of Macedon and founded the Lyceum.' },
      {
        say: 'Aristotle loved Plato and disagreed with him. Forms, he said, are not in a separate realm. The form of a horse is in the horse.',
        board: {
          title: 'Plato vs. Aristotle',
          lines: [
            'Plato: Forms exist apart; the world is a copy',
            'Aristotle: forms exist only in things',
            'Plato: start from reason, turn from the senses',
            'Aristotle: start from observation, then explain',
            'Aristotle also founded formal logic (the syllogism)',
          ],
        },
      },
      { say: 'That is why Aristotle collected facts: animals, constitutions, weather. His Metaphysics opens: “All men by nature desire to know.”' },
      {
        check: {
          ask: 'Which sentence is closest to Aristotle’s view?',
          replies: [
            'Real knowledge cannot come from looking at the world',
            'The nature of a thing is found by studying that very thing',
            'Beauty is only in the eye of the beholder',
            'Nothing can be known',
          ],
          right: 1,
          why: 'Aristotle held that a thing’s form is in the thing, so careful study of it reveals its nature. Plato would send you to the Forms; Aristotle sends you to the world.',
        },
      },
      {
        solve: {
          title: 'Name Plato’s word',
          prompt: 'Plato said the many beautiful things all share one perfect, unchanging pattern that only reason can grasp. What did he call such patterns? (One word.)',
          answer: 'Forms',
          accept: ['form', 'the forms', 'the form'],
          hints: [
            'It is the same word Aristotle then argued lives inside things.',
            'It starts with F, and it is capitalized in philosophy books.',
          ],
          solution: 'The Forms (Ideas). Plato’s word, often translated “Form,” names the perfect, unchanging patterns behind the changing things we see. Aristotle kept the idea of form but placed it inside things.',
          after: 'Good. Keep that word. Philosophers will argue about it for the next two thousand years.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do Plato and Aristotle disagree about where the form of a horse is?',
          look: ['Plato', 'Aristotle', 'separate', 'in the', 'thing', 'form'],
          model: 'Plato says the Form of a horse exists in a separate realm and real horses are imperfect copies. Aristotle says the form is in each horse, so we learn it by studying horses themselves.',
        },
      },
      { say: 'Next time: Rome falls, Christianity spreads, and thinkers in three faiths bring Aristotle back.' },
    ],
    recap: [
      'Socrates tested definitions with cases, claimed to know only that he did not know, and was executed in Athens in 399 BCE.',
      'Plato held that perfect Forms lie behind the changing world, and his cave pictures the turn from shadows to knowledge.',
      'Aristotle placed forms in things themselves, started from observation, and founded formal logic.',
    ],
    words: [
      { term: 'Socratic method', means: 'testing a definition with cases, then revising it, in a question-and-answer loop' },
      { term: 'dialogue', means: 'Plato’s form of writing: a philosophical conversation, usually starring Socrates' },
      { term: 'Form', means: 'for Plato, a perfect unchanging pattern, like Beauty itself, that physical things imitate' },
      { term: 'Academy', means: 'the school Plato founded in Athens' },
      { term: 'Lyceum', means: 'the school Aristotle founded in Athens' },
      { term: 'syllogism', means: 'Aristotle’s pattern of reasoning from two premises to a conclusion' },
    ],
    homework: {
      deed: 'Read the cave passage in Plato’s Republic and write 5 sentences on it',
      how: 'Find “the allegory of the cave,” Republic Book VII, a few pages in any free translation. Read it once, then write five sentences: who are the prisoners, what are the shadows, and who in your world plays the freed prisoner?',
      link: 'https://plato.stanford.edu/entries/plato/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil202-2',
    title: 'Late antiquity and medieval thinkers',
    minutes: 13,
    goals: [
      'Say how Augustine, Aquinas and the Islamic and Jewish philosophers each joined faith and reason',
      'Lay out Anselm’s argument and one objection to it',
      'Explain why Aristotle’s writings mattered so much in the Middle Ages',
    ],
    steps: [
      {
        say: 'Last time: Athens. Today we cross fifteen hundred years. Rome falls, new faiths spread, and one question runs through it: how do faith and reason fit?',
        board: {
          title: 'PHIL 202 · Lesson 2: Faith and Reason',
          lines: [
            'Augustine: Plato’s ideas in Christian thought',
            'Islamic and Jewish thinkers bring back Aristotle',
            'Aquinas: faith and reason can work together',
            'Anselm and Ockham: an argument and a razor',
          ],
        },
      },
      { say: 'A quick bridge first. After Aristotle, the Stoics and Epicureans taught how to live well and stay calm. Their advice still gets read today.' },
      { say: 'Augustine (354–430) lived in North Africa. He wrote the Confessions, the story of his own search, and used Plato’s ideas to think about God.' },
      { say: 'He asked, if God is good, why is there evil? His answer: evil is not a thing God made but a lack of good, and it comes from the misuse of free will.' },
      { say: 'He also wondered about time. When no one asks me what it is, I know, he wrote. When I try to explain, I do not. That is a good philosopher’s feeling.' },
      { say: 'Boethius, a Roman statesman, wrote the Consolation of Philosophy in prison, about 524. He asked how to stay happy when fortune turns on you.' },
      {
        say: 'Now a world tour. Greek books were being translated into Arabic, and thinkers there carried Aristotle forward.',
        board: {
          title: 'The Aristotle relay',
          lines: [
            'Ibn Sina (Avicenna, 980–1037): reason and the soul',
            'Ibn Rushd (Averroes, 1126–1198): commentaries on Aristotle',
            'Maimonides (1138–1204): Guide for the Perplexed',
            'Latin Europe then translates the Arabic and Greek',
          ],
        },
      },
      {
        lab: {
          title: 'The flying man at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun will read a thought experiment from Ibn Sina, who asks what you are made of.',
          steps: [
            {
              do: 'Imagine a man created in midair, in a void',
              see: 'He is fully formed and adult. He cannot see, hear or touch anything, not even his own limbs, and he floats with his arms and legs spread apart so that nothing touches them.',
            },
            {
              do: 'Ask what he would be aware of',
              ask: 'Would this man still be aware that he exists?',
              replies: ['Yes, he would know he is there', 'No, he needs a body to be aware', 'He could not think at all'],
              right: 0,
              why: 'That is Ibn Sina’s claim: awareness of yourself seems to survive with every sense removed. So it is not identical with the body.',
            },
            {
              do: 'Compare it to Descartes, six centuries later',
              see: 'Jun notes that Descartes will make a similar move: he can doubt his body but not that he is thinking. We will meet that argument next lesson.',
            },
            {
              do: 'Raise an objection',
              ask: 'What is the main weakness of the argument?',
              replies: ['Imagining a thing does not prove it can exist that way', 'Floating is impossible', 'Men are not born adults'],
              right: 0,
              why: 'Being able to imagine yourself without a body does not show you could exist without one. Critics have pressed this for a thousand years.',
            },
          ],
          record: 'In your own words: what would stay “you” if everything you sense were taken away?',
          after: 'The flying man is a thought experiment: no apparatus, just a case that tests an idea. Philosophers still build them.',
        },
      },
      { say: 'Thomas Aquinas (1225–1274) taught in Paris and wrote the Summa Theologiae. He said faith and reason cannot truly conflict, because truth is one.' },
      {
        say: 'He took Aristotle seriously and argued for God from the world, the Five Ways. One reasons from motion to a first cause.',
        board: {
          title: 'Aquinas in one box',
          lines: [
            'Truth is one: faith and reason should agree',
            'Some truths reason can reach; others need revelation',
            'Five Ways: arguments for God from the world',
            'Natural law: reason can find basic moral rules',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says science and religion must always be at war. Which view would Aquinas hold?',
          replies: [
            'Yes, faith must overrule reason',
            'Yes, reason must overrule faith',
            'No, truth is one, so real conflict means a mistake somewhere',
            'No, because reason has nothing to say about God',
          ],
          right: 2,
          why: 'Aquinas thought faith and reason come from one source of truth. If they seem to clash, he said, we have misread one of them.',
        },
      },
      { say: 'Earlier, Anselm of Canterbury (1033–1109) tried something bolder: an argument for God from the idea of God alone. This is the ontological argument.' },
      {
        say: 'It runs like this. Here is the version to know.',
        board: {
          title: 'Anselm’s argument (1078)',
          lines: [
            'God is that than which nothing greater can be thought',
            'Existing in reality is greater than only in the mind',
            'If God existed only in the mind, a greater could be thought',
            'So God exists in reality',
          ],
        },
      },
      { say: 'A monk, Gaunilo, objected: by that logic a perfect island I can imagine must exist. Anselm replied that an island has no greatest possible form.' },
      {
        check: {
          ask: 'What is Gaunilo’s objection meant to show about Anselm’s method?',
          replies: [
            'That islands are real',
            'That the same reasoning would prove things that clearly do not follow',
            'That God cannot be thought of',
            'That Anselm lied',
          ],
          right: 1,
          why: 'Gaunilo parodies the form of the argument: if it works for God, it seems to work for a perfect island. If the form is bad, the proof fails.',
        },
      },
      {
        code: {
          title: 'Anselm and Gaunilo',
          kind: 'write',
          prompt: 'In a short paragraph, lay out Anselm’s argument in your own words, then give Gaunilo’s objection and say whether you think Anselm’s reply works.',
          starter: 'Anselm argues that God exists.',
          tests: [
            { name: 'At least 70 words', words: [70, null] },
            { name: 'States the idea of the greatest thing thinkable', uses: '\\b(greatest|greater|nothing greater|perfect)\\b', flags: 'i' },
            { name: 'Says something about existing in reality vs. the mind', uses: '\\b(exist|reality|real|mind)\\b', flags: 'i' },
            { name: 'Names the island objection (Gaunilo or the perfect island)', uses: '\\b(Gaunilo|island)\\b', flags: 'i' },
            { name: 'Gives your own verdict', uses: '\\b(I think|I believe|I find|I agree|I disagree|I am (not )?(persuaded|convinced)|I.m (not )?(persuaded|convinced)|I do not think|I don.t think|in my (view|opinion)|to my mind|personally)\\b', flags: 'i' },
          ],
          hints: [
            'Start with Anselm’s definition: God is that than which nothing greater can be thought.',
            'Then say why existing in reality seems greater than existing only in the mind.',
            'Name Gaunilo’s perfect island and end with “I think …” and a reason.',
          ],
          solution: 'Anselm defines God as that than which nothing greater can be thought. If such a being existed only in the mind, we could think of a greater one that also exists in reality, which is a contradiction. So God exists in reality. Gaunilo objected that the same reasoning would prove that a perfect island exists. Anselm replied that an island has no greatest possible form. I think the reply only half works, because it explains why an island differs but never shows that a greatest possible being is a coherent idea or that existing makes anything greater.',
          review: 'Look for a fair statement of the argument, Gaunilo’s parody, and a verdict with a reason. Do not grade whether the student believes in God; grade the clarity of the reasoning.',
          after: 'Notice you can state an argument fairly and still reject it. That is the skill of this whole class.',
        },
      },
      { say: 'One more name. William of Ockham (c. 1287–1347) is known for the razor: do not multiply things needlessly. Prefer the simpler explanation.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write down one claim you hold on faith or trust, and one you hold by evidence. How do you tell them apart?',
          example: 'I trust that my doctor is qualified (trust), and I believe water boils at 100°C at sea level (I checked).',
        },
      },
      { say: 'Next, the moment philosophy changes direction. Descartes, Locke and Hume will ask what we can know.' },
    ],
    recap: [
      'Augustine blended Plato with Christian thought and gave a free-will answer to evil; Boethius sought comfort in philosophy while condemned.',
      'Ibn Sina, Ibn Rushd and Maimonides carried Aristotle forward; Aquinas argued that faith and reason cannot truly conflict.',
      'Anselm argued for God from the idea of a greatest thinkable being; Gaunilo answered with a perfect island. Ockham: prefer the simpler explanation.',
    ],
    words: [
      { term: 'Augustine', means: 'a North African bishop (354–430) who joined Plato’s ideas to Christian thought' },
      { term: 'Aquinas', means: 'a thirteenth-century friar who argued that faith and reason agree and drew on Aristotle' },
      { term: 'ontological argument', means: 'an argument that God exists from the idea of God alone' },
      { term: 'thought experiment', means: 'an imagined case that tests an idea, like the flying man' },
      { term: 'Ockham’s razor', means: 'the rule of preferring the simpler explanation when two fit the facts' },
      { term: 'natural law', means: 'the idea that reason can discover basic moral rules from human nature' },
    ],
    homework: {
      deed: 'Read about Aquinas’s first way and test it with one objection',
      how: 'Read the Stanford Encyclopedia’s short passage on Aquinas’s Five Ways, or any summary of the “argument from motion.” Write down the argument in three lines, then one objection you could raise. Say which you find stronger.',
      link: 'https://plato.stanford.edu/entries/aquinas/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil202-3',
    title: 'Descartes, Locke and Hume: modern philosophy begins',
    minutes: 13,
    goals: [
      'Explain Descartes’s doubt and the “I think, therefore I am” argument',
      'Contrast the rationalist and empiricist answers to where knowledge comes from',
      'State Hume’s problem of induction and his view of cause',
    ],
    steps: [
      {
        say: 'We have reached the seventeenth century, the age of the new science. Thinkers now ask: what can we actually know, and where does knowledge come from?',
        board: {
          title: 'PHIL 202 · Lesson 3: What Can We Know?',
          lines: [
            'Descartes: doubt everything, then rebuild',
            'Locke: the mind starts blank; experience writes on it',
            'Hume: our ideas come from experience, and that has limits',
          ],
        },
      },
      { say: 'René Descartes lived from 1596 to 1650. He was a mathematician and soldier-turned-thinker, and he wanted knowledge as solid as geometry.' },
      { say: 'His method: set aside any belief that can be doubted. Senses sometimes deceive us. Dreams feel real. Maybe an evil demon fools me about everything.' },
      { say: 'Then he stops. Even if I am being fooled, I must exist in order to be fooled. “I think, therefore I am.” That is the one thing he cannot doubt.' },
      {
        say: 'From that certain point he tries to rebuild. His starting move is reason, not the senses.',
        board: {
          title: 'Descartes (Discourse 1637, Meditations 1641)',
          lines: [
            'Method of doubt: reject whatever can be doubted',
            'Cogito: “I think, therefore I am” survives',
            'Mind and body are two different kinds of thing (dualism)',
            'Rationalism: reason is the main source of knowledge',
          ],
        },
      },
      {
        check: {
          ask: 'Why can’t Descartes’s evil demon undermine “I exist”?',
          replies: [
            'The demon is not powerful enough',
            'To be deceived at all, there must be someone who is deceived',
            'Because the senses are reliable',
            'Because Descartes ignores the demon',
          ],
          right: 1,
          why: 'Even total deception needs a victim. If I am doubting or being fooled, I am thinking, and so I exist. That is the point the doubt cannot reach.',
        },
      },
      { say: 'John Locke, an Englishman (1632–1704), took the opposite road. In his Essay Concerning Human Understanding he said we have no inborn ideas.' },
      { say: 'The mind is like blank paper, he said. Experience writes on it, through sensation and through reflecting on our own thinking. That view is empiricism.' },
      {
        say: 'Locke also shaped politics: he argued that people have natural rights to life, liberty and property. PHIL 302 takes that up. Here, the knowledge side.',
        board: {
          title: 'Rationalism vs. empiricism',
          lines: [
            'Rationalists (Descartes): reason alone gives key truths',
            'Empiricists (Locke, Hume): all ideas come from experience',
            'Locke: the mind starts as blank paper',
            'Both want certainty; they differ on its source',
          ],
        },
      },
      { say: 'Locke’s empiricism pushed forward in Scotland. David Hume (1711–1776) followed it all the way, and what he found was uncomfortable.' },
      { say: 'Hume sorted what we know into two kinds: relations of ideas, like “all bachelors are unmarried,” and matters of fact, like “the sun rises each day.”' },
      {
        lab: {
          title: 'Hume’s billiard balls at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has a billiard table. Hume used this very example to ask what we really see when one thing causes another.',
          steps: [
            {
              do: 'Roll the white ball into the red one',
              see: 'The white ball touches the red. The red moves off. It looks like the white ball made it happen.',
            },
            {
              do: 'Describe only what you actually saw',
              ask: 'Which description sticks to what you saw, with no extra claims?',
              replies: [
                'The white ball hit; then the red one moved',
                'The white ball forced the red one to move',
                'The red one had to move',
              ],
              right: 0,
              why: 'We see one event, then another. The words “forced” and “had to” add a link we never saw. Hume asked where that link comes from.',
            },
            {
              do: 'Repeat it a hundred times',
              see: 'Every time the white ball hits, the red moves. We get used to the pattern, and we start to expect it.',
            },
            {
              do: 'Ask what the expectation rests on',
              ask: 'Hume’s answer: our belief that the future will match the past rests on…',
              replies: ['Habit, since the past cannot prove the future', 'A proof from logic', 'Something we observe directly'],
              right: 0,
              why: 'No logical proof says the future must match the past, and no observation could show it without assuming it. Hume said habit drives us. That is the problem of induction.',
            },
          ],
          record: 'In your own words: what is something you expect to happen only because it always has?',
          after: 'Hume did not tell anyone to stop using science. He showed that its deepest assumption is not proved by reason.',
        },
      },
      {
        say: 'Here is the puzzle in numbered form. Copy it, because Kant will answer it next time.',
        board: {
          title: 'Hume’s problem of induction',
          lines: [
            'We expect the future to resemble the past',
            'Logic cannot prove it; experience assumes it',
            'Cause: we see one thing then another, never the “link”',
            'Belief in cause comes from habit',
            'The result: a limit on what reason can establish',
          ],
        },
      },
      {
        check: {
          ask: 'A bakery has sold fresh bread every morning for ten years. According to Hume, what does this show about tomorrow?',
          replies: [
            'It proves tomorrow’s bread will be fresh',
            'Nothing is guaranteed, though we naturally expect it from habit',
            'It makes tomorrow’s bread impossible',
            'Bread is a relation of ideas',
          ],
          right: 1,
          why: 'Past regularity is why we expect fresh bread, but no argument guarantees it. Hume’s lesson is that expectation is natural but not proven.',
        },
      },
      {
        solve: {
          title: 'Name Hume’s problem',
          prompt: 'Hume asked how past experience can justify belief about the future: that the sun will rise tomorrow because it always has. What is the name of this problem? (One word.)',
          answer: 'induction',
          accept: ['the problem of induction', 'problem of induction'],
          hints: [
            'It is reasoning from many observed cases to a general rule or to the unobserved.',
            'PHIL 201 gave the same word to arguments that are strong or weak rather than valid.',
          ],
          solution: 'Induction. The problem of induction: reasoning from observed cases to unobserved ones assumes nature is uniform, and that assumption cannot itself be proved by logic or experience without going in a circle.',
          after: 'Good. This problem is still alive. Scientists and statisticians argue about it today.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do Descartes and Locke disagree about where knowledge comes from?',
          look: ['reason', 'experience', 'innate', 'blank', 'senses'],
          model: 'Descartes, a rationalist, thinks reason can reach key truths by itself, like the certainty of “I think.” Locke, an empiricist, thinks the mind starts blank and all our ideas come from experience through the senses and reflection.',
        },
      },
      { say: 'Hume woke a German professor up. Next time: Kant’s answer, then three thinkers who took philosophy in new directions.' },
    ],
    recap: [
      'Descartes doubted all he could and found one certainty, “I think, therefore I am”; he also held that mind and body are different kinds of thing.',
      'Locke, an empiricist, said the mind starts blank and all ideas come from experience. Descartes was a rationalist.',
      'Hume showed that we never observe cause itself, and that belief in the future matching the past rests on habit: the problem of induction.',
    ],
    words: [
      { term: 'cogito', means: 'Descartes’s “I think, therefore I am”: the one belief he could not doubt' },
      { term: 'dualism', means: 'the view that mind and body are two different kinds of thing' },
      { term: 'rationalism', means: 'the view that reason is the main source of knowledge' },
      { term: 'empiricism', means: 'the view that all knowledge comes from experience' },
      { term: 'induction', means: 'reasoning from observed cases to a general rule or to the unobserved' },
      { term: 'tabula rasa', means: 'Latin for “blank slate”: the idea that the mind starts with no built-in ideas' },
    ],
    homework: {
      deed: 'Test Hume: list five things you expect only from habit',
      how: 'On paper, list five things you expect tomorrow only because they have always happened (the sun, the bus, your phone working). For each, write what would count as a real proof. Then pick one and say how you would act if you doubted it.',
      link: 'https://plato.stanford.edu/entries/hume/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil202-4',
    title: 'Kant, Hegel, Mill and Nietzsche',
    minutes: 14,
    goals: [
      'Describe Kant’s answer to Hume and what he meant by phenomena and noumena',
      'State Mill’s harm principle and Hegel’s and Nietzsche’s main ideas',
      'Trace how each of these thinkers answered an earlier one',
    ],
    steps: [
      {
        say: 'Last time ended with Hume’s problem. Today: how Kant answered it, and how three later thinkers pushed philosophy into the modern world.',
        board: {
          title: 'PHIL 202 · Lesson 4: The Nineteenth Century',
          lines: [
            'Kant (1724–1804): the mind shapes experience',
            'Hegel (1770–1831): ideas develop through history',
            'Mill (1806–1873): freedom and the harm principle',
            'Nietzsche (1844–1900): where do our values come from?',
          ],
        },
      },
      { say: 'Immanuel Kant lived in Königsberg and, the story goes, kept such a regular routine that neighbors set their clocks by his walks.' },
      { say: 'He said Hume “interrupted my dogmatic slumber.” Hume had shown that cause and effect are not seen. If so, can science be certain at all?' },
      { say: 'Kant’s answer was a turn. Do not ask how the mind can match the world. Ask how the mind builds the world we experience.' },
      {
        say: 'He held that the mind brings its own structure to experience: space, time and categories like cause. That is why we always find cause in the world.',
        board: {
          title: 'Kant’s answer to Hume (1781)',
          lines: [
            'Experience needs the senses and the mind’s own concepts',
            'Space, time and cause are how the mind organizes things',
            'So every possible experience will have causes in it',
            'Thoughts without content are empty;',
            'intuitions without concepts are blind',
          ],
        },
      },
      { say: 'The price: we know things as they appear to us, phenomena, not as they are in themselves, noumena. Kant thought reason cannot cross that line.' },
      {
        check: {
          ask: 'How does Kant answer Hume’s doubt about cause and effect?',
          replies: [
            'Hume is right, so science is baseless',
            'Cause is a way the mind organizes experience, so all experience will fit it',
            'Cause is something we see directly',
            'Cause is just a word',
          ],
          right: 1,
          why: 'Kant says cause is built into how we experience anything. Science works on appearances because the mind shapes them that way, so it is not baseless.',
        },
      },
      { say: 'Georg Hegel (1770–1831) made Kant’s idea historical. Ideas and societies change over time, each stage growing out of the conflicts of the last.' },
      { say: 'Hegel’s “dialectic” is often taught as thesis, antithesis, synthesis. He hardly used those words, but progress through conflict is his idea.' },
      {
        check: {
          ask: 'Which sentence best matches Hegel’s view of history?',
          replies: [
            'Ideas stay fixed, and only people change',
            'Ideas and societies develop, each stage growing out of the conflicts of the one before',
            'History repeats exactly',
            'History has no pattern at all',
          ],
          right: 1,
          why: 'Hegel saw conflict as the engine: a stage produces tensions, and the next stage resolves them while keeping something of the old.',
        },
      },
      { say: 'His influence is huge. Karl Marx started as a Hegelian and turned the dialectic toward economics. We are not covering Marx here; just note the link.' },
      {
        say: 'John Stuart Mill, an Englishman, wrote On Liberty in 1859. It makes one of the most famous rules in politics.',
        board: {
          title: 'Mill’s harm principle',
          lines: [
            'Society may limit your freedom only to prevent harm to others',
            'Your own good is not enough reason to force you',
            'Free speech: even a false view can sharpen the truth',
            'Allow “experiments in living”',
          ],
        },
      },
      {
        lab: {
          title: 'Does the harm principle apply?',
          at: 1,
          intro: 'Come to the round table. Jun has three cases on cards. Decide for each whether Mill’s harm principle would let the state step in.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A man rides a motorcycle without a helmet on an empty back road, risking only himself. Can the state ban it, on Mill’s principle?',
              replies: ['Not on that ground, since the risk is his own', 'Yes, to protect him from himself', 'Only if he is rich'],
              right: 0,
              why: 'Mill rejects paternalism: harm to oneself is not enough. (Real debates add costs to others, such as hospital bills; Mill’s defenders and critics argue over that.)',
            },
            {
              do: 'Read card two',
              ask: 'A factory dumps poison in a river that a town drinks from. Does the principle allow a ban?',
              replies: ['No, it is private business', 'Yes, it harms others', 'Only if the town votes'],
              right: 1,
              why: 'Harm to other people is exactly what the principle allows the state to prevent. Mill’s rule is no libertarian blank check.',
            },
            {
              do: 'Read card three',
              see: 'A speaker voices an opinion many find offensive, but no one is physically hurt. Mill argues that giving offense is not the kind of harm that justifies silencing an opinion. Inciting immediate violence is different.',
            },
          ],
          record: 'In your own words: is there a law you think fails Mill’s test? Why?',
          after: 'Notice the hard part is deciding what counts as harm. Mill gave a principle, not an answer to every case.',
        },
      },
      { say: 'Friedrich Nietzsche (1844–1900) asked the most unsettling question of all. Where do our values come from, and are they still alive?' },
      {
        say: 'When he wrote “God is dead,” he did not cheer. He meant belief in God no longer held up Europe’s values. He feared nihilism: nothing matters.',
        board: {
          title: 'Nietzsche',
          lines: [
            '“God is dead”: old beliefs no longer hold up our values',
            'Genealogy: ask where our morals came from',
            'Perspectivism: every view is from somewhere',
            'Challenge: create values you can live by',
          ],
        },
      },
      {
        code: {
          title: 'Kant answers Hume',
          kind: 'write',
          prompt: 'In your own words, explain Hume’s problem about cause and Kant’s answer to it. Say in one sentence whether you think Kant’s answer works.',
          starter: 'Hume doubted cause and effect.',
          tests: [
            { name: 'At least 70 words', words: [70, null] },
            { name: 'Mentions Hume’s point that cause is not observed or rests on habit', uses: '\\b(habit|custom|observ\\w*|see|seen|saw|expect\\w*)\\b', flags: 'i' },
            { name: 'Mentions Kant’s answer: the mind shapes experience', uses: '\\b(mind|categor|organiz|structure|shape)\\w*', flags: 'i' },
            { name: 'Mentions cause', uses: '\\b(cause|causal|causation)\\b', flags: 'i' },
            { name: 'Gives your own verdict', uses: '\\b(I think|I believe|I find|I agree|I disagree|I am (not )?(persuaded|convinced)|I.m (not )?(persuaded|convinced)|I do not think|I don.t think|in my (view|opinion)|to my mind|personally)\\b', flags: 'i' },
          ],
          hints: [
            'Start with Hume: we see one event follow another, but never the link.',
            'Then give Kant’s turn: the mind itself organizes experience in terms of cause.',
            'End with “I think …” and one reason.',
          ],
          solution: 'Hume argued that we never observe a cause itself. We see one event follow another, and our belief that one makes the other happen comes from habit. Kant replied that cause is one of the ways the mind organizes everything we experience. So every possible experience will contain causes, and science is secure about appearances. I think the answer works for the world as we experience it, but it costs us knowledge of things as they are in themselves.',
          review: 'Look for a fair account of Hume (not observed, habit), Kant (the mind supplies cause, appearances vs. things in themselves), and a verdict with a reason.',
          after: 'You just explained two of the hardest thinkers in the course in a paragraph. That is the skill.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says Nietzsche’s “God is dead” was a victory cry. How would you correct her?',
          look: ['danger', 'nihilism', 'values', 'foundation', 'meaning'],
          model: 'Nietzsche was not celebrating. He saw that the old foundations for Europe’s values were fading, which brought freedom but also the danger of nihilism. His task was to ask what could replace them.',
        },
      },
      { say: 'That is the end of the walk. Keep the chain in mind: each of these thinkers was answering the one before.' },
    ],
    recap: [
      'Kant answered Hume: the mind brings space, time and cause to experience, so we know phenomena (appearances), not noumena (things in themselves).',
      'Hegel saw ideas and societies developing through conflict over history; Mill argued the state may limit liberty only to prevent harm to others.',
      'Nietzsche asked where our values come from and warned that “God is dead” could lead to nihilism, so we must create values.',
    ],
    words: [
      { term: 'phenomena', means: 'for Kant, things as they appear to us in experience' },
      { term: 'noumena', means: 'for Kant, things as they are in themselves, beyond our knowledge' },
      { term: 'dialectic', means: 'Hegel’s process of ideas developing through conflict and resolution' },
      { term: 'harm principle', means: 'Mill’s rule that liberty may be limited only to prevent harm to others' },
      { term: 'paternalism', means: 'limiting someone’s freedom for their own good' },
      { term: 'nihilism', means: 'the view that life and values have no meaning' },
      { term: 'perspectivism', means: 'Nietzsche’s idea that every view of the world comes from some point of view' },
    ],
    homework: {
      deed: 'Apply Mill’s harm principle to one real law and write a paragraph',
      how: 'Pick a real law (a seat belt rule, a speech limit, a drug ban). In one paragraph say whom it protects, whether it prevents harm to others, and whether Mill would allow it. Say what you think and why.',
      link: 'https://plato.stanford.edu/entries/kant/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A teacher keeps answering a student’s definition of “fairness” with a new case it fails to cover, until the student improves it. What is she doing?',
    replies: [
      'The Socratic method',
      'Plato’s cave',
      'Anselm’s argument',
      'Ockham’s razor',
    ],
    right: 0,
    why: 'Testing a definition against cases and revising it is Socrates’s method. The cave is Plato’s picture of education, and the razor prefers simpler explanations.',
  },
  {
    ask: 'Plato and Aristotle both say that a thing has a form. Where do they disagree?',
    replies: [
      'Whether forms are good',
      'Whether forms are used in science',
      'Whether the form exists apart from things or in them',
      'Whether Athens had a school',
    ],
    right: 2,
    why: 'Plato placed the Forms in a separate realm; Aristotle held that form exists in the things themselves, so we study the things.',
  },
  {
    ask: 'In Plato’s cave, a freed prisoner returns to tell the others what he saw. How do they react?',
    replies: [
      'They thank him and follow',
      'They laugh at him and say the trip harmed him',
      'They are unable to hear',
      'They ask him to lead the city',
    ],
    right: 1,
    why: 'Plato says the prisoners would mock him, resist, and even kill him if they could. Readers hear Socrates’s fate in it.',
  },
  {
    ask: 'Augustine said evil is not a thing God made. What did he say it is?',
    replies: [
      'A punishment for knowledge',
      'An illusion',
      'A second creator’s work',
      'A lack of good, arising from the misuse of free will',
    ],
    right: 3,
    why: 'Augustine called evil a privation, a lack of good, and tied moral evil to the misuse of free will.',
  },
  {
    ask: 'Why did Aristotle’s writings matter so much for medieval thinkers?',
    replies: [
      'They were translated and carried forward, giving thinkers of three faiths a system to build on',
      'They had been lost and were never found',
      'They were banned from all scholarship',
      'They were written in the Middle Ages',
    ],
    right: 0,
    why: 'Greek texts were translated into Arabic and later Latin; commentators like Ibn Rushd and Aquinas built on Aristotle’s system.',
  },
  {
    ask: 'Anselm argued that God, defined as the greatest thinkable being, must exist in reality. What was Gaunilo’s objection?',
    replies: [
      'That God is not thinkable',
      'That Anselm was a heretic',
      'That the same reasoning would prove a perfect island exists',
      'That reality is an illusion',
    ],
    right: 2,
    why: 'Gaunilo said the form of the argument proves too much: if it works for God it seems to work for a perfect island.',
  },
  {
    ask: 'Why can’t the evil demon take away Descartes’s certainty that he exists?',
    replies: [
      'Because demons are not real',
      'Because even to be deceived he must be thinking, so he exists',
      'Because his senses are reliable',
      'Because God appears',
    ],
    right: 1,
    why: 'Being deceived requires someone to be deceived. The cogito survives even the strongest doubt.',
  },
  {
    ask: 'Which pair is correctly matched?',
    replies: [
      'Descartes, empiricism; Locke, rationalism',
      'Hume, rationalism; Kant, empiricism',
      'Locke, rationalism; Hume, rationalism',
      'Descartes, rationalism; Locke, empiricism',
    ],
    right: 3,
    why: 'Descartes is the classic rationalist (reason as the key source), and Locke the classic empiricist (the mind starts blank).',
  },
  {
    ask: 'The sun has risen every day of your life, so you say it will rise tomorrow. Hume’s point is that…',
    replies: [
      'Your expectation rests on habit, and no proof backs the step from past to future',
      'Past sunrises prove tomorrow’s by logic',
      'The sun will not rise',
      'The sun is a relation of ideas',
    ],
    right: 0,
    why: 'Inferring the future from the past assumes nature stays uniform. Neither logic nor experience can prove it without circularity: the problem of induction.',
  },
  {
    ask: 'A city bans motorcycle riding without helmets, only to protect the riders. Mill’s harm principle says…',
    replies: [
      'Society may force people to do what is good for them',
      'Only a king may decide',
      'Harm to oneself alone is not enough to justify forcing someone',
      'Helmet laws are always good',
    ],
    right: 2,
    why: 'Mill opposed paternalism: the state may limit liberty to prevent harm to others, not just harm to oneself. (Whether helmet laws also protect others is the live debate.)',
  },
];
