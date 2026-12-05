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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phil202-5',
    title: 'Reading a Primary Text Closely',
    minutes: 12,
    goals: [
      'Find the question, the claim and the key terms in a short primary passage',
      'Avoid the two big reading mistakes: modern meanings and reading for what you already believe',
      'Check your own reading before you trust it',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Until now you met the thinkers. From here on you do what they did: read the words yourself and work with them.',
        board: {
          title: 'PHIL 202 · Lesson 5: Close Reading',
          lines: [
            'Find the question the author is answering',
            'Find the claim, in your own words',
            'Mark the key terms and the reasons',
            'Ask who the author is arguing against',
          ],
        },
      },
      { say: 'A primary text is the thinker’s own words. A summary is somebody else’s account of them. Summaries are useful, but they cannot be wrong for you.' },
      { say: 'Read a primary passage in three passes. First, read straight through without a pen, just for the gist. Do not stop to look things up.' },
      { say: 'Second pass, pen in hand. Underline the claim, circle the key terms, and put a question mark by anything that surprised you.' },
      {
        say: 'Third pass: close the book and say in one sentence what the passage says. If you cannot, you have not read it yet. That is normal.',
        board: {
          title: 'Three passes',
          lines: [
            '1. Gist: read straight through',
            '2. Mark: claim, key terms, reasons, surprises',
            '3. Say it: one sentence, book closed',
            'Then check your sentence against the text',
          ],
        },
      },
      {
        say: 'A worked case. John Locke, 1689. He asks where our ideas come from, and he answers with a picture. Here it is, shortened.',
        board: {
          title: 'Locke, Essay, Book II',
          lines: [
            '“Let us then suppose the mind to be, as we say,',
            ' white paper, void of all characters, without any ideas:',
            ' How comes it to be furnished? …',
            ' To this I answer, in one word, From experience.”',
          ],
        },
      },
      { say: 'Question: where do our ideas come from? Claim: all of them come from experience.' },
      { say: 'Key term: white paper, a picture of the mind before experience writes on it.' },
      { say: 'Who is Locke arguing against? Thinkers who held that some ideas are born in us, that every mind knows basic truths from the start.' },
      { say: 'Locke says no. Notice that you only see this because you asked who the author is answering. Always ask it.' },
      {
        check: {
          ask: 'Which sentence states the question Locke is answering in this passage?',
          replies: [
            'Is God real?',
            'What should a government do?',
            'How does the mind come to have any ideas at all?',
            'Why is paper white?',
          ],
          right: 2,
          why: 'He asks how the empty mind “comes to be furnished.” The white paper is his picture of the answer, not the question itself.',
        },
      },
      {
        say: 'Now the traps. The first is reading an old word in its modern sense. For Locke an “idea” is anything the mind is aware of: a color, a pain, a thought.',
        board: {
          title: 'Mistakes that wreck a reading',
          lines: [
            'Skimming for one quotable line',
            'Reading an old word in its modern sense',
            'Ignoring who the author argues against',
            'Reading in what you already believe',
          ],
        },
      },
      {
        check: {
          ask: 'A student reads Locke’s “ideas” as “bright plans and inventions” and gets confused. What is the best fix?',
          replies: [
            'Skip the passage',
            'Look up how the author uses the word, then reread with that sense',
            'Assume Locke was careless',
            'Decide the passage is about business',
          ],
          right: 1,
          why: 'Key words often shift their meaning over centuries. Check how the author uses the term, usually in the text or in a good reference, and then reread.',
        },
      },
      {
        solve: {
          title: 'Locke’s one word',
          prompt: 'In the passage, Locke says the mind comes to be furnished with ideas “in one word” from what? (One word.)',
          answer: 'experience',
          accept: ['Experience'],
          hints: [
            'Look at the last line on the board.',
            'It is what he says writes on the white paper, and it starts with an e.',
          ],
          solution: 'Experience. Locke’s answer to where ideas come from is “from experience,” through the senses and through reflecting on the mind’s own workings.',
          after: 'Good. One word, and it started a whole school of thought: empiricism.',
        },
      },
      {
        say: 'A second case, shorter and sharper. David Hume wrote that reason is, and ought only to be, the slave of the passions.',
        board: {
          title: 'Hume, Treatise, Book II',
          lines: [
            '“Reason is, and ought only to be,',
            ' the slave of the passions.”',
            'Not: be irrational',
            'Claim: reason alone cannot make us act;',
            'it serves what we already want',
          ],
        },
      },
      {
        check: {
          ask: 'What is Hume claiming in that sentence?',
          replies: [
            'People should ignore reason',
            'Passions are always wrong',
            'Reason is useless for science',
            'Reason can find means to our goals, but wants are what move us',
          ],
          right: 3,
          why: 'Hume says reasoning helps us get what we want but does not itself supply the wanting. He is not telling anyone to be irrational.',
        },
      },
      {
        code: {
          title: 'Close-read Mill',
          kind: 'write',
          prompt: 'Read this sentence from Mill’s On Liberty (1859): “The only purpose for which power can be rightfully exercised over any member of a civilized community, against his will, is to prevent harm to others.” In four to six sentences, give the question it answers, its claim in your words, and one key term and what it rules out.',
          starter: 'Mill says power is bad.',
          tests: [
            { name: '45 to 140 words', words: [45, 140] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the question it answers', uses: '\\b(question|asks?|answers?)\\b', flags: 'i' },
            { name: 'Talks about harm to others', uses: '\\bharm\\b', flags: 'i' },
            { name: 'Picks out a key term (power, force or liberty)', uses: '\\b(power|force|coerc\\w*|liberty|freedom)\\b', flags: 'i' },
            { name: 'Says what the claim rules out (own good)', uses: '\\b(own good|himself|paternal\\w*|for his own|only to protect)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question: when may society force someone to do or not do something?',
            'Say the claim plainly: only to stop harm to other people.',
            'Name “power” as the key term and say what it rules out: forcing a person for his own good alone.',
          ],
          solution: 'The question is when society may rightly use power or force against a person who does not agree. Mill’s claim is that the only good reason is to prevent harm to others. The key term is power: it covers laws and also social pressure. This rules out using power on someone only for his own good, even if he is making a mistake. He may be advised, argued with or avoided, but not forced. The sentence is short, and it changed how liberal societies argue about freedom.',
          review: 'The professor looks for: the question stated, the claim in the student’s own words, harm to others named, one key term, and what is excluded.',
          after: 'That is a close reading: question, claim, key term, what it rules out. Four moves, and you can do them on any page.',
        },
      },
      {
        note: {
          prompt: 'Think of something you read this month, a contract, a news story or a textbook page. What was its question, and what was its claim?',
          example: 'Question: can I cancel my gym membership? Claim: only with 30 days’ written notice.',
        },
      },
      { pause: PAUSE },
      { say: 'Last check on your own work: could you explain it to a friend in two sentences, and are your quotations word for word? If so, your reading will hold.' },
    ],
    recap: [
      'Read in three passes: gist, mark, then say it in one sentence with the book closed.',
      'Find the question, the claim, the key terms and who the author argues against.',
      'Old words change meaning: check how the author uses a term before you judge.',
    ],
    words: [
      { term: 'primary text', means: 'the thinker’s own writing, as opposed to a summary of it' },
      { term: 'claim', means: 'the main point a passage asks you to accept' },
      { term: 'key term', means: 'a word the argument depends on, which the author may use in a special sense' },
      { term: 'empiricism', means: 'the view that knowledge comes through the senses and experience' },
      { term: 'passions', means: 'in Hume, our desires and feelings, the things that move us to act' },
    ],
    homework: {
      deed: 'Close-read one short passage and write a three-line reading',
      how: '1. Pick a passage of one paragraph or less from a primary text, such as Locke’s Essay Book II chapter 1, or any short page from a philosopher in this class.\n2. Read it three times: gist, then marking, then one sentence with the page closed.\n3. Write three lines: the question, the claim in your own words, and one key term and how the author uses it.\n4. Check each line against the text. Fix any quotation that is not word for word.\n5. Save the page. You will use it in your project.',
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phil202-6',
    title: 'Taking an Argument Apart',
    minutes: 13,
    goals: [
      'Lay a passage out as numbered premises and a conclusion',
      'Mark a missing premise honestly instead of slipping it in',
      'Check a rebuilt argument against the text',
    ],
    steps: [
      {
        say: 'Last time you found a passage’s claim. Today you find its reasons. Philosophers argue, so the skill is to lay the argument out where you can test it.',
        board: {
          title: 'PHIL 202 · Lesson 6: Standard Form',
          lines: [
            'P1. First reason',
            'P2. Second reason',
            'C. Conclusion',
            'Test: if P1 and P2 are true, must C be true?',
          ],
        },
      },
      { say: 'This is the standard form from PHIL 201: numbered premises, then a conclusion. We do not re-teach validity. We use the layout to read the thinkers.' },
      {
        say: 'Start by finding the conclusion. Look for “so,” “therefore,” “thus,” “hence.” Words like “because” and “since” usually mark a premise.',
        board: {
          title: 'Finding the parts',
          lines: [
            'Conclusion words: so, therefore, thus, hence',
            'Premise words: because, since, for',
            'One idea per line, in plain words',
            'Nothing the author did not say',
          ],
        },
      },
      { say: 'Then list the reasons offered for it, in plain words and short sentences. One idea per line, and nothing the author did not say.' },
      {
        say: 'A worked case. Locke argues against innate ideas. If a truth were born in every mind, all would agree to it. Children do not. So it is not innate.',
        board: {
          title: 'Locke against innate ideas',
          lines: [
            'P1. If an idea were innate, everyone would assent to it',
            'P2. Not everyone does (children, many adults)',
            'C. So it is not innate',
          ],
        },
      },
      { say: 'Notice the form: if one thing, then another; but not the other; so not the first. It is a clean pattern, and the conclusion follows.' },
      { say: 'The next job is to ask whether the premises are true. Here a critic could attack P1.' },
      { say: 'Maybe an idea can be innate and still need to be awakened by experience. That is an objection to a premise, and a fair one.' },
      {
        check: {
          ask: 'In Locke’s argument, which line is the conclusion?',
          replies: [
            'Everyone would assent to an innate idea',
            'Children do not assent to such truths',
            'So the idea is not innate',
            'If an idea were innate, it would exist',
          ],
          right: 2,
          why: 'The “So…” line is what the premises are meant to support. The other lines are the two reasons given.',
        },
      },
      {
        solve: {
          title: 'Count the premises',
          prompt: 'Rebuild this in standard form, writing the middle step as its own numbered line: “Knowledge needs certainty. Nothing from the senses is certain, because the senses sometimes deceive. So no knowledge comes from the senses.” How many lines come before the final conclusion?',
          answer: 3,
          unit: 'lines',
          hints: [
            'Put the “So…” line aside as the conclusion.',
            'The “because” part is a premise too, so count every reason given.',
          ],
          solution: 'P1. Knowledge needs certainty. P2. The senses sometimes deceive. P3. So nothing from the senses is certain (a sub-conclusion). C. So no knowledge comes from the senses. Three lines come before the final conclusion, and the middle one works as a premise for it.',
          after: 'Good. One step of the argument is a conclusion on the way to the final one. Spot those and the structure appears.',
        },
      },
      {
        say: 'Now the honest part. Many arguments leave a premise unsaid. When you add one, put it in brackets so no one thinks the author wrote it.',
        board: {
          title: 'Mistakes in rebuilding',
          lines: [
            'Adding a premise without marking it [in brackets]',
            'Making the argument weaker so it is easy to beat',
            'Making it stronger than the author meant',
            'Missing a sub-conclusion in the middle',
          ],
        },
      },
      {
        check: {
          ask: 'Anselm says: God is the greatest thinkable being, so God exists. A student adds “existing is better than not” without comment. What went wrong?',
          replies: [
            'Nothing, that is always fine',
            'She dropped the conclusion',
            'She counted a premise twice',
            'She slipped in a premise without marking it as hers or his',
          ],
          right: 3,
          why: 'Anselm does use that idea, so it belongs in the argument, but when you supply a hidden premise say so with a bracket, so the reader can judge it separately.',
        },
      },
      { say: 'Check your rebuild with two tests. Does every line trace to the text? Would the author say, “yes, that is my argument”?' },
      {
        code: {
          title: 'Rebuild Mill’s dilemma',
          kind: 'write',
          prompt: 'Mill argued that silencing an opinion is a loss whether it is true or false. (He also treats opinions that are partly true; leave that case out here.) If true, we lose a truth. If false, we lose the clearer view of truth that comes from facing error. Lay it out in numbered lines ending with a conclusion.',
          starter: 'Mill likes free speech.',
          tests: [
            { name: 'At least three numbered lines', count: '^\\s*\\d[.)]', min: 3, flags: 'm' },
            { name: '40 to 140 words', words: [40, 140] },
            { name: 'Covers the true-opinion case', uses: '\\btrue\\b', flags: 'i' },
            { name: 'Covers the false-opinion case', uses: '\\b(false|wrong|error)\\b', flags: 'i' },
            { name: 'Ends in a conclusion line', uses: '\\b(therefore|so|thus|conclusion|hence)\\b', flags: 'i' },
          ],
          hints: [
            'Line 1: if the silenced opinion is true, society loses a truth.',
            'Line 2: if it is false, society loses the clearer view of truth that comes from facing error.',
            'Line 3 starts with “Therefore”: either way, silencing it is a loss.',
          ],
          solution: '1. A silenced opinion is either true or false.\n2. If it is true, silencing it takes a truth away from society.\n3. If it is false, silencing it takes away the clearer view of truth that comes from meeting error.\n4. Therefore silencing an opinion is a loss either way.',
          review: 'The professor looks for: numbered lines, both cases, and a conclusion that follows from them.',
          after: 'Clean. You can now argue with it fairly, because you can say exactly which line you doubt.',
        },
      },
      {
        note: {
          prompt: 'Pick an argument you heard this week, in the news or from a friend. Write it in two premises and a conclusion.',
          example: 'P1. The bus is late again. P2. Late buses mean it is cheaper to drive. C. I should drive.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we take the next step: you have the argument laid out, and now you learn to answer it fairly.' },
      { say: 'One habit before you go. When someone argues with you this week, lay their point out in premises and a conclusion. It slows you down in a good way.' },
    ],
    recap: [
      'Find the conclusion first, then list the reasons in short numbered lines.',
      'Mark any premise you supply in brackets so it is clearly yours.',
      'Check a rebuild against the text: would the author say, “yes, that is my argument”?',
    ],
    words: [
      { term: 'premise', means: 'a reason offered in support of a conclusion' },
      { term: 'conclusion', means: 'the claim the premises are meant to support' },
      { term: 'standard form', means: 'an argument written as numbered premises followed by a conclusion' },
      { term: 'sub-conclusion', means: 'a claim that is concluded from earlier premises and then used as a premise' },
      { term: 'dilemma', means: 'an argument that shows two cases both lead to the same result' },
    ],
    homework: {
      deed: 'Rebuild one argument from a primary text in numbered form',
      how: '1. Choose a short argument from Locke, Hume, Kant or Mill. The Stanford Encyclopedia entry on the thinker is a good place to find one.\n2. Find the conclusion by looking for “so,” “therefore” or “thus.”\n3. Write the reasons as numbered lines, one idea each. Put any premise you added in brackets.\n4. Read only your lines aloud and ask: would the author say, “yes, that is my argument”? Fix what fails.\n5. Save the page for your project.',
      link: 'https://plato.stanford.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phil202-7',
    title: 'Objections, Replies and Fair Play',
    minutes: 12,
    goals: [
      'State an objection that hits a real premise, not a straw man',
      'Write the best reply the thinker could give',
      'Say where you stand and why, in one clear verdict',
    ],
    steps: [
      {
        say: 'You can now lay an argument out. Today you answer it. That is how this whole history works: each thinker objects to the one before.',
        board: {
          title: 'PHIL 202 · Lesson 7: Fair Play',
          lines: [
            '1. State the view fairly, at its best',
            '2. Raise an objection to a premise or a step',
            '3. Give the reply its defender would make',
            '4. Say where you stand, and why',
          ],
        },
      },
      { say: 'The first rule is charity. State the view so well that its defender would say, “thanks, that is what I meant.” Then you may object.' },
      { say: 'The opposite is the straw man: you shrink the view into something silly and knock that down. It feels like winning and it teaches no one anything.' },
      {
        say: 'There are three honest ways to object. Each aims at a different spot in the argument you laid out last time.',
        board: {
          title: 'Three kinds of objection',
          lines: [
            'Attack a premise: “P1 is not true, because…”',
            'Attack the step: “even if true, C does not follow”',
            'Counterexample: a case where the claim fails',
          ],
        },
      },
      {
        say: 'A worked case. Locke said nothing is in the mind that did not come through experience. Leibniz answered: nothing, except the intellect itself.',
        board: {
          title: 'Leibniz answers Locke',
          lines: [
            'Locke: no idea is in the mind before experience',
            'Leibniz: “Nothing is in the intellect',
            ' that was not first in the senses —',
            ' except the intellect itself.”',
          ],
        },
      },
      { say: 'A quick test of fairness: would the thinker’s own students nod at your summary? If they would wince, rewrite it before you object.' },
      { say: 'Notice what Leibniz did. He did not call Locke foolish. He found one spot, the mind’s own powers, where the claim might fail, and aimed there.' },
      {
        say: 'Replies come in kinds too, and it helps to name which one you are making.',
        board: {
          title: 'Kinds of reply',
          lines: [
            'Accept and refine: “fair point, so I narrow my claim”',
            'Deny a premise: “that premise is still true because…”',
            'Show it misses: “the objection aims at something else”',
          ],
        },
      },
      { say: 'Locke’s defender can reply: the mind’s powers to sense and reflect are not ideas, so my claim stands. Leibniz can say powers need explaining too.' },
      {
        check: {
          ask: 'Which is a fair objection to Locke’s blank-slate claim?',
          replies: [
            'Locke was a bad writer',
            'Babies cannot read, so he is wrong',
            'The mind seems to have built-in powers, like reasoning, that experience does not give',
            'Nobody believes in paper',
          ],
          right: 2,
          why: 'A fair objection aims at what Locke actually claims and points to a real case. The others attack the writer or distort the claim.',
        },
      },
      {
        solve: {
          title: 'What Leibniz excepted',
          prompt: 'In Leibniz’s reply, “nothing is in the intellect that was not first in the senses” except what? (One word.)',
          answer: 'intellect',
          accept: ['the intellect', 'intellect itself', 'the intellect itself'],
          hints: [
            'It is named twice in the sentence.',
            'It is the mind’s own power of understanding.',
          ],
          solution: 'The intellect itself. Leibniz grants that ideas arrive through the senses but says the mind’s own powers of understanding do not.',
          after: 'Right. One small exception, and a whole debate about the mind’s own contribution opens.',
        },
      },
      {
        check: {
          ask: 'A student says, “Hume claims we can’t know anything, so he’s obviously wrong.” What is the mistake?',
          replies: [
            'It is a fair objection',
            'It is a straw man: Hume made a narrower point about causes and induction',
            'It attacks a premise',
            'It supports Hume',
          ],
          right: 1,
          why: 'Hume argued that our belief in cause and effect rests on habit, not proof. “We can know nothing” shrinks that into something easy to dismiss.',
        },
      },
      { say: 'An objection may also be partial: “your point holds for this case but not that one.” That is often the strongest and most honest move.' },
      { say: 'A word on tone. Attack the argument, never the person who made it. That is the rule at this table, and in any good meeting at work.' },
      {
        code: {
          title: 'Object, reply, verdict',
          kind: 'write',
          prompt: 'Take Locke’s claim that all ideas come from experience. In one short piece, state an objection, give the reply Locke could make, and say where you stand and why.',
          starter: 'Locke is wrong.',
          tests: [
            { name: '80 to 200 words', words: [80, 200] },
            { name: 'States Locke’s claim', uses: '\\b(Locke)\\b', flags: 'i' },
            { name: 'Gives an objection', uses: '\\b(objection|object|however|but|yet|critic\\w*|Leibniz)\\b', flags: 'i' },
            { name: 'Gives a reply', uses: '\\b(reply|replies|respond\\w*|Locke could|Locke might|Locke would|Locke can)\\b', flags: 'i' },
            { name: 'Says where you stand', uses: '\\b(I think|I believe|I find|I agree|I disagree|I am (not )?(persuaded|convinced)|I.m (not )?(persuaded|convinced)|in my (view|opinion)|to my mind)\\b', flags: 'i' },
          ],
          hints: [
            'Say Locke’s claim in one line first, so your objection has a target.',
            'Point to a real case: instincts, or the mind’s power to reason.',
            'Give Locke’s answer, then end with “I think…” and a reason.',
          ],
          solution: 'Locke claims that all our ideas come from experience, so the mind starts as blank paper. An objection: babies seem to arrive with abilities, such as learning language, that experience alone does not explain. Locke could reply that these are powers, not ideas, and his claim is only about ideas. That reply has force, but I think it leaves a gap. A power that decides which ideas we can form seems to be doing real work, so I am not persuaded that the paper is fully blank. I would still say Locke is right that no particular idea is stamped on us at birth.',
          review: 'The professor looks for: Locke’s claim stated fairly, an objection that hits it, a reply Locke could really give, and a clear verdict with a reason.',
          after: 'That is the shape of a philosophy conversation: fair statement, real objection, honest reply, and a verdict you can defend.',
        },
      },
      {
        note: {
          prompt: 'Think of a time you changed your mind because of a good argument. What was the objection that moved you?',
          example: 'A friend pointed out that my plan assumed I would never be sick, and I rewrote it.',
        },
      },
      { pause: PAUSE },
      { say: 'Changing your mind because of a good argument is not losing. Jun reminds me of that every week, and he is right.' },
    ],
    recap: [
      'State a view charitably first; a straw man teaches no one anything.',
      'Object to a premise, to a step, or with a counterexample, and aim at what the thinker actually said.',
      'Give the reply a defender would make, then say where you stand and why.',
    ],
    words: [
      { term: 'charity', means: 'stating a view in its strongest, fairest form before you object' },
      { term: 'straw man', means: 'a weak distortion of a view that is easy to knock down' },
      { term: 'counterexample', means: 'a case that shows a general claim is false' },
      { term: 'objection', means: 'a reason to doubt a premise or a step in an argument' },
      { term: 'reply', means: 'the answer a defender gives to an objection' },
    ],
    homework: {
      deed: 'Write an objection, a reply and a verdict on one philosopher’s claim',
      how: '1. Pick one claim from a thinker in this class, such as Locke on experience or Mill on liberty.\n2. Write it in one sentence that its defender would accept.\n3. Write one objection that aims at a real premise or gives a real counterexample.\n4. Write the best reply the defender could make.\n5. Finish with one sentence beginning “I think…” and a reason.\n6. Read it aloud once: is anything unfair? Fix it and save it.',
      link: 'https://plato.stanford.edu/entries/locke/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phil202-8',
    title: 'Writing a Short Philosophy Paper',
    minutes: 13,
    goals: [
      'Write a thesis and a roadmap that tell the reader what you will argue',
      'Quote, paraphrase and cite a primary text honestly',
      'Give the paper a shape: claim, support, objection, reply, conclusion',
    ],
    steps: [
      {
        say: 'You can read closely, rebuild an argument and answer it. Now you put it on paper. A short philosophy paper is one argument, clearly told.',
        board: {
          title: 'PHIL 202 · Lesson 8: The Short Paper',
          lines: [
            'Thesis: the one claim you will defend',
            'Roadmap: how the paper will defend it',
            'Body: the argument, an objection, a reply',
            'Conclusion: what follows, in one or two lines',
          ],
        },
      },
      { say: 'The thesis is the most important sentence. It takes a side. “Hume was interesting” is not a thesis. “Hume’s argument shows less than he thinks” is.' },
      {
        say: 'Then the roadmap, one or two sentences that tell the reader the steps. Philosophy papers announce themselves. There is no surprise ending.',
        board: {
          title: 'A thesis and roadmap',
          lines: [
            'Prompt: Does the problem of induction make science irrational?',
            'Thesis: No. It shows science lacks a proof, not a reason.',
            'Roadmap: First I set out Hume’s argument. Then I',
            'give one objection, and reply to it.',
          ],
        },
      },
      { say: 'Notice the thesis answers the question in the prompt directly. If your first sentence does not answer the question, change the sentence.' },
      { say: 'The body does three jobs in order: set out the argument fairly, raise the strongest objection you know, then reply. Your view rides on the reply.' },
      {
        check: {
          ask: 'Which sentence is the best thesis for a paper on Locke’s blank slate?',
          replies: [
            'This paper is about Locke',
            'Locke wrote the Essay in 1689',
            'Locke’s blank slate fails because the mind has built-in powers',
            'Many people have thought about the mind',
          ],
          right: 2,
          why: 'A thesis takes a side that someone could disagree with. The others describe the topic or state a fact.',
        },
      },
      {
        say: 'Each body paragraph makes one point, and its first line says what the point is. A reader should be able to skim the first lines and follow you.',
        board: {
          title: 'A body paragraph',
          lines: [
            'Line 1: the point of this paragraph',
            'Then: the text, quoted or paraphrased, with a citation',
            'Then: what it shows, in your words',
            'Last: link back to your thesis',
          ],
        },
      },
      { say: 'Quick check on sources before we go on: the text itself comes first, and a summary only tells you where to look.' },
      { say: 'Quoting. Use the thinker’s exact words when the wording matters, and keep the quote short. Otherwise paraphrase, and still give credit.' },
      {
        say: 'Citing honestly is the rule that keeps you out of trouble. If an idea or wording is not yours, say whose it is and where it is found.',
        board: {
          title: 'Citing a classic',
          lines: [
            'Plato: Stephanus numbers, e.g. Republic 514a',
            'Aristotle: Bekker numbers, e.g. 1094a',
            'Kant’s first Critique: pages A and B',
            'Others: the section, or the book and chapter',
            'Style (MLA, Chicago): follow your instructor',
          ],
        },
      },
      {
        solve: {
          title: 'The cave’s address',
          prompt: 'Philosophy papers cite Plato by Stephanus numbers rather than by the page of one edition. What is the one-word name of the numbering system?',
          answer: 'Stephanus',
          accept: ['stephanus numbers', 'Stephanus numbers', 'stephanus numbering'],
          hints: [
            'It is named after a sixteenth-century French printer, Henri Estienne, in Latin form.',
            'It starts with S.',
          ],
          solution: 'Stephanus. Henri Estienne’s 1578 edition of Plato gave the page numbers that scholars still cite, so any edition or translation can be checked against the same place.',
          after: 'Good. That little number lets a reader open any translation to the right spot.',
        },
      },
      {
        check: {
          ask: 'You paraphrase a paragraph of Mill closely, in your words, with no mention of him. What is the problem?',
          replies: [
            'None, paraphrase needs no credit',
            'Paraphrase is forbidden',
            'The ideas are his, so it needs credit and a citation',
            'Only direct quotes need credit',
          ],
          right: 2,
          why: 'Changing the wording does not change whose idea it is. A paraphrase still needs to be credited and cited, or it is plagiarism.',
        },
      },
      { say: 'Use a good source to check your reading, never to replace the text. The Stanford Encyclopedia of Philosophy is free and written by specialists.' },
      {
        code: {
          title: 'Thesis and roadmap',
          kind: 'write',
          prompt: 'Prompt: “Does Hume’s problem of induction mean we should stop trusting science?” Write a thesis and roadmap paragraph, in your own words, for a short paper that answers it.',
          starter: 'This paper is about Hume.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Takes a side with a thesis', uses: '\\b(I argue|I will argue|this paper argues|this essay argues|I claim|my thesis|I defend|I will show)\\b', flags: 'i' },
            { name: 'Names Hume and the problem of induction', uses: '\\b(induction|inductive)\\b', flags: 'i' },
            { name: 'Mentions the past and the future', uses: '\\b(past|future|tomorrow|habit|custom)\\b', flags: 'i' },
            { name: 'Gives a roadmap with steps', uses: '\\b(first|second|then|next|finally)\\b', flags: 'i' },
          ],
          hints: [
            'Answer the prompt in your first sentence: yes, no, or “only partly.”',
            'Name the problem: nothing proves the future will resemble the past.',
            'Finish with a roadmap using “First… then…”.',
          ],
          solution: 'I argue that Hume’s problem of induction does not give us a reason to stop trusting science. Hume shows that we cannot prove the future will resemble the past, since any proof would assume it. But a lack of proof is not a lack of reasons: science corrects itself against evidence and keeps working. First, I set out Hume’s argument fairly. Then I give the best objection, that trust without proof is only habit, and reply to it.',
          review: 'The professor looks for: a clear side on the question, the problem named accurately, and a roadmap the paper can follow.',
          after: 'A reader who has this paragraph knows what you will argue and how. That is half the paper.',
        },
      },
      {
        note: {
          prompt: 'Look at something you wrote recently. What was the one point you wanted the reader to take away, and where did you say it?',
          example: 'I wanted the landlord to fix the heater, and I said it in the first line.',
        },
      },
      { pause: PAUSE },
      { say: 'Write plainly: short sentences, terms defined when you first use them, and no big words for their own sake. Clear writing is a sign of clear thinking.' },
      { say: 'End with a short conclusion: what follows from your reply, in a line or two. No new arguments, and no big claims you did not defend.' },
    ],
    recap: [
      'A thesis takes a side, and a roadmap tells the reader the steps.',
      'The body sets out the argument fairly, then an objection, then your reply.',
      'Quote sparingly, paraphrase in your own words, and credit and cite every borrowed idea.',
    ],
    words: [
      { term: 'thesis', means: 'the one claim a paper sets out to defend' },
      { term: 'roadmap', means: 'a sentence or two telling the reader the steps of the paper' },
      { term: 'paraphrase', means: 'putting an author’s idea into your own words, still crediting them' },
      { term: 'plagiarism', means: 'presenting someone else’s words or ideas as your own' },
      { term: 'Stephanus numbers', means: 'the page numbers from a 1578 edition, used to cite Plato in any edition' },
    ],
    homework: {
      deed: 'Write a thesis, roadmap and one cited quotation for a short paper',
      how: '1. Choose a question about a thinker in this class, such as “Is Locke’s blank slate right?”\n2. Write a thesis that takes a side, and a roadmap of two or three steps.\n3. Find one short quotation from the thinker’s text and copy it exactly.\n4. Add its citation: the book, and chapter or section number. Check the style your instructor wants if you have one.\n5. Write one sentence paraphrasing a second passage, with credit.\n6. Save it, ready for the project.',
      link: 'https://owl.purdue.edu/owl/research_and_citation/resources.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phil202-9',
    title: 'The One-Page Memo for a Busy Decision-Maker',
    minutes: 13,
    goals: [
      'Write a one-page memo with the bottom line first',
      'Use a thinker’s principle as a lens on a real decision without pretending it settles the law',
      'Name the risks and the next step, so the reader can act',
    ],
    steps: [
      {
        say: 'Unit three is about the job. People trained in philosophy work in government, law offices, schools, libraries and companies. Here is one real task.',
        board: {
          title: 'PHIL 202 · Lesson 9: The Memo',
          lines: [
            'The case: a library board, a challenged book',
            'The task: one page, written for people with five minutes',
            'The tools: a memo template, a thinker’s principle',
            'The result: a recommendation they can act on',
          ],
        },
      },
      { say: 'The case. You work for a city council member. A resident wants the public library to remove a novel, and the board meets Thursday.' },
      { say: 'Your boss says, “Give me one page: the issue, the options, and what you recommend.” That is a memo, a daily tool of office work.' },
      {
        say: 'The rule of a memo is the bottom line up front. Busy readers may stop after the first lines, so the first lines must carry the answer.',
        board: {
          title: 'A one-page memo',
          lines: [
            'Recommendation: your answer, in one or two sentences',
            'Question: what the board must decide',
            'Options: two or three, with what each costs',
            'Reasoning: the principles and facts behind your pick',
            'Risks and next step: what could go wrong; what to do',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs at the very top of a decision memo?',
          replies: [
            'The history of the library',
            'Your recommendation in a sentence or two',
            'A long list of sources',
            'Your thanks to the staff',
          ],
          right: 1,
          why: 'Put the bottom line first. If the reader stops after three lines, they should still know what you advise.',
        },
      },
      {
        say: 'Now the lens. You studied Mill. In On Liberty he argues that open debate, even about opinions we dislike, serves truth.',
        board: {
          title: 'Mill as a lens',
          lines: [
            'Open debate keeps even true beliefs alive',
            'Harm principle: restrict only to prevent harm to others',
            'Ask: does the book harm others, or only offend?',
            'Offence alone is a weak reason to silence',
          ],
        },
      },
      { say: 'Mill’s harm principle gives you a useful question. Your memo can ask the board whether this complaint is about harm to others or only about offence.' },
      { say: 'Plato goes the other way. In the Republic he wanted guardians to approve the stories children hear. A good memo shows both traditions.' },
      { say: 'A warning from the trade: a principle informs a decision but does not make it. The library has its own policy, and lawyers handle the law.' },
      {
        say: 'Many libraries follow the American Library Association’s Library Bill of Rights. Your memo should first ask what the board’s own policy says.',
        board: {
          title: 'Where the principle fits',
          lines: [
            'First: what does our own policy say?',
            'Then: the lens — Mill on open debate and harm',
            'Weigh it against the concern: what is the real harm?',
            'Legal questions go to the city attorney',
          ],
        },
      },
      {
        check: {
          ask: 'Your memo says, “Mill proves the book must stay.” What is wrong with that sentence?',
          replies: [
            'Mill never wrote about speech',
            'A principle is a lens, not a verdict, and local policy and law also apply',
            'Memos may not mention philosophers',
            'It is too short',
          ],
          right: 1,
          why: 'A philosopher’s principle helps you reason, but it does not replace the board’s policy or legal advice. “Proves” overstates the case.',
        },
      },
      {
        solve: {
          title: 'The first line',
          prompt: 'In the memo, the section that comes first and gives your answer is called the bottom line, or what other one-word name? (One word.)',
          answer: 'recommendation',
          accept: ['Recommendation', 'the recommendation', 'bottom line', 'bluf', 'the bottom line'],
          hints: [
            'It is what you advise the board to do.',
            'It starts with r.',
          ],
          solution: 'The recommendation. Many offices call the habit BLUF, bottom line up front: the answer comes first, and the reasons follow.',
          after: 'Good. That one habit makes you easy to work with.',
        },
      },
      {
        code: {
          title: 'The recommendation and reasons',
          kind: 'write',
          prompt: 'Write the recommendation and reasoning section of the memo: what you advise the board to do with the challenged novel, why, using Mill as a lens, and one risk.',
          starter: 'The board should decide.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'Leads with a recommendation', uses: '\\brecommend\\w*\\b', flags: 'i' },
            { name: 'Uses Mill as a lens', uses: '\\bMill\\b' },
            { name: 'Asks about harm to others', uses: '\\bharm\\b', flags: 'i' },
            { name: 'Names a risk or a concern', uses: '\\b(risk|concern|however|but|could)\\b', flags: 'i' },
          ],
          hints: [
            'Open with “I recommend…” and say what the board should do.',
            'Bring in Mill: open debate, and the difference between harm and offence.',
            'End with one honest risk, such as the resident’s concern for children.',
          ],
          solution: 'I recommend that the board keep the novel on the shelves and offer the resident a formal review under the library’s own materials policy. Using Mill as a lens, open debate serves the community, and the question to ask is whether there is harm to others or only offence. The resident’s concern is real, so the library can point parents to age guides. The main risk is that removal would invite similar requests about other books, and keeping it may anger some residents. The city attorney should confirm the legal side.',
          review: 'The professor looks for: the answer first, Mill used as a lens and not a proof, harm versus offence, and an honest risk.',
          after: 'That is a memo section a council member can use on Thursday morning.',
        },
      },
      {
        note: {
          prompt: 'Think of a decision at your work, school or home that deserved one page. What would your bottom line be?',
          example: 'Bottom line: switch to the cheaper plan; it saves $15 a month with the same coverage.',
        },
      },
      { pause: PAUSE },
      { say: 'Write for the reader’s time. Short paragraphs, plain words, and a heading for each part, so the board member can find the section they want.' },
      { say: 'Before you send it, read it as the resident who complained. Is the memo fair to her concern? A memo that ignores the other side loses trust.' },
      { say: 'Send it as a short email with the memo attached. Two lines: what it is, and when you need a decision. People read short emails.' },
    ],
    recap: [
      'A memo leads with the recommendation, then the question, options, reasoning, risks and next step.',
      'A philosopher’s principle is a lens on a decision, not a verdict that replaces policy or law.',
      'Name the risks honestly, and say what should happen next.',
    ],
    words: [
      { term: 'memo', means: 'a short workplace document that informs a decision-maker' },
      { term: 'bottom line up front', means: 'putting the answer first, with the reasons after' },
      { term: 'harm principle', means: 'Mill’s idea that society may restrict liberty only to prevent harm to others' },
      { term: 'lens', means: 'a way of looking at a case that brings certain questions into focus' },
      { term: 'materials policy', means: 'a library’s written rules for choosing and reviewing its collection' },
    ],
    homework: {
      deed: 'Write a one-page decision memo on a real choice in your life',
      how: '1. Pick a real decision you face, such as a class schedule, a purchase or a plan.\n2. Open a blank document. Write the recommendation first, in one or two sentences.\n3. Add the question, two or three options with what each costs, and your reasoning.\n4. Name one principle or value from this class that bears on it, and say what it does and does not settle.\n5. End with the biggest risk and the next step.\n6. Keep it to one page and save it as a file.',
      link: 'https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/memos/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phil202-10',
    title: 'Leading a Discussion Group',
    minutes: 13,
    goals: [
      'Plan a one-hour discussion of a short primary text',
      'Ask questions that open a conversation instead of ending it',
      'Handle disagreement fairly and include quiet voices',
    ],
    steps: [
      {
        say: 'Philosophy is a conversation, and plenty of jobs ask you to lead one: a tutor, a teaching assistant, a book club host, a trainer, a team lead.',
        board: {
          title: 'PHIL 202 · Lesson 10: The Discussion',
          lines: [
            'The case: a community library hires you for one hour',
            'The text: Plato’s cave, a few pages',
            'The tools: a one-page plan, a question ladder',
            'The result: a plan you email the coordinator',
          ],
        },
      },
      { say: 'The case. A library coordinator asks you to run a reading group on Plato’s cave. Eight adults will come. None has studied philosophy.' },
      { say: 'Your job is not to lecture. It is to help people think out loud about the text. You plan the hour so that they do most of the talking.' },
      {
        say: 'Here is a plan that works, with minutes. Write your plan down before the day, because an hour disappears fast.',
        board: {
          title: 'A sixty-minute plan',
          lines: [
            '5 min  Welcome, ground rules, one-line summary',
            '10 min  Read the passage aloud, a paragraph each',
            '30 min  Discussion, in three rounds of questions',
            '10 min  Pair up: what would you tell the prisoners?',
            '5 min  Last word from each person; thank you',
          ],
        },
      },
      {
        solve: {
          title: 'Check the clock',
          prompt: 'A session is 60 minutes. You plan 5 for the welcome, 10 for reading, 30 for the main talk and 5 for the close. How many minutes are left for a pair activity?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Add the planned minutes first.',
            '5 + 10 + 30 + 5 = 50, so what is left?',
          ],
          solution: '5 + 10 + 30 + 5 = 50 minutes planned. 60 − 50 = 10 minutes for the pair activity.',
          after: 'Good. Always do the arithmetic on paper before the day, and leave a little slack.',
        },
      },
      { say: 'Next, the questions. Use a ladder: what does it say, why do you think so, what would an objector say, and how does it fit your life?' },
      {
        say: 'Closed questions end the talk. Open ones keep it going. Compare them, and aim for the open kind.',
        board: {
          title: 'The question ladder',
          lines: [
            'Clarify: what is happening in this passage?',
            'Reason: why do you read it that way?',
            'Test: what would an objector say?',
            'Apply: where do you see this today?',
            'Avoid: yes/no questions, and questions with a hidden answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is the better one to open the main discussion of the cave?',
          replies: [
            'Is Plato right? Yes or no.',
            'Did Socrates really exist?',
            'What do you think the shadows stand for in your own life?',
            'Who read the cave before today?',
          ],
          right: 2,
          why: 'It is open, invites reasons, and connects the text to people’s lives. The others invite one-word answers or a trivia check.',
        },
      },
      { say: 'Ground rules go up at the start. At this table it is “attack the argument, never the person.” Add: one voice at a time, and no one has to speak.' },
      {
        say: 'Disagreement will come. That is good. Treat it as a gift: ask each side to restate the other’s view first, to the other person’s satisfaction.',
        board: {
          title: 'When people disagree',
          lines: [
            'Say: “Let’s hear both. Can you restate her point?”',
            'Keep the focus on the text and the reasons',
            'Do not push your own view; you are the host',
            'Thank people for disagreeing well',
          ],
        },
      },
      { say: 'Keep your own opinions in your pocket until the end, if you share them at all. Once the host takes a side, people stop thinking and start agreeing.' },
      { say: 'Include quiet people. Try a pair talk before the whole group, or a round where each person says one sentence. Do not call on anyone cold.' },
      {
        check: {
          ask: 'Two members start arguing hotly, and one says, “That is a stupid idea.” What should the host do?',
          replies: [
            'Let it run; they will sort it out',
            'Say the group is over',
            'Ask the speaker to restate the other’s idea, then focus on the reasons',
            'Pick the side you agree with',
          ],
          right: 2,
          why: 'Restating the other side turns a fight into an examination of reasons, and the host stays neutral and fair.',
        },
      },
      { say: 'Access matters too. Bring a printed copy in large print, speak clearly, and check that the seating lets everyone see each other.' },
      {
        code: {
          title: 'Email your plan',
          kind: 'write',
          prompt: 'Write a short email to the coordinator laying out your plan for the hour on Plato’s cave: the minutes, one opening question and one ground rule.',
          starter: 'Hi, here is my plan.',
          tests: [
            { name: '70 to 200 words', words: [70, 200] },
            { name: 'Gives times in minutes (at least three)', count: '\\b\\d+\\s?(min|minutes)\\b', min: 3, flags: 'i' },
            { name: 'Names the text (the cave)', uses: '\\bcave\\b', flags: 'i' },
            { name: 'Includes an opening question', uses: '\\b(question|ask|asks|asking)\\b', flags: 'i' },
            { name: 'Includes a ground rule', uses: '\\b(rule|rules|respect|one voice|attack the argument)\\b', flags: 'i' },
          ],
          hints: [
            'Give a minute count for each part of the hour.',
            'Write one actual opening question, such as what the shadows stand for.',
            'Add a ground rule and end by asking if the plan suits her.',
          ],
          solution: 'Hello Ms. Ortiz, here is my plan for the cave session. We start with 5 minutes of welcome and ground rules, then 10 minutes reading the passage aloud. The main discussion takes 30 minutes in three rounds, opening with this question: what do the shadows stand for in your own life? Then 10 minutes in pairs and 5 minutes for a last word from everyone. My main ground rule is to attack the argument, never the person. I will bring large-print copies. Does this suit the group?',
          review: 'The professor looks for: times that fit an hour, a real open question, a ground rule, and a courteous, clear email.',
          after: 'That email is what a coordinator wants: clear, timed and kind.',
        },
      },
      {
        note: {
          prompt: 'Recall the best group conversation you were part of. What did the leader do that made it work?',
          example: 'She asked us what we thought before saying what she thought.',
        },
      },
      { pause: PAUSE },
      { say: 'After the session, write down what worked and what to change. One line each. That is how a host gets better.' },
    ],
    recap: [
      'Plan the hour on paper with minutes, and do the arithmetic before the day.',
      'Use a question ladder: clarify, reason, test, apply, and avoid yes/no questions.',
      'Handle disagreement by having each side restate the other, and keep the host neutral.',
    ],
    words: [
      { term: 'facilitator', means: 'the person who guides a discussion without dominating it' },
      { term: 'open question', means: 'a question that invites reasons and cannot be answered with one word' },
      { term: 'ground rules', means: 'agreements about how a group talks, set at the start' },
      { term: 'restate', means: 'say another person’s point back in your own words to check it' },
      { term: 'close reading', means: 'reading slowly and carefully, attending to the wording' },
    ],
    homework: {
      deed: 'Plan and test a 15-minute discussion of a short passage with a friend',
      how: '1. Pick a one-page passage, such as the cave in Plato’s Republic, Book VII.\n2. Write a short plan with minutes: welcome, reading, two or three questions from the ladder, a close.\n3. Write one ground rule.\n4. Ask a friend or family member to talk it through for 15 minutes. Do not lecture; ask questions.\n5. Afterward, note two things that worked and one to change.\n6. Save the plan and notes.',
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phil202-11',
    title: 'Writing a Decision Record for a Team',
    minutes: 13,
    goals: [
      'Write a decision record: the context, the options, the choice, the reasons and a review date',
      'Apply three thinkers as lenses on a workplace ethics question',
      'Say honestly when the question belongs to a lawyer or a regulator',
    ],
    steps: [
      {
        say: 'Companies make decisions with ethical edges, and good teams write down why. Today you write a decision record, a short log entry about a hard choice.',
        board: {
          title: 'PHIL 202 · Lesson 11: The Decision Record',
          lines: [
            'The case: a small online shop and a fake countdown',
            'The tools: a decision log, three lenses',
            'The standards: honesty to customers; ask the lawyer',
            'The result: a note your manager can sign off',
          ],
        },
      },
      { say: 'The case. You work at a small online shop. Your manager wants a timer saying “Only 2 left! Order in 10 minutes!” But stock is not short.' },
      { say: 'She says it will lift sales, and she asks what you think. This is not a puzzle from a textbook. It is an ordinary Tuesday.' },
      {
        say: 'Teams keep a decision log so no one has to guess later why a choice was made. Each entry is short and has the same few parts.',
        board: {
          title: 'A decision record',
          lines: [
            'Context: what is going on, and who is affected',
            'Options: two or three, including “do nothing”',
            'Decision: what we chose',
            'Reasons: the facts and principles behind it',
            'Risks and review date: when we will look again',
          ],
        },
      },
      { say: 'Now use your lenses. They are not a formula. They are three honest ways of asking whether a practice is right, drawn from this course.' },
      {
        say: 'Kant asks if you treat people merely as a means. Mill asks about the effects on everyone. Aristotle asks what kind of business this makes you.',
        board: {
          title: 'Three lenses on the timer',
          lines: [
            'Kant: are customers treated merely as a means?',
            'Mill: what are the effects on all affected, over time?',
            'Aristotle: what habits and character does this build?',
            'Hume: do we want this sale, or are we rationalizing?',
          ],
        },
      },
      { say: 'Kant: a fake deadline works only because the customer believes it, so their trust becomes your tool. Mill: sales may rise, but trust could fall.' },
      { say: 'Aristotle: a shop that tricks people becomes a shop of tricksters. And Hume warns that reason often just serves our wants, so check your motives.' },
      {
        check: {
          ask: 'Which lens asks whether the fake timer treats customers merely as a means to a sale?',
          replies: ['Aristotle’s', 'Kant’s', 'Mill’s', 'Hume’s'],
          right: 1,
          why: 'Kant’s formula of humanity: never treat persons merely as a means. A false deadline uses the customer’s trust as a tool for the shop’s ends.',
        },
      },
      { say: 'Now the standards. In the U.S., the Federal Trade Commission treats deceptive practices as illegal and warns about “dark patterns” like fake urgency.' },
      {
        say: 'That is the line you do not cross alone. Say in the record that the company’s lawyer should review the question. You are not giving legal advice.',
        board: {
          title: 'Know your lane',
          lines: [
            'You can: state the ethical concern and the options',
            'You can: point to the lenses and the facts',
            'You cannot: decide what is legal',
            'Write: “Please have counsel review before launch”',
          ],
        },
      },
      {
        check: {
          ask: 'What should your decision record say about legality?',
          replies: [
            'That the practice is certainly legal',
            'That it is certainly illegal',
            'Nothing; legality never matters',
            'That the question should go to the company’s lawyer before launch',
          ],
          right: 3,
          why: 'You can flag a concern, but whether a practice is lawful is for counsel. Saying so is honest and keeps you in your lane.',
        },
      },
      { say: 'Also offer an alternative. A good colleague does not only say no. Real stock levels, or a sale with a true end date, can lift sales honestly.' },
      {
        solve: {
          title: 'Which thinker?',
          prompt: 'Which thinker asks whether the shop’s plan treats customers “merely as a means”? (One word, his surname.)',
          answer: 'Kant',
          accept: ['kant', 'Immanuel Kant', 'immanuel kant'],
          hints: [
            'He wrote the Critique of Pure Reason.',
            'His surname starts with K.',
          ],
          solution: 'Kant. His formula of humanity says to treat persons never merely as a means but also as ends in themselves.',
          after: 'Right. Use the name, so your manager can look it up.',
        },
      },
      {
        code: {
          title: 'The decision record',
          kind: 'write',
          prompt: 'Write the decision-record entry for the fake countdown timer. Include the decision, the reasons using at least one thinker, an honest alternative, and a review date.',
          starter: 'We will use the timer.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'States a decision', uses: '\\b(decision|decided|we will|we chose|we recommend|do not (add|use|launch))\\b', flags: 'i' },
            { name: 'Gives reasons using a thinker', uses: '\\b(Kant|Mill|Aristotle|Hume)\\b' },
            { name: 'Offers an alternative or option', uses: '\\b(option|alternative|instead|real stock|honest)\\b', flags: 'i' },
            { name: 'Sets a review date or time', uses: '\\b(review|revisit|check again|in \\d+ (days|weeks|months)|next (month|quarter))\\b', flags: 'i' },
            { name: 'Sends the legal question to counsel', uses: '\\b(lawyer|counsel|legal)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the decision in one sentence.',
            'Give two reasons, naming Kant or Mill.',
            'Add an honest alternative, a note to ask counsel, and a review date.',
          ],
          solution: 'Decision: we will not add the fake countdown timer. Reasons: Kant would say the timer treats customers merely as a means, since it works only if they believe something false. Mill would add that short sales gains could cost us trust and returns. Alternative: show real stock levels, or run a sale that ends on a stated date. Please have our lawyer review any urgency messages before launch, because deceptive practices can be illegal. We will review the decision in three months against sales and return rates.',
          review: 'The professor looks for: a clear decision, reasons that use at least one thinker properly, an honest alternative, counsel flagged, and a review date.',
          after: 'That is a record a manager can sign and a successor can understand.',
        },
      },
      {
        note: {
          prompt: 'Think of a practice you have seen at work or in an app that made you uneasy. Which lens would you use to explain why?',
          example: 'A subscription that is easy to start and hard to cancel: Kant, it uses me as a means.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep it short and civil. The goal is not to win an argument with your manager. It is to give her what she needs to decide well.' },
    ],
    recap: [
      'A decision record has the context, options, decision, reasons and a review date.',
      'Kant, Mill and Aristotle give three honest questions: means, effects and character.',
      'Flag a legal question for counsel, and offer an honest alternative, not just a no.',
    ],
    words: [
      { term: 'decision record', means: 'a short entry in a team’s log saying what was chosen and why' },
      { term: 'dark pattern', means: 'a design that tricks users, such as fake urgency' },
      { term: 'formula of humanity', means: 'Kant’s rule to treat people never merely as a means, but also as ends' },
      { term: 'rationalizing', means: 'inventing good reasons for what you already wanted to do' },
      { term: 'counsel', means: 'a lawyer who advises an organization' },
    ],
    homework: {
      deed: 'Write a decision record for a real ethical choice, in under 200 words',
      how: '1. Think of a real situation, such as a store policy, a group project or a promise you could keep or break. Do not use a real person’s private details.\n2. Write: context, two or three options including doing nothing, your decision, and the reasons.\n3. Name at least one thinker’s lens (Kant, Mill or Aristotle) and use it in a sentence.\n4. Add a risk and a date to review the decision.\n5. Where the law might matter, write that a lawyer should check.\n6. Save it as a page.',
      link: 'https://www.ftc.gov/business-guidance',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phil202-12',
    title: 'Fact-Checking a Famous Quotation',
    minutes: 12,
    goals: [
      'Trace a quotation to its earliest source',
      'Check a translation and the context before trusting a quote',
      'Report the result to an editor in a short note',
    ],
    steps: [
      {
        say: 'Quotations from philosophers are everywhere: posters, speeches, captions. Many are wrong. Checking them is a real job, and today you do it.',
        board: {
          title: 'PHIL 202 · Lesson 12: The Fact-Check',
          lines: [
            'The case: an editor asks about a famous quote',
            'The tools: Stanford Encyclopedia, Project Gutenberg, a library',
            'The standard: the earliest source, in context',
            'The result: a verdict note for the editor',
          ],
        },
      },
      { say: 'The case. A magazine writer used the line “I disapprove of what you say, but I will defend to the death your right to say it,” credited to Voltaire.' },
      { say: 'Your editor asks, “Did Voltaire say this? Can we print it?” You have an hour, and your answer needs to be clear and sourced.' },
      {
        say: 'The method is the same for any quote. Work backward from the claim to the earliest place it appears, and read it there.',
        board: {
          title: 'The fact-check steps',
          lines: [
            '1. Write down the exact claim and who it is credited to',
            '2. Search for the earliest appearance, not the most shared',
            '3. Read the original: the words, the translation, the context',
            '4. Label it: verified, paraphrase, misattributed, unverified',
          ],
        },
      },
      { say: 'Step two is the hard part. Quote websites repeat each other. A line on a thousand pages may trace to one careless post. Go to books and archives.' },
      { say: 'Good places to look: the Stanford Encyclopedia of Philosophy, Project Gutenberg’s full texts, the Internet Archive, and your library’s databases.' },
      {
        say: 'The trail leads to The Friends of Voltaire (1906), by Evelyn Beatrice Hall, who wrote as S. G. Tallentyre. She gave the line as her own summary.',
        board: {
          title: 'What the trail shows',
          lines: [
            'Claim: Voltaire said it',
            'Earliest source found: Hall, 1906, her own sentence',
            'It sums up his attitude; it is not his quotation',
            'Label: misattributed',
          ],
        },
      },
      { say: 'Notice what a good checker does not do: call Hall a liar, or call the poster’s sentiment false. The sentiment fits Voltaire. Only the credit is wrong.' },
      {
        check: {
          ask: 'You find the line first appears in a 1906 book by Evelyn Beatrice Hall, as her description of Voltaire’s attitude. What label fits?',
          replies: [
            'Verified Voltaire quotation',
            'Misattributed: the words are Hall’s, not Voltaire’s',
            'Verified Hall quotation of Voltaire’s letters',
            'Unverifiable; no source exists',
          ],
          right: 1,
          why: 'The earliest source is her sentence in her own voice, so crediting the words to Voltaire is misattribution, though it fairly sums up how she saw him.',
        },
      },
      {
        solve: {
          title: 'Who wrote it?',
          prompt: 'According to the earliest source, who wrote the sentence that the magazine credited to Voltaire? (Full name or surname.)',
          answer: 'Hall',
          accept: ['hall', 'Evelyn Hall', 'Evelyn Beatrice Hall', 'Beatrice Hall', 'evelyn beatrice hall'],
          hints: [
            'She wrote a book called The Friends of Voltaire.',
            'Her surname is also a word for a big room.',
          ],
          solution: 'Evelyn Beatrice Hall, in The Friends of Voltaire (1906), as her summary of his stand on free speech.',
          after: 'Good. The truth is a little less neat than the poster, and a good checker says so.',
        },
      },
      {
        say: 'Now translations. Most of what you read of the ancients is translated, and translators choose different words. Name the translation you used.',
        board: {
          title: 'Translations and context',
          lines: [
            'Name the translator and edition you checked',
            'Compare a second translation for key words',
            'Read a page before and after the quote',
            'Context can flip a meaning',
          ],
        },
      },
      { say: 'Context is powerful. “What does not kill me makes me stronger” is Nietzsche’s, but in his book it is a short aphorism. Posters treat it as a promise.' },
      {
        check: {
          ask: 'A quote checks out word for word, but the page before it shows the author mocking the view. What should you do?',
          replies: [
            'Print it; the words are right',
            'Flag that the context reverses the meaning and advise against using it plainly',
            'Delete the whole article',
            'Change the words to match your view',
          ],
          right: 1,
          why: 'A quotation can be word-perfect and still mislead. A checker reports the context, not just the wording.',
        },
      },
      { say: 'Ethics of the job: do not invent a source, and do not call a quote fake when you only failed to find it. “Unverified” is an honest label.' },
      {
        code: {
          title: 'The verdict note',
          kind: 'write',
          prompt: 'Write a short note to the editor on the “I disapprove of what you say” quotation: your verdict, the earliest source you found, and what the magazine should print.',
          starter: 'The quote is fine.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Gives a clear verdict label', uses: '\\b(misattribut\\w*|paraphrase|verified|unverified)\\b', flags: 'i' },
            { name: 'Names the earliest source and its date', uses: '\\b(Hall|1906)\\b' },
            { name: 'Mentions Voltaire', uses: '\\bVoltaire\\b' },
            { name: 'Says what to print', uses: '\\b(print|run|use|change|say|credit|attribute)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with your verdict, as a memo does.',
            'Name Hall’s 1906 book as the earliest source you found.',
            'Say what the magazine should print instead, such as “as Hall summarized Voltaire’s view.”',
          ],
          solution: 'Verdict: misattributed. The earliest source I found is Evelyn Beatrice Hall’s The Friends of Voltaire (1906), where she wrote the line as her own summary of Voltaire’s attitude. I found no passage in Voltaire’s own writings with these words. I recommend we not print it as a Voltaire quotation. We can write, “a line often credited to Voltaire, in fact written by his biographer Evelyn Beatrice Hall,” or drop it. I will keep my notes on file in case the writer disagrees.',
          review: 'The professor looks for: a clear label, the earliest source named, honesty about what was and was not found, and a usable suggestion for the editor.',
          after: 'That note saves a magazine from a correction, and that is exactly what a fact-checker is paid for.',
        },
      },
      {
        note: {
          prompt: 'Think of a quote you have seen on a poster or in a post. How would you find where it first appeared?',
          example: 'Search the exact words with quotation marks, then look in books and archives for the earliest date.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a log of every check: the claim, the sources, the verdict and the date. Months later, that log is what protects you and your editor.' },
    ],
    recap: [
      'Trace a quotation to its earliest source, not its most shared copy.',
      'Check the translation and read the context before you trust the words.',
      'Label the result honestly: verified, paraphrase, misattributed or unverified.',
    ],
    words: [
      { term: 'misattribution', means: 'crediting words to someone who did not say or write them' },
      { term: 'primary source', means: 'the original document or text, not a later account of it' },
      { term: 'provenance', means: 'the trail showing where a thing or a quotation came from' },
      { term: 'aphorism', means: 'a short, memorable saying' },
      { term: 'unverified', means: 'a claim for which no reliable source has been found' },
    ],
    homework: {
      deed: 'Fact-check one famous philosophy quotation and write a verdict note',
      how: '1. Choose a quotation credited to a philosopher that you have seen on a poster or a post.\n2. Search for the exact words in quotation marks and look for the earliest date it appears.\n3. Check Project Gutenberg, the Stanford Encyclopedia of Philosophy, or a library database for the original, and note the translation.\n4. Read the page before and after for context.\n5. Write a four-line note: verdict, earliest source, translation, and what to do about it.\n6. Save it, with your search steps listed.',
      link: 'https://plato.stanford.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phil202-13',
    title: 'Project: Plan Your Argument Brief',
    minutes: 12,
    goals: [
      'Choose a short primary passage and a question the brief will answer',
      'Define the finished brief, its reader and its checklist',
      'Plan three sittings and write the plan down',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will make one thing and keep it: a two-page argument brief on a passage from a great thinker.',
        board: {
          title: 'PHIL 202 · Lesson 13: Plan It',
          lines: [
            'The project: a two-page argument brief',
            'Page 1: the passage, rebuilt as an argument',
            'Page 2: one objection, a reply, your verdict',
            'Plus: a three-minute talk about it',
          ],
        },
      },
      { say: 'Why this project? It uses everything from the practice unit: reading closely, rebuilding the argument, answering it fairly, and writing it plainly.' },
      { say: 'It is also a real skill. Any job that has to explain a position to someone busy, like a policy aide or a paralegal, makes a brief like this one.' },
      {
        say: 'Step one is choosing a passage. Pick something short, one or two pages, so you can finish. Here are good choices, all free online.',
        board: {
          title: 'Passages to choose from',
          lines: [
            'Plato, Apology: “the unexamined life”',
            'Descartes, Meditation I: the first few paragraphs',
            'Locke, Essay II.1: where ideas come from',
            'Kant, Groundwork: the formula of humanity',
            'Mill, On Liberty, chapter 2: free discussion',
          ],
        },
      },
      { say: 'Whichever you pick, find the text itself, not a summary. Project Gutenberg and the Stanford Encyclopedia’s links lead to free copies.' },
      { say: 'Choose one you can argue with. If you find yourself bored by the second paragraph, pick another. You will spend a few hours with this text.' },
      { say: 'Step two: write the question your brief will answer. Not “what did he say?” but “is the argument in this passage a good one, and why?”' },
      {
        check: {
          ask: 'Which is the best guiding question for a brief on Locke’s blank slate?',
          replies: [
            'Who was Locke?',
            'Does Locke’s argument against innate ideas succeed?',
            'Is philosophy useful?',
            'What year was the Essay published?',
          ],
          right: 1,
          why: 'It points at one argument and asks for a judgment. The others are biography, a huge question or a trivia fact.',
        },
      },
      { say: 'Step three: your reader. Write for a smart friend who has not read the text. It keeps you clear, and it keeps you from skipping steps.' },
      {
        say: 'Step four: the checklist. Decide now how you will know it is finished, so you do not polish forever.',
        board: {
          title: 'The brief is done when',
          lines: [
            'The question is stated in the first two lines',
            'The argument is in numbered premises and a conclusion',
            'The objection hits a real premise or step',
            'The reply is the best one the thinker could give',
            'Quotes are exact and cited; I say where I stand',
          ],
        },
      },
      {
        say: 'Step five: the schedule. You have four sittings for the whole project. This one plans, and the next three do, improve and finish.',
        board: {
          title: 'Four sittings, 15 to 45 minutes each',
          lines: [
            'Today: plan (passage, question, reader, schedule)',
            'Next: read three times; rebuild and draft',
            'Then: test with a reader; revise and cut',
            'Last: finish, a three-minute talk, a portfolio line',
          ],
        },
      },
      {
        solve: {
          title: 'Size the talk',
          prompt: 'Your brief will be two pages of about 400 words each. A three-minute talk at 130 words a minute needs how many words in its script?',
          answer: 390,
          unit: 'words',
          hints: [
            'The talk is 3 minutes long, and you speak 130 words a minute.',
            '3 × 130.',
          ],
          solution: '3 minutes × 130 words per minute = 390 words. That is about one page, so the talk is a spoken short version of the brief.',
          after: 'Good. A talk is short, and it forces you to say the point.',
        },
      },
      { say: 'Put the schedule where you will see it. A sitting that lives only in your head tends to slide to “someday.”' },
      { say: 'Keep your promises small. A short brief you finish is worth more than a long one you do not. If a step feels too big, cut the scope.' },
      {
        check: {
          ask: 'You chose a passage of twenty pages and have 30 minutes a sitting. What is the best move?',
          replies: [
            'Read all twenty pages anyway',
            'Choose one section of a page or two and argue about that',
            'Skip the reading and use a summary',
            'Quit the project',
          ],
          right: 1,
          why: 'A smaller scope you can finish beats a big one you cannot. One focused argument makes a better brief.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan: the passage you chose, your guiding question, your reader, and when you will do the next three sittings.',
          starter: 'My project is philosophy.',
          tests: [
            { name: '60 to 180 words', words: [60, 180] },
            { name: 'Names the passage or text', uses: '\\b(passage|text|Apology|Meditation|Essay|Groundwork|On Liberty|chapter)\\b', flags: 'i' },
            { name: 'Gives the guiding question', uses: '\\bquestion\\b', flags: 'i' },
            { name: 'Names the reader', uses: '\\b(reader|audience|friend|classmate|family)\\b', flags: 'i' },
            { name: 'Names the brief', uses: '\\bbrief\\b', flags: 'i' },
            { name: 'Gives a schedule', uses: '\\b(sitting|day|week|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|evening)\\b', flags: 'i' },
          ],
          hints: [
            'Name the passage and where it is found.',
            'Write the question as a judgment: does this argument succeed?',
            'List the three sittings with days, and say who will read the brief.',
          ],
          solution: 'My brief is on the passage in Locke’s Essay, Book II, chapter 1, where he argues that ideas come from experience. My guiding question is: does Locke’s argument against innate ideas succeed? My reader is a friend who has not read Locke. I will read the text three times and rebuild the argument on Tuesday evening. On Thursday I will test the draft with my friend and revise. On Saturday I will finish the brief, write my talk and save it all in one folder.',
          review: 'The professor looks for: a specific passage, a guiding question that asks for a judgment, a named reader and a realistic schedule.',
          after: 'That plan is the project. Everything else is following it.',
        },
      },
      {
        note: {
          prompt: 'What could stop you from finishing this project, and what is one thing you can do now to prevent it?',
          example: 'I get busy midweek, so I will put the three sittings on my calendar today.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a short passage you can argue with, and a question that asks for a judgment.',
      'Write for a smart friend, and set a checklist so you know when the brief is done.',
      'Plan three more sittings on a calendar, and keep the scope small enough to finish.',
    ],
    words: [
      { term: 'brief', means: 'a short, structured paper that sets out an argument and a response to it' },
      { term: 'scope', means: 'how much a project will cover' },
      { term: 'guiding question', means: 'the single question a piece of work sets out to answer' },
      { term: 'checklist', means: 'a list of things that must be true for work to count as finished' },
    ],
    homework: {
      deed: 'Choose your passage, write your plan, and put three sittings on a calendar',
      how: '1. Choose one short passage from the list: Plato’s Apology, Descartes’s Meditation I, Locke’s Essay Book II chapter 1, Kant’s Groundwork or Mill’s On Liberty chapter 2. Find it free online.\n2. Write your guiding question as a judgment.\n3. Write who your reader is.\n4. Copy the checklist from the board.\n5. Put three sittings of 15 to 45 minutes on your calendar.\n6. Save everything in one folder named for your brief.',
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phil202-14',
    title: 'Project: Read, Rebuild and Draft',
    minutes: 13,
    goals: [
      'Read your passage three times and mark it',
      'Rebuild its argument in numbered premises with your own additions bracketed',
      'Write a first draft of both pages, fast and unpolished',
    ],
    steps: [
      {
        say: 'Today you do the work. The plan is on your calendar, the passage is in your folder, and this sitting turns them into a first draft.',
        board: {
          title: 'PHIL 202 · Lesson 14: Do It',
          lines: [
            'Read three times: gist, mark, say it',
            'Rebuild: numbered premises and a conclusion',
            'Draft page 1: question and argument',
            'Draft page 2: objection, reply, verdict',
          ],
        },
      },
      { say: 'First, read. Three passes, as in lesson five: straight through for the gist, then with a pen, then one sentence with the page closed.' },
      { say: 'Write that one sentence at the top of a blank page. It will probably change, and that is fine. It gives you something to push against.' },
      {
        say: 'Second, rebuild. Find the conclusion, list the reasons in numbered lines, and put any premise you supplied in brackets.',
        board: {
          title: 'Rebuilding',
          lines: [
            'Conclusion first: look for so, therefore, thus',
            'Then P1, P2, P3 in short lines',
            '[Bracket] anything you supplied',
            'Would the author say, “yes, that is my argument”?',
          ],
        },
      },
      {
        say: 'Practice on a fresh case. Kant’s formula of humanity says to treat humanity, in yourself or another, always as an end and never merely as a means.',
        board: {
          title: 'Kant, rebuilt',
          lines: [
            'P1. Persons have a dignity that cannot be priced',
            'P2. Using a person merely as a tool ignores that',
            'C. So never treat persons merely as a means',
          ],
        },
      },
      { say: 'Checking your rebuild: read only your numbered lines to a friend. If they can follow the argument from those lines alone, the rebuild works.' },
      { say: 'Notice the word “merely.” You may hire a plumber. You may not treat the plumber as a mere tool. Small words carry the argument, so mark them.' },
      {
        check: {
          ask: 'In Kant’s formula, which small word keeps it from forbidding all cooperation, such as hiring a plumber?',
          replies: ['Never', 'Persons', 'Merely', 'Humanity'],
          right: 2,
          why: 'Kant forbids treating people merely as a means. Dealing with others as tools and also as persons with their own ends is allowed.',
        },
      },
      { say: 'Third, draft. Write fast and ugly. Do not fix anything yet. A bad draft you can improve beats a perfect first sentence you never write.' },
      {
        say: 'Draft page one in this order, and keep each part short. Page two follows in the next step.',
        board: {
          title: 'Page one',
          lines: [
            'The question, in two lines',
            'The passage in one sentence of yours',
            'The argument in numbered lines',
            'One key term and how the author uses it',
          ],
        },
      },
      {
        say: 'Page two is where you think for yourself. State the strongest objection you can, give the reply the thinker could make, and then say where you stand.',
        board: {
          title: 'Page two',
          lines: [
            'Objection: aim at a premise or a step',
            'Reply: the best the thinker could say',
            'Verdict: “I think…” and a reason',
            'Cite every quotation',
          ],
        },
      },
      {
        check: {
          ask: 'You get stuck on the first sentence of your draft. What is the best advice?',
          replies: [
            'Stop until you feel inspired',
            'Write the numbered argument first, then the intro',
            'Copy a summary',
            'Delete the plan',
          ],
          right: 1,
          why: 'You already have the argument in numbered lines. Start from what you know, then write the opening last, once you see what you are opening.',
        },
      },
      {
        solve: {
          title: 'Count your pieces',
          prompt: 'Your draft has a question, an argument of 3 premises plus a conclusion, one objection, one reply and one verdict. How many numbered argument lines are in your page one?',
          answer: 4,
          unit: 'lines',
          hints: [
            'Count the premises, then add the conclusion.',
            '3 + 1.',
          ],
          solution: '3 premises plus 1 conclusion = 4 numbered lines. The objection, reply and verdict belong on page two.',
          after: 'Right. Keeping the pieces separate is how a draft stays readable.',
        },
      },
      {
        code: {
          title: 'Draft the argument and objection',
          kind: 'write',
          prompt: 'Practice on Kant’s formula of humanity: write it as numbered lines ending in a conclusion, then one objection and a one-sentence verdict.',
          starter: 'Kant says be nice.',
          tests: [
            { name: '70 to 190 words', words: [70, 190] },
            { name: 'At least three numbered lines', count: '^\\s*\\d[.)]', min: 3, flags: 'm' },
            { name: 'Uses the idea of means and ends', uses: '\\bmeans\\b', flags: 'i' },
            { name: 'Gives an objection', uses: '\\b(objection|object|however|but|critic\\w*)\\b', flags: 'i' },
            { name: 'Gives a verdict', uses: '\\b(I think|I believe|I find|I agree|I disagree|I am (not )?(persuaded|convinced)|I.m (not )?(persuaded|convinced)|in my (view|opinion))\\b', flags: 'i' },
            { name: 'Has a conclusion line', uses: '\\b(so|therefore|thus|hence)\\b', flags: 'i' },
          ],
          hints: [
            'Number your premises: persons have dignity; using someone merely as a tool ignores it.',
            'End the numbered part with “So…”.',
            'Add an objection, such as hard cases where a person must be used, then “I think…”.',
          ],
          solution: '1. Persons have a dignity that has no price.\n2. Treating someone merely as a means ignores that dignity.\n3. So we must never treat persons merely as a means, but always also as ends.\nObjection: sometimes people use each other as means in harmless ways, like a customer using a cashier, so the rule may be too strict. Kant would reply that the word “merely” allows that, since the cashier is still treated as a person. I think that reply works, though it leaves open what counts as “merely.”',
          review: 'The professor looks for: numbered argument, the means-end idea, a real objection, and a verdict.',
          after: 'That is a miniature of your whole brief. Now do it with your own passage.',
        },
      },
      {
        note: {
          prompt: 'After your first draft, write one line: what was the easiest part, and what was the hardest part?',
          example: 'Easiest: the numbered lines. Hardest: the objection, because I agree with the author.',
        },
      },
      { pause: PAUSE },
      { say: 'A draft that is too long is a good sign. It means you have material, and next lesson you will cut it down to what matters.' },
      { say: 'Stop when the draft exists. Save it, close it, and do not edit it today. A rested mind sees problems that a tired one cannot.' },
    ],
    recap: [
      'Read three times, then rebuild the argument in numbered lines, bracketing what you add.',
      'Draft fast and plain: page one the question and argument, page two the objection, reply and verdict.',
      'Mark the small words that carry the argument, such as “merely” in Kant’s formula.',
    ],
    words: [
      { term: 'first draft', means: 'a fast, rough version written to get the ideas down' },
      { term: 'reconstruction', means: 'laying an argument out in premises and a conclusion' },
      { term: 'scope word', means: 'a small word, such as “merely” or “only,” that limits a claim' },
      { term: 'verdict', means: 'your own judgment on an argument, with a reason' },
    ],
    homework: {
      deed: 'Read your passage, rebuild its argument and write a first draft',
      how: '1. Read your passage three times: gist, mark, and one sentence with the page closed.\n2. Write the conclusion first, then the premises in numbered lines. Bracket anything you added.\n3. Draft page one: the question, the passage in your words, the numbered argument and one key term.\n4. Draft page two: one objection, the best reply, and your verdict.\n5. Write fast. Do not polish.\n6. Save the draft in your project folder.',
      link: 'https://plato.stanford.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phil202-15',
    title: 'Project: Test, Revise and Cut',
    minutes: 12,
    goals: [
      'Test the draft on a real reader and learn from what confuses them',
      'Check quotations, objections and citations against the source',
      'Cut the draft by a fifth without losing the argument',
    ],
    steps: [
      {
        say: 'You have a draft. Today you make it good: let someone read it, check it, and cut what does not earn its place.',
        board: {
          title: 'PHIL 202 · Lesson 15: Test and Improve',
          lines: [
            'Test: a real reader says it back to you',
            'Check: quotes, objection, reply, citations',
            'Cut: about a fifth, the loose parts first',
            'Reread: aloud, once, as the author',
          ],
        },
      },
      { say: 'Start with a reader. Give your draft to the friend you named in your plan. Do not explain it. Just ask them to read it and tell you the main point.' },
      { say: 'If they cannot say your point in a sentence, the problem is in the draft, not in the reader. Mark where their face changed or they stopped.' },
      {
        say: 'Ask three plain questions, and write down the answers without arguing. You are collecting information, not defending yourself.',
        board: {
          title: 'Three questions for your reader',
          lines: [
            'What is the brief’s main point, in your words?',
            'Where did you get lost or bored?',
            'What would you ask the author?',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend says your main point is a different one than you meant. What does that tell you?',
          replies: [
            'The friend is not smart',
            'Your draft does not yet say your point clearly',
            'The thesis is perfect',
            'You should delete the brief',
          ],
          right: 1,
          why: 'A reader’s misreading is data. It shows where the draft sends the wrong signal, so fix the writing, not the reader.',
        },
      },
      { say: 'Do not argue with your reader. If you explain what you meant, you hide the very problem you came to find.' },
      { say: 'Now check the draft yourself, line by line against the source. Open the text and compare every quotation. A single wrong word is a real error.' },
      {
        say: 'Then check your objection. Is it fair? Does it aim at what the thinker actually said? A straw man is the most common flaw in a first draft.',
        board: {
          title: 'The revision checklist',
          lines: [
            'Every quotation matches the source, word for word',
            'The objection hits a real premise or step',
            'The reply is what the thinker could really say',
            'Every borrowed idea is cited',
            'My verdict has a reason',
          ],
        },
      },
      {
        say: 'Here is a flawed objection. Spot the straw man: “Hume says we cannot know anything, which is stupid.” Hume made a narrower claim about causes.',
        board: {
          title: 'Fix this objection',
          lines: [
            'Draft: “Hume says we can’t know anything.',
            'That is obviously stupid.”',
            'Problem: straw man, and an insult',
            'Better: state his claim about cause, then object',
          ],
        },
      },
      {
        solve: {
          title: 'Cut by a fifth',
          prompt: 'Your draft is 520 words and the plan says to cut a fifth. How many words should remain?',
          answer: 416,
          unit: 'words',
          hints: [
            'A fifth of 520 is 520 ÷ 5.',
            '520 − 104.',
          ],
          solution: 'A fifth of 520 is 104. 520 − 104 = 416 words remain.',
          after: 'Good. Cutting is not losing. It makes the points that stay stronger.',
        },
      },
      { say: 'What to cut first: biography, repeated points, long quotations you could paraphrase, and filler like “It is interesting that.”' },
      {
        check: {
          ask: 'Which sentence is the best candidate to cut from a brief?',
          replies: [
            'The numbered argument',
            'The objection',
            'A paragraph about the thinker’s childhood that does not bear on the argument',
            'The verdict and its reason',
          ],
          right: 2,
          why: 'Keep what carries the argument. Biography that does not bear on the question is the first thing to go.',
        },
      },
      {
        code: {
          title: 'Repair the objection',
          kind: 'write',
          prompt: 'Rewrite this flawed objection fairly: “Hume says we can’t know anything, which is stupid.” State what Hume actually claimed about cause and effect, object to it, and give a reply Hume could make.',
          starter: 'Hume says we can’t know anything, which is stupid.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Names Hume', uses: '\\bHume\\b' },
            { name: 'States his claim about cause or habit', uses: '\\b(cause|causes|habit|custom|induction|future|past)\\b', flags: 'i' },
            { name: 'Gives an objection', uses: '\\b(objection|object|however|but|yet|critic\\w*)\\b', flags: 'i' },
            { name: 'Gives a reply', uses: '\\b(reply|replies|respond\\w*|Hume could|Hume might|Hume would)\\b', flags: 'i' },
            { name: 'Leaves out the insults', lacks: '\\b(stupid|idiot\\w*|silly|ridiculous|obviously wrong)\\b', flags: 'i' },
          ],
          hints: [
            'State what Hume really argued: our belief that the future will resemble the past rests on habit.',
            'Then give an objection to that, such as science’s record of success.',
            'End with a reply Hume could make, without insults.',
          ],
          solution: 'Hume argued that our belief that the future will resemble the past cannot be proved by logic or by experience, so it rests on habit. An objection: even if it is not proved, science has an extraordinary record of success, which seems to be a good reason to trust it. Hume could reply that this record is itself an appeal to the past, so it assumes what it is meant to show. That reply is strong against proof, though it leaves room for habits that serve us well.',
          review: 'The professor looks for: a fair statement of Hume’s actual claim, an objection that hits it, a reply he could really make, and no insults.',
          after: 'That is a fair objection. Notice how much easier it is to respect.',
        },
      },
      {
        note: {
          prompt: 'After your reader test, write down the one change you will make first, and why.',
          example: 'Move my main point to the first line, because my friend missed it.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a record of changes. A new version for each round lets you go back if a cut turns out to be a mistake.' },
      { say: 'Cutting hurts a little. Remember that every sentence you keep is one your reader must read, so each one should earn its place.' },
      { say: 'Finish by reading the cut draft aloud once. Your ear will catch clumsy sentences. Then save it as a new version, keeping the old one.' },
    ],
    recap: [
      'Give the draft to a real reader and ask three plain questions without defending it.',
      'Check every quotation against the source, and make sure the objection is fair.',
      'Cut about a fifth: biography and repetition first, never the argument.',
    ],
    words: [
      { term: 'revision', means: 'rewriting a draft to make it clearer and stronger' },
      { term: 'reader test', means: 'having someone read your draft and tell you what they understood' },
      { term: 'straw man', means: 'a weak distortion of someone’s view that is easy to attack' },
      { term: 'version', means: 'a saved copy of a draft at one stage' },
    ],
    homework: {
      deed: 'Test your draft on a reader, check it against the text and cut a fifth',
      how: '1. Give your draft to the reader you named in your plan. Do not explain it.\n2. Ask the three questions from the board and write down the answers.\n3. Check every quotation against the source and fix any error.\n4. Check that your objection is fair, and rewrite it if it is a straw man.\n5. Cut about a fifth of the words: repeated points and biography first.\n6. Read it aloud once, then save it as a new version.',
      link: 'https://owl.purdue.edu/owl/general_writing/the_writing_process/proofreading/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phil202-16',
    title: 'Project: Finish, Present and Keep It',
    minutes: 13,
    goals: [
      'Finish the brief, with a clean citation list and a final read',
      'Give your argument as a clear three-minute talk',
      'Name the project honestly on a résumé or in an interview, and choose what to study next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project. Today you finish the brief, say it aloud, and learn how to show it to people who might care.',
        board: {
          title: 'PHIL 202 · Lesson 16: Finish and Show',
          lines: [
            'Finish: clean copy, citations, final read',
            'Present: a three-minute talk',
            'Show: portfolio, résumé line, interview story',
            'Next: what to study after this class',
          ],
        },
      },
      { say: 'First, finish. Make a clean copy of the cut draft. Check the title, your name, the date and the citation list. Small things show care.' },
      { say: 'Put the question in the first two lines, the numbered argument on page one, and the objection, reply and verdict on page two. Save it as a PDF.' },
      {
        say: 'Second, the talk. Three minutes is about 390 words, but you should not read a script. Say it from five bullet points.',
        board: {
          title: 'A three-minute talk',
          lines: [
            '30 sec: the question and why it matters',
            '60 sec: the argument in your own words',
            '60 sec: the objection and the reply',
            '30 sec: where you stand; one question for the listener',
          ],
        },
      },
      { say: 'Do not memorize it word for word. Memorized talks sound stiff and fall apart if you forget a line. Bullets let you sound like yourself.' },
      { say: 'Practice it out loud twice, with a timer. Most people talk too fast when nervous, so slow down and pause after each point.' },
      {
        check: {
          ask: 'Your talk runs four and a half minutes, and the limit is three. What should you cut first?',
          replies: [
            'The question you are answering',
            'Your verdict',
            'A long quotation and side stories, keeping the argument and objection',
            'The objection',
          ],
          right: 2,
          why: 'Keep the spine: question, argument, objection and reply, and your view. Long quotations and side stories can go first.',
        },
      },
      { say: 'Give the talk to a real person, in the room or on a call. A friend, family member or study group all count. Ask them one question after.' },
      {
        say: 'Third, show it. Keep a portfolio: a folder or page with your best work. A short brief with a clear argument is just the piece to put in it.',
        board: {
          title: 'On a résumé or in a portfolio',
          lines: [
            'Résumé line: “Wrote a two-page argument brief on a',
            ' primary philosophical text, with objection and reply”',
            'Portfolio: the PDF, plus one line on what it shows',
            'Do not invent numbers or claim awards',
          ],
        },
      },
      {
        say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Employers call this a STAR story.',
        board: {
          title: 'A STAR story',
          lines: [
            'Situation: a hard text and a short deadline',
            'Task: explain and judge its argument',
            'Action: rebuilt it, tested it on a reader, revised',
            'Result: a two-page brief and a clear talk',
          ],
        },
      },
      {
        solve: {
          title: 'The last letter',
          prompt: 'In a STAR interview story, the letters stand for Situation, Task, Action and what? (One word.)',
          answer: 'Result',
          accept: ['result', 'results', 'Results'],
          hints: [
            'It is the outcome of what you did.',
            'It starts with R.',
          ],
          solution: 'Result. Say what came of your action, honestly and plainly, without inflating it.',
          after: 'Good. An honest result is more convincing than a big claim.',
        },
      },
      {
        check: {
          ask: 'Which résumé line for this project is honest and strong?',
          replies: [
            'Expert philosopher',
            'Won a national philosophy award',
            'Wrote a two-page brief reconstructing and criticizing an argument from a primary text',
            'Read many books',
          ],
          right: 2,
          why: 'It names what you really did and what skills it shows. The others are vague or invent claims that an interviewer can check.',
        },
      },
      { say: 'What next? PHIL 102 takes up ethical theories, PHIL 201 the logic behind your numbered arguments, PHIL 301 knowledge and mind, PHIL 302 politics.' },
      {
        code: {
          title: 'Your résumé line and story',
          kind: 'write',
          prompt: 'Write a résumé line for your brief and a short interview answer, in STAR order, about how you made it. Be honest and specific.',
          starter: 'I did a project.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Names the brief', uses: '\\bbrief\\b', flags: 'i' },
            { name: 'Mentions the primary text or source', uses: '\\b(primary|source|text|passage)\\b', flags: 'i' },
            { name: 'Tells what you did (I-statements)', uses: '\\bI (wrote|read|rebuilt|tested|revised|cut|gave|presented|chose|checked)\\b', flags: 'i' },
            { name: 'Names a result', uses: '\\b(result|resulted|ended|finished|completed|produced)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the résumé line: what you wrote and what it shows.',
            'Then tell the story: the situation, the task, the actions you took, the result.',
            'Use “I wrote…”, “I tested…”, “I revised…” and do not invent numbers.',
          ],
          solution: 'Résumé line: Wrote a two-page argument brief on a primary philosophical text, with an objection, a reply and a verdict. Interview answer: The situation was a hard primary text and three weeks to understand it. My task was to explain its argument and judge it. I read the passage three times, rebuilt the argument in numbered premises, tested a draft on a friend, and revised and cut it by a fifth. I gave a three-minute talk to my study group. The result was a clear two-page brief that I keep in my portfolio.',
          review: 'The professor looks for: an honest résumé line, STAR order, I-statements with real actions, and no inflated claims.',
          after: 'You can say that in an interview without exaggerating anything, and that is the best way to be believed.',
        },
      },
      {
        note: {
          prompt: 'Who will you show your brief to, and what do you hope they will ask?',
          example: 'My study group; I hope someone challenges my verdict.',
        },
      },
      { pause: PAUSE },
      { say: 'If the brief is shared online, leave out private details and credit your sources. Keep a copy offline too, so your work is yours to keep.' },
      { say: 'You have finished a real piece of work. Keep it, show it, and next time you read a great thinker, you will read like someone who can argue back.' },
    ],
    recap: [
      'Finish with a clean copy, a citation list and a final read, saved as a PDF.',
      'A three-minute talk has four parts: question, argument, objection and reply, and your view.',
      'Describe the project honestly on a résumé or in a STAR story, and choose what to study next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best work, kept to show others' },
      { term: 'STAR story', means: 'an interview answer in four parts: situation, task, action, result' },
      { term: 'citation list', means: 'the list of sources you quoted or used' },
      { term: 'résumé', means: 'a one-page summary of your work and skills for an employer' },
    ],
    homework: {
      deed: 'Finish your brief, give the talk to a real person and write your résumé line',
      how: '1. Make a clean copy of your revised brief with a title, your name, the date and a citation list. Save it as a PDF.\n2. Write five bullet points for a three-minute talk. Practice twice with a timer.\n3. Give the talk to a real person, in the room or on a call, and ask them one question afterward.\n4. Write one honest résumé line and a four-part STAR answer about the project.\n5. Save the PDF, the bullets and the line in your project folder.',
      link: 'https://owl.purdue.edu/owl/job_search_writing/index.html',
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
  {
    ask: 'You are reading a short passage closely. Which habit makes your reading most reliable?',
    replies: [
      'Write the claim in your own words with the book closed, then check it against the text',
      'Look for one good quotation and stop',
      'Read a summary and skip the passage',
      'Decide what you think, then look for support',
    ],
    right: 0,
    why: 'Saying the claim in your own words with the page closed shows whether you understood it, and checking against the text catches errors.',
  },
  {
    ask: 'Rebuilding an argument, you add a premise the author never stated. What is the honest way to handle it?',
    replies: [
      'Hide it among the author’s premises',
      'Drop the conclusion',
      'Put it in brackets and note that you added it',
      'Say the author wrote it',
    ],
    right: 2,
    why: 'A bracketed, marked premise lets the reader judge your addition separately from the author’s own claims.',
  },
  {
    ask: 'A student says, “Locke thinks babies know nothing, so he is silly.” This is an example of…',
    replies: [
      'A fair objection to a premise',
      'A counterexample',
      'A thesis statement',
      'A straw man, since it distorts what Locke claimed',
    ],
    right: 3,
    why: 'Locke’s claim is about where ideas come from. Shrinking it to “babies know nothing” makes it easy to dismiss and misstates his view.',
  },
  {
    ask: 'Which sentence is the best thesis for a short paper?',
    replies: [
      'This paper is about Mill',
      'Mill’s harm principle is too narrow, because it cannot explain duties to oneself',
      'Mill wrote On Liberty in 1859',
      'Many people have opinions about freedom',
    ],
    right: 1,
    why: 'A thesis takes a side that a reader could dispute and that the paper can defend. The others describe a topic or state a fact.',
  },
  {
    ask: 'Your memo to a council member should put what first?',
    replies: [
      'The history of the issue',
      'A list of everyone you consulted',
      'Your thanks',
      'Your recommendation',
    ],
    right: 3,
    why: 'A busy reader may stop after a few lines, so the bottom line goes first and the reasons follow.',
  },
  {
    ask: 'You lead a reading group and two members begin to quarrel. What best keeps the discussion fair?',
    replies: [
      'Take the side you agree with',
      'Ask each to restate the other’s view, then return to the reasons',
      'Move on and ignore it',
      'End the session',
    ],
    right: 1,
    why: 'Restating the other side turns the quarrel into an examination of reasons, and the host stays neutral.',
  },
  {
    ask: 'A manager wants fake “Only 2 left!” timers. Which question reflects Kant’s lens?',
    replies: [
      'Which choice earns the most this month?',
      'What would customers say in a survey?',
      'What kind of habits does the shop build in its staff?',
      'Are we using customers’ trust merely as a means to a sale?',
    ],
    right: 3,
    why: 'Kant’s formula says not to treat persons merely as a means. A fake deadline works only through the customer’s false belief. Mill’s lens would look at effects instead, and Aristotle’s at character.',
  },
  {
    ask: 'You are asked whether a business practice is legal. As a non-lawyer, what is the right note to write?',
    replies: [
      'That it is certainly legal',
      'That a lawyer should review it, along with your ethical concern',
      'That the law does not matter',
      'That philosophers decide what is legal',
    ],
    right: 1,
    why: 'You can flag ethical concerns and facts, but whether something is lawful is for counsel. Saying so is honest and keeps you in your lane.',
  },
  {
    ask: 'A quote checks out word for word, but the page before it shows the author mocking the idea. Your best report is…',
    replies: [
      'Verified; the words are right, so print it',
      'Misattributed; the quote is fake',
      'Unverified; no one can check',
      'Words verified, but the context reverses the meaning, so do not use it as an endorsement',
    ],
    right: 3,
    why: 'A quotation can be accurate and still mislead. A good checker reports both the wording and the context.',
  },
  {
    ask: 'In your two-page argument brief, where does your own verdict, with its reason, belong?',
    replies: [
      'On page two, after the objection and the reply',
      'In the citation list',
      'Before the question is stated',
      'Nowhere; a brief takes no side',
    ],
    right: 0,
    why: 'Page one rebuilds the argument fairly. Page two raises an objection, gives the reply, and then states where you stand, with a reason.',
  },
];
