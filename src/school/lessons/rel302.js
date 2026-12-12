// REL 302 — Theory & Method in Religious Studies. Professor Anand Kolhatkar, the Room
// of Many Doors (the Atheneum). The scholar’s toolkit: classic definitions (Durkheim,
// Weber, James), ritual, myth and symbol (van Gennep, Turner, Malinowski, Geertz),
// fieldwork (participant observation, emic and etic, consent, interviews, field notes)
// and fair writing. REL 101 introduced the idea of describing a faith from the outside
// and attributing claims; lesson 4 builds on that rather than repeating it, and the
// history of religion in America belongs to REL 301. Stations: 0 the demonstration
// table (cases, notes, edits), 1 the sacred shelf (a Torah scroll, a raised Qur’an,
// Genesis and Gilgamesh), 2 the prayer case. Imani, the curator’s assistant, tends
// them. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel302-1',
    title: 'Defining religion: Durkheim, Weber and James',
    minutes: 14,
    goals: [
      'Tell a substantive definition of religion from a functional one',
      'State what Durkheim, Weber and James each asked about religion',
      'Apply all three to one scene and see what each one notices',
    ],
    steps: [
      {
        say: 'Welcome back. This class gives you the scholar’s toolkit. First tool: what do we mean by “religion”? Three founders answered differently.',
        board: {
          title: 'REL 302 · Lesson 1: What is religion?',
          lines: [
            'Why a definition matters: it decides what you study',
            'Durkheim: religion binds a community',
            'Weber: religion gives meaning that shapes action',
            'James: religion is personal experience',
          ],
        },
      },
      { say: 'Test yourself. Is Buddhism a religion if it has no creator god? Is a flag ceremony? Your answer depends on your definition. Choose one on purpose.' },
      {
        say: 'Two kinds of definition. Substantive: what religion is, such as belief in spiritual beings (E. B. Tylor, 1871). Functional: what religion does.',
        board: {
          title: 'Two kinds of definition',
          lines: [
            'Substantive: what religion IS (belief in spiritual beings)',
            'Functional: what religion DOES (binds, explains, comforts)',
            'Substantive risks leaving out religions without gods',
            'Functional risks including too much (any strong loyalty)',
          ],
        },
      },
      { say: 'Émile Durkheim, a French sociologist, published The Elementary Forms of Religious Life in 1912. He asked what religion does for a society.' },
      {
        say: 'His answer: religion is a shared system of beliefs and practices about sacred things, which bind its followers into one moral community.',
        board: {
          title: 'Durkheim: religion unites a community',
          lines: [
            'Sacred: set apart, treated with awe, often forbidden',
            'Profane: the ordinary, everyday side of life',
            'Beliefs and practices about the sacred bind a community',
            'Collective effervescence: the charge of acting together',
          ],
        },
      },
      { say: 'He noticed that ritual makes “collective effervescence,” the charged feeling of a crowd acting as one. Singing in a packed hall is a taste of it.' },
      {
        check: {
          ask: 'A scholar studies how a yearly village festival strengthens ties among neighbors. Whose question is that?',
          replies: ['Durkheim’s: how does religion bind a community?', 'James’s: what do individuals feel alone?', 'Tylor’s: is there belief in spirits?', 'Weber’s: how did capitalism begin?'],
          right: 0,
          why: 'Durkheim focused on religion’s social work: shared ritual joins people into a community. The festival question is about that bond.',
        },
      },
      { say: 'Max Weber, a German scholar, would not start with a definition; he said it could come, if at all, at the end. He wanted to understand meaning.' },
      {
        say: 'Weber asked what people think they are doing, and how ideas shape action. His best-known case: The Protestant Ethic and the Spirit of Capitalism.',
        board: {
          title: 'Weber: ideas shape action',
          lines: [
            'Understand what people think they are doing and why',
            'Case: some Calvinists held that God had already chosen',
            'Anxious believers looked for signs in a disciplined life',
            'Weber: that discipline helped shape modern capitalism',
            'Historians still debate how far his thesis holds',
          ],
        },
      },
      { say: 'Notice his move. He did not ask whether Calvinists were right. He asked how their belief changed their daily work, and what that did to a society.' },
      {
        check: {
          ask: 'Which sentence is closest to what Weber argued?',
          replies: ['Religion is only a social glue', 'Religious ideas can change how people work and live, with large effects', 'Capitalism caused Protestantism', 'Religion is just private feeling'],
          right: 1,
          why: 'Weber argued that ideas matter: a belief held by many people can change habits, and habits can shape an economy. Historians debate how much, but that is the claim.',
        },
      },
      { say: 'William James, an American psychologist, gave lectures in Scotland in 1901–02, published as The Varieties of Religious Experience. He looked inward.' },
      {
        say: 'James cared about individuals in their solitude: their feelings and experiences of whatever they take to be divine. Institutions came second to him.',
        board: {
          title: 'James: religion as personal experience',
          lines: [
            'Studies individuals’ feelings and experiences of the divine',
            'Healthy-minded: sees the good; “once-born”',
            'Sick soul: struck by evil; may become “twice-born”',
            'Mystical states: hard to put in words, felt as insight',
            'Judge by fruits, not roots: what it does for a life',
          ],
        },
      },
      { say: 'James did not ask where a religious experience came from. He asked what it does in a life. His rule was to judge it by its fruits, not its roots.' },
      {
        lab: {
          title: 'One scene, three lenses',
          at: 0,
          intro: 'Come to the demonstration table. Imani describes a town that floats lanterns on a lake each year for its dead. We look through each lens.',
          steps: [
            {
              do: 'Put on Durkheim’s lens',
              ask: 'What would Durkheim most likely ask about the lantern night?',
              replies: ['How does it bind the town together?', 'What does each person privately feel?', 'What does the lake cost to maintain?'],
              right: 0,
              why: 'Durkheim looks at the group: a shared ritual about the sacred, which creates a community and its sense of being one people.',
            },
            {
              do: 'Put on James’s lens',
              ask: 'What would James most likely ask?',
              replies: ['Which official runs the ceremony?', 'How does it bind the town?', 'What does a person feel as the lantern floats, and what does it do for them?'],
              right: 2,
              why: 'James looked at individual experience and its fruits: grief, comfort, a sense of connection, and what those do in a life.',
            },
            {
              do: 'Put on Weber’s lens',
              ask: 'What would Weber most likely ask?',
              replies: ['Is it true that the dead are present?', 'What do the participants think they are doing, and how does that shape how they live?', 'How old is the custom?'],
              right: 1,
              why: 'Weber wanted to understand meaning from the participants’ point of view, and how those meanings shape action. He did not rule on truth.',
            },
            {
              do: 'Test a definition',
              ask: 'Which definition struggles most with a Theravada monastery that teaches no creator god?',
              replies: ['“Religion is belief in a creator god”', '“Religion binds a community around the sacred”', '“Religion is experience of the divine”'],
              right: 0,
              why: 'A substantive definition tied to a god leaves out Theravada Buddhism, a major tradition. Broader or functional definitions cover it, but may include more than you want.',
            },
          ],
          record: 'In your own words: which lens would you reach for first with a community you did not know, and why?',
          after: 'No lens is the whole truth. A good scholar changes lenses to see more of the scene.',
        },
      },
      {
        code: {
          title: 'Two lenses on one service',
          kind: 'write',
          prompt: 'A congregation sings together, and one member weeps quietly. In three to five sentences, say what Durkheim would notice and what James would notice. Name both.',
          starter: 'Religion is just what people believe.',
          tests: [
            { name: 'Names Durkheim', uses: 'durkheim', flags: 'i' },
            { name: 'Names James', uses: 'james', flags: 'i' },
            { name: 'Mentions the group (community, group, bond, together)', uses: 'community|group|bond|together|unite|social', flags: 'i' },
            { name: 'Mentions the individual (experience, feel, personal)', uses: 'experience|feel|personal|individual|private', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Give Durkheim the singing: shared ritual that binds the community and creates collective effervescence.',
            'Give James the weeping member: an individual’s personal experience, and what it does for that person’s life.',
          ],
          solution: 'Durkheim would notice the singing, a shared ritual that binds the congregation into one community and gives it a charged feeling of acting together. William James would notice the member who is weeping, a personal experience that matters in that person’s own life. Each lens sees something real, and together they see more.',
          review: 'A good answer gives each thinker his own focus, the group for Durkheim and the individual’s experience for James, and does not decide which is right.',
          after: 'Two lenses, one scene. You have just done comparative theory.',
        },
      },
      {
        note: {
          prompt: 'Write each thinker’s key question in one line: Durkheim, Weber, James.',
          example: 'Durkheim: what does religion do for the group?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A substantive definition says what religion is; a functional one says what it does. Each fits some cases and strains others.',
      'Durkheim: religion is shared beliefs and practices about the sacred that bind a community; ritual creates collective effervescence.',
      'Weber asked what people think they are doing and how ideas shape action, as in the Protestant ethic thesis.',
      'James studied personal experience and judged it by its fruits, not its roots.',
    ],
    words: [
      { term: 'sacred', means: 'set apart and treated with awe by a community' },
      { term: 'profane', means: 'ordinary, not set apart; the opposite of sacred in Durkheim’s terms' },
      { term: 'substantive definition', means: 'one that says what religion is, such as belief in spiritual beings' },
      { term: 'functional definition', means: 'one that says what religion does, such as binding a community' },
      { term: 'collective effervescence', means: 'Durkheim’s term for the charged feeling of a crowd in ritual' },
      { term: 'predestination', means: 'the Calvinist teaching that God has already chosen who will be saved' },
    ],
    homework: {
      deed: 'Write three questions about one ritual of your own, one from each lens',
      how: 'Pick a ritual in your life: a family meal, a team tradition, a holiday, a service. Write one question Durkheim would ask, one Weber and one James, and answer each in a sentence. About twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel302-2',
    title: 'Ritual, myth and symbol',
    minutes: 14,
    goals: [
      'Define ritual, myth and symbol as scholars use the words',
      'Analyze a rite of passage in its three phases',
      'Compare two myths without ranking them',
    ],
    steps: [
      {
        say: 'Now the stuff religions are made of: acts, stories and signs. We take ritual first, then myth, then symbol.',
        board: {
          title: 'REL 302 · Lesson 2: Ritual, myth, symbol',
          lines: [
            'Ritual: formal, repeated, symbolic action',
            'Rites of passage: van Gennep and Turner',
            'Myth: a sacred story, not a “false story”',
            'Symbol: one thing standing for more than itself',
          ],
        },
      },
      { say: 'A ritual is a formal, repeated, symbolic action. Shaking hands is a habit. Exchanging rings at a wedding is a ritual: the form carries the meaning.' },
      { say: 'In 1909 Arnold van Gennep studied rites of passage, rituals that move a person from one status to another: birth, coming of age, marriage, death.' },
      {
        say: 'He found a pattern in cultures around the world: three phases.',
        board: {
          title: 'Van Gennep: three phases',
          lines: [
            '1. Separation: leaving the old status behind',
            '2. Transition: in between, at the threshold (limen)',
            '3. Incorporation: joining the new status',
            'Example: a bar or bat mitzvah, at about 12 or 13',
          ],
        },
      },
      { say: 'Take a bar or bat mitzvah. The young person leaves childhood, reads from the Torah before the community, and is welcomed as an adult in duty.' },
      { say: 'Victor Turner, studying the Ndembu of Zambia, called the middle phase liminal: “betwixt and between.” Rules loosen and people bond as equals.' },
      {
        check: {
          ask: 'A teenager spends a week alone in the wilderness as a coming-of-age rite: no longer a child, not yet an adult. Which phase?',
          replies: ['Separation', 'Transition, the liminal phase', 'Incorporation', 'It is not a ritual'],
          right: 1,
          why: 'The in-between time, neither old status nor new, is the liminal phase. The week alone is the threshold the teenager must cross.',
        },
      },
      {
        lab: {
          title: 'A graduation as a rite of passage',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a college graduation program. It is a secular ritual, and it shows van Gennep’s pattern very clearly.',
          steps: [
            {
              do: 'Find the separation',
              ask: 'Students line up apart from family, in robes. Which phase is this?',
              replies: ['Separation', 'Transition', 'Incorporation'],
              right: 0,
              why: 'Lining up apart, in special dress, marks the leaving of the old status: students, set apart from everyday life.',
            },
            {
              do: 'Find the threshold',
              ask: 'In identical gowns they sit in rows, no longer undergraduates and not yet graduates. Which phase?',
              replies: ['Separation', 'Transition, the liminal phase', 'Incorporation'],
              right: 1,
              why: 'Identical gowns erase differences, and everyone waits between statuses. That is liminal, with Turner’s communitas among classmates.',
            },
            {
              do: 'Find the incorporation',
              ask: 'Caps fly and the graduates are greeted as new alumni. Which phase?',
              replies: ['Separation', 'Transition', 'Incorporation'],
              right: 2,
              why: 'Being welcomed into the new status, with family and the alumni, is incorporation. The ritual ends when the community accepts the change.',
            },
            {
              do: 'Read the symbols',
              see: 'The gown makes everyone alike. The diploma stands for the change. Moving the tassel from one side to the other marks the new status. Symbols do the work of the ritual.',
            },
          ],
          record: 'In your own words: name a rite of passage in your life and its three phases.',
          after: 'A ritual does not need a god to be a ritual. It needs form, repetition and meaning.',
        },
      },
      {
        say: 'Now myth. Scholars do not mean “a false story.” A myth is a sacred story that tells a community who it is and how the world is ordered.',
        board: {
          title: 'Myth in religious studies',
          lines: [
            'A sacred story that carries a community’s worldview',
            'Truth is not the scholar’s question; meaning is',
            'Malinowski: a myth is a charter for customs and rites',
            'Myth and ritual go together: a story told and acted out',
          ],
        },
      },
      { say: 'Bronisław Malinowski, who studied the Trobriand Islanders, called myth a charter: it justifies customs and rites by telling where they began.' },
      { say: 'Myth and ritual often go together. At a Passover seder, Jews retell the Exodus and eat foods that stand for it. The story is acted out, not just told.' },
      { say: 'The Mishnah, an ancient Jewish text, says each person at the seder should see themselves as if they personally left Egypt.' },
      {
        check: {
          ask: 'A scholar says “the Genesis creation account is a myth.” What does she mean, in this class’s sense?',
          replies: ['It is a lie told to children', 'It is a sacred story that shapes a community’s view of the world', 'It has been proven false', 'It was written last year'],
          right: 1,
          why: 'In religious studies, myth names a kind of story, not a verdict on truth. A scholar who calls a story a myth is saying it is sacred and shapes how people see the world.',
        },
      },
      {
        lab: {
          title: 'A flood in two books',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has set two texts side by side, Genesis and the Epic of Gilgamesh. Compare their floods like a scholar.',
          steps: [
            {
              do: 'Read the Genesis flood',
              see: 'In Genesis 6–9, God sends a flood, Noah builds an ark, and he sends out a raven and then a dove to find dry land. Afterward he offers a sacrifice.',
            },
            {
              do: 'Read the Gilgamesh flood',
              see: 'In Tablet XI of the Epic of Gilgamesh, the gods send a flood, Utnapishtim builds a boat, and he sends out a dove, a swallow and a raven. Afterward he offers a sacrifice.',
            },
            {
              do: 'Compare the stories',
              ask: 'What best explains the shared pieces: warning, boat, birds, sacrifice?',
              replies: ['Both draw on a shared storytelling world of the ancient Near East', 'One was copied word for word from the other', 'It proves the flood was worldwide'],
              right: 0,
              why: 'Scholars see stories that circulated in a shared ancient world and were retold with each culture’s own meaning. The overlap does not settle what happened, or which is right.',
            },
            {
              do: 'Spot the difference',
              ask: 'In Gilgamesh many gods act. What does Genesis stress instead?',
              replies: ['No god at all', 'One God, acting for a moral reason', 'Many quarreling gods'],
              right: 1,
              why: 'Genesis ties the flood to one God and to human violence. The same plot carries a different worldview, which is exactly what a myth is for.',
            },
          ],
          record: 'In your own words: what does comparing the two floods tell you about how myths travel?',
          after: 'We compared without ranking. That is the scholar’s habit: understand each story on its own terms first.',
        },
      },
      {
        say: 'Last, symbols. A symbol stands for more than itself. Clifford Geertz said symbols shape moods and motives and make a worldview feel real.',
        board: {
          title: 'Symbols carry many meanings',
          lines: [
            'Water: cleansing, birth, death, renewal',
            'Christians baptize; Muslims wash before prayer (wudu)',
            'Jews immerse in a mikveh; many Hindus bathe in the Ganges',
            'Same symbol, different meanings in each community',
          ],
        },
      },
      { say: 'Read a symbol carefully. Ask who uses it, in what setting, and what they say it means. Do not assume one meaning for everyone, or your own meaning.' },
      {
        explain: {
          ask: 'In your own words: what does a scholar mean by “myth,” and why is truth not the question?',
          look: ['sacred', 'story', 'meaning', 'worldview'],
          model: 'A myth is a sacred story that tells a community who it is and how the world is ordered. The scholar asks what it means and what it does for those who tell it, not whether it is literally true, which is a different question.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A ritual is a formal, repeated, symbolic action; a rite of passage moves a person from one status to another.',
      'Van Gennep’s three phases are separation, transition (liminal) and incorporation; Turner added communitas among those in between.',
      'In religious studies a myth is a sacred story that carries a worldview; calling it a myth is not calling it false.',
      'Symbols hold many meanings, so ask who uses one and what they say it means.',
    ],
    words: [
      { term: 'ritual', means: 'a formal, repeated, symbolic action' },
      { term: 'rite of passage', means: 'a ritual that moves a person from one status to another' },
      { term: 'liminal', means: 'in between; the threshold phase of a rite of passage' },
      { term: 'communitas', means: 'Turner’s word for the equal bond among people in the liminal phase' },
      { term: 'myth', means: 'a sacred story that carries a community’s view of the world' },
      { term: 'symbol', means: 'a thing that stands for more than itself' },
    ],
    homework: {
      deed: 'Map one rite of passage you have lived through in three phases',
      how: 'Pick a rite of passage from your own life, such as a graduation, a move, a family ritual or a service. Write two sentences on each of the three phases and name two symbols that were used. About twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel302-3',
    title: 'Fieldwork: interviews and ethical observation',
    minutes: 14,
    goals: [
      'Plan a respectful visit or observation and explain why consent matters',
      'Separate what you observed from what you interpret in field notes',
      'Write open, non-leading interview questions',
    ],
    steps: [
      {
        say: 'Theories are tools for thinking. Fieldwork is how you gather what to think about: watching and listening to real people, with their permission.',
        board: {
          title: 'REL 302 · Lesson 3: Fieldwork',
          lines: [
            'Participant observation: watching and taking part',
            'Emic and etic: the insider’s words and your analysis',
            'Ethics: consent, respect, protecting people',
            'Field notes and open interviews',
          ],
        },
      },
      { say: 'The classic method is participant observation: spend time with a group, take part where fitting, watch closely and write it down.' },
      { say: 'Malinowski made it famous in the 1910s and 20s, living for months among the Trobriand Islanders and learning their language.' },
      {
        say: 'Anthropologists also separate emic from etic. Emic uses the insider’s own words and categories. Etic is the outsider’s analysis. Good work uses both.',
        board: {
          title: 'Emic and etic',
          lines: [
            'Emic: the insider’s own words and categories',
            'Etic: the outsider’s analysis and comparison',
            'Emic: “We are keeping langar,” says a Sikh volunteer',
            'Etic: “a communal meal that expresses equality”',
          ],
        },
      },
      { say: 'Your first duty is respect. In the U.S., university research on people is reviewed by an Institutional Review Board (IRB) to protect them.' },
      {
        say: 'The Belmont Report (1979) names three principles: respect for persons (consent), beneficence (avoid harm) and justice (fairness).',
        board: {
          title: 'Fieldwork ethics, in practice',
          lines: [
            'Say who you are and why you are there',
            'Ask before recording or photographing, every time',
            'Protect names: use pseudonyms if people ask',
            'Leave if asked; never touch sacred objects uninvited',
            'Check how you quote people before you publish',
          ],
        },
      },
      {
        check: {
          ask: 'You want to record a worship service for a class project. What comes first?',
          replies: ['Record from the back, quietly', 'Record it, since the service is public', 'Ask the leaders, and respect the answer, including no', 'Ask only after you have recorded'],
          right: 2,
          why: 'Consent comes first, from those who lead the community and from people who might be identified. A “no” is a complete answer, and a public event is still the community’s own.',
        },
      },
      { say: 'Before visiting, call or check the website. Ask what visitors should wear, where to sit, when to stand, and whether you may take notes or photos.' },
      {
        lab: {
          title: 'How to behave around sacred things',
          at: 1,
          intro: 'Come to the sacred shelf. Imani shows how a visitor behaves near a Torah scroll and a raised Qur’an. Watch what she does, then answer.',
          steps: [
            {
              do: 'Watch the scroll',
              see: 'Imani does not touch the Torah scroll. She points with a yad, a pointer shaped like a small hand, so the parchment is never touched.',
            },
            {
              do: 'Watch the Qur’an',
              see: 'Imani keeps the Qur’an raised on a stand and never sets it on the floor. Many Muslims treat the book with great care.',
            },
            {
              do: 'Plan a photograph',
              ask: 'You want to photograph a sacred text for your project. What is the right move?',
              replies: ['Photograph quickly before anyone objects', 'Photograph it only if nobody is looking', 'Ask whoever cares for it, and follow their answer'],
              right: 2,
              why: 'Whoever cares for the text decides how it is treated. Asking shows respect, and their answer may even tell you something about the tradition.',
            },
            {
              do: 'Read the visitor card',
              see: 'Many congregations post visitor guidelines on their websites: what to wear, where to sit, when to stand, whether photos are welcome. Read them before you go.',
            },
          ],
          record: 'In your own words: write three things you would do before visiting a house of worship.',
          after: 'A fieldworker is a guest. Every rule you follow earns the trust that makes honest work possible.',
        },
      },
      {
        say: 'In your notes, separate what you saw and heard from what it might mean. “She bowed three times” is observation; “she was sad” is interpretation.',
        board: {
          title: 'Field notes',
          lines: [
            'Observation: what you saw and heard, as a camera would',
            'Interpretation: what you think it means',
            'Write notes the same day, while you remember',
            'Keep two columns, so you can test your readings later',
          ],
        },
      },
      {
        lab: {
          title: 'Observation or interpretation?',
          at: 0,
          intro: 'Come to the demonstration table. Imani has lines from a researcher’s notes. Sort each as an observation or an interpretation.',
          steps: [
            {
              do: 'Sort the first line',
              ask: '“The woman bowed three times and touched the floor.” Which kind?',
              replies: ['Observation', 'Interpretation'],
              right: 0,
              why: 'A camera could record it: a woman bowing and touching the floor. It does not say why.',
            },
            {
              do: 'Sort the second line',
              ask: '“She looked deeply sad.” Which kind?',
              replies: ['Observation', 'Interpretation'],
              right: 1,
              why: '“Sad” is a reading of her face. An observation would be “her eyes were wet and she did not speak.”',
            },
            {
              do: 'Fix a vague line',
              ask: 'Which turns “The group was devout” into an observation?',
              replies: ['Everyone was very pious', 'Twelve people knelt, and several whispered the words with the leader', 'They obviously loved God'],
              right: 1,
              why: 'Detail you could count or hear is observation. “Devout,” “pious” and “loved God” are judgments.',
            },
            {
              do: 'Keep both columns',
              see: 'Interpretation is welcome in your notes. Label it as yours, so you can test it later with the people themselves.',
            },
          ],
          record: 'In your own words: why keep observation and interpretation apart in your notes?',
          after: 'Keeping them apart lets you check yourself. That is part of being fair.',
        },
      },
      { say: 'Now interviews. A good interview is mostly listening. Ask open questions, such as “Tell me about the last time you…”, rather than yes-or-no questions.' },
      {
        say: 'Avoid leading questions, which signal the right answer. “Don’t you think prayer helps?” leads. “What does prayer do for you, if anything?” does not.',
        board: {
          title: 'Interview questions',
          lines: [
            'Open: “Tell me about…”, “How did…”, “What was it like…”',
            'Closed: yes-or-no questions give little',
            'Leading: “Don’t you agree that…” signals the answer',
            'Probe: “Can you say more?” “What did that look like?”',
            'Silence works. Let people finish.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best opening question for an interview about fasting?',
          replies: ['Isn’t fasting really about getting closer to God?', 'Do you fast?', 'Tell me about the last time you fasted, from the morning on.', 'Why do you people fast?'],
          right: 2,
          why: 'It is open, asks for a story and leads nowhere. The first signals an answer, the second is yes-or-no, and “you people” sets the person apart as a type.',
        },
      },
      { say: 'Mind your tone. Curiosity, not judgment, tells people their words matter. Thank them, and tell them how you will use what they said.' },
      { say: 'Last, reflexivity: say who you are, because your background shapes what you notice. An outsider can learn a lot; an insider may miss the ordinary.' },
      {
        note: {
          prompt: 'Write the first three questions you would ask someone whose practice you are studying.',
          example: 'Tell me about the last time you did this.',
        },
      },
      {
        code: {
          title: 'Fix a leading question',
          kind: 'write',
          prompt: 'Rewrite this leading question as two open questions: “Don’t you agree that fasting makes you closer to God?” Do not signal the answer.',
          starter: 'Don’t you agree that fasting makes you closer to God?',
          tests: [
            { name: 'Does not lead (no “don’t you” or “agree”)', lacks: 'don.t you|isn.t it|wouldn.t you|agree', flags: 'i' },
            { name: 'Does not assume the answer (“closer to God”)', lacks: 'closer to god', flags: 'i' },
            { name: 'Asks two or more questions', count: '\\?', min: 2 },
            { name: 'Uses an open opener (what, how, tell me, describe)', uses: 'what|how|tell me|describe|can you', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '8 to 50 words', words: [8, 50] },
          ],
          hints: [
            'Drop “Don’t you agree” and anything that says what fasting does. Start with “What” or “Tell me.”',
            'Try “What does fasting mean to you, if anything?” and a second question that asks for a story.',
          ],
          solution: 'What does fasting mean to you, if anything? Can you tell me about the last time you fasted?',
          review: 'A good answer is open, asks for the person’s own experience and words, and does not assume that fasting does anything in particular.',
          after: 'Now the person can say what is true for them, instead of agreeing with you.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Participant observation means spending time with a group; emic is the insider’s category and etic the outsider’s analysis.',
      'Ethical fieldwork rests on consent, respect and protecting people, as the Belmont principles say.',
      'Field notes keep observation and interpretation apart, so you can test your readings.',
      'Good interviews use open, non-leading questions, probes and silence, and the interviewer says who they are.',
    ],
    words: [
      { term: 'participant observation', means: 'studying a group by spending time with it and, as fitting, taking part' },
      { term: 'emic', means: 'the insider’s own categories and words' },
      { term: 'etic', means: 'the outsider’s analytic categories' },
      { term: 'informed consent', means: 'agreement given freely by someone who knows what the research is' },
      { term: 'IRB', means: 'Institutional Review Board, which reviews research on people at U.S. universities' },
      { term: 'reflexivity', means: 'stating and thinking about how your own background shapes your work' },
    ],
    homework: {
      deed: 'Interview someone for 15 minutes about a practice that matters to them',
      how: 'Choose a friend or relative willing to talk about a practice of theirs: a holiday, a prayer, a tradition. Ask permission first. Use open questions and a few probes, take notes, then split your notes into observations and interpretations. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel302-4',
    title: 'Writing about religion fairly',
    minutes: 14,
    goals: [
      'Name five habits of fair writing about religion',
      'Replace loaded words and sweeping claims with exact ones',
      'Rewrite a biased sentence so that a believer would recognize it',
    ],
    steps: [
      {
        say: 'You have the tools: definitions, ritual and myth, fieldwork. Today you put them on paper. Fair writing is a craft with habits, and you can learn them.',
        board: {
          title: 'REL 302 · Lesson 4: Writing fairly',
          lines: [
            'Start from REL 101: attribute, do not rule on truth',
            'Habit 1: be specific about whose belief or practice',
            'Habit 2: choose neutral words; use their own names',
            'Habit 3: compare like with like',
            'Habits 4 and 5: good sources; say who you are',
          ],
        },
      },
      { say: 'Quick recall: REL 101 taught “Muslims believe…” in place of ruling on truth. Ninian Smart named it methodological agnosticism.' },
      { say: 'Attributing is only the start. Fair writing is exact. “Catholics” means over a billion people; one parish, or one pope, does not speak for all.' },
      {
        say: 'Habit one: be specific. Name which group, where and when, and say “many” or “some,” not “all.” Sweeping claims are usually wrong.',
        board: {
          title: 'Habit 1: be specific',
          lines: [
            'Weak: “Muslims pray five times a day.”',
            'Better: “Many observant Muslims pray five set times a day.”',
            'Weak: “Christians believe in the Trinity.”',
            'Better: “Most Christians, including Catholics and Orthodox, do.”',
          ],
        },
      },
      {
        say: 'Habit two: watch loaded words. “Cult,” “primitive” and “superstition” carry a verdict. Use the group’s own name and describe what they do.',
        board: {
          title: 'Habit 2: neutral words',
          lines: [
            'Loaded: cult, primitive, superstition, so-called, brainwashed',
            'Neutral: new religious movement, tradition, practice, belief',
            'Use their name: Latter-day Saints, Muslims, a nation’s own name',
            'Unsure? Check how the group names itself',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence uses the fairest wording?',
          replies: ['Latter-day Saints follow a strange cult.', 'Mormons hold some weird superstitions.', 'Latter-day Saints believe the Book of Mormon is scripture.', 'The so-called prophet Joseph Smith claimed it.'],
          right: 2,
          why: 'It uses the group’s own name, attributes the belief and passes no verdict. “Strange,” “cult,” “weird,” “superstition” and “so-called” each carry a judgment.',
        },
      },
      {
        say: 'Habit three: compare like with like. Never set one faith’s ideals against another’s worst acts. Ideals beside ideals; practice beside practice.',
        board: {
          title: 'Habit 3: like with like',
          lines: [
            'Unfair: the best of mine against the worst of yours',
            'Fair: ideals with ideals, or practice with practice',
            'Name the standard you are using, and keep it the same',
          ],
        },
      },
      {
        lab: {
          title: 'Edit the paragraph',
          at: 0,
          intro: 'Come to the demonstration table. Imani has some lines full of problems. Find and fix them one at a time.',
          steps: [
            {
              do: 'Spot the loaded phrase',
              ask: '“Mormons follow a strange cult.” Which part is the problem?',
              replies: ['“follow”: too gentle', '“Mormons”: a meaningless word', '“strange cult”: a judgment that describes nothing'],
              right: 2,
              why: '“Strange” and “cult” pass judgment. A fair line says what members believe and do, using the name the church uses.',
            },
            {
              do: 'Spot the unfair comparison',
              ask: '“Christianity teaches love, but Islam produces terrorists.” What is wrong?',
              replies: ['It sets one faith’s ideals against another’s worst acts', 'It is too short', 'It names two religions'],
              right: 0,
              why: 'Ideals are placed beside the worst acts of another group. Compare ideals with ideals, and actions with actions, in both traditions.',
            },
            {
              do: 'Make a claim exact',
              ask: 'Which revision of “Muslims pray five times a day” is most exact?',
              replies: ['All Muslims pray five times a day', 'Many observant Muslims pray five set times a day, though practice varies', 'Muslims pray often'],
              right: 1,
              why: '“Many observant” says who, “five set times” is specific, and “practice varies” respects the real range. “All” is false, and “often” is vague.',
            },
            {
              do: 'Review the edits',
              see: 'Each fix is small: a verdict becomes a description, ideals meet ideals, and “all” becomes “many.” Together they make the writing fair and more accurate.',
            },
          ],
          record: 'In your own words: which of the three problems do you think is the commonest, and why?',
          after: 'Fair is not nice. It is accurate, and accuracy is the respect a scholar owes.',
        },
      },
      {
        say: 'Habit four: use good sources: scholars, and the community’s own texts and voices. Say which you used. A critic’s pamphlet speaks from one side.',
        board: {
          title: 'Habits 4 and 5: sources and self',
          lines: [
            'Prefer scholars and the community’s own voices',
            'Say which sources you used',
            'Say who you are when it matters: “I am not Jewish…”',
          ],
        },
      },
      { say: 'Habit five: say who you are, when it matters. “I am not Jewish; I learned this from interviews” tells readers how to weigh your account.' },
      { say: 'Fair does not mean flat. Use detail: what is eaten, said, sung and worn. Details let readers see people instead of a category.' },
      { say: 'Small marks matter too. Most style guides capitalize God, Bible, Torah and Qur’an, and lowercase “gods” and “biblical.”' },
      { say: 'A last test: would a member of the community recognize themselves in your paragraph, even if they would not share your analysis?' },
      {
        say: 'One more distinction. “Christians believe Jesus rose” is a believers’ claim, attributed. “Jesus was crucified under Pilate” is a historian’s claim.',
      },
      {
        check: {
          ask: 'A writer says “Hindus worship idols, which are only statues.” What is the main fault?',
          replies: ['It is too specific', 'It has no verb', 'It rules on what the practice really is, in place of what Hindus say it is', 'It names a religion'],
          right: 2,
          why: 'It decides for Hindus what their images are. A fair line reports their view: many Hindus see the image as a form through which the divine is present and honored.',
        },
      },
      {
        code: {
          title: 'Rewrite it fairly',
          kind: 'write',
          prompt: 'Rewrite so a believer would recognize it, in two to four sentences: “Mormons follow a strange cult book that they falsely say came from an angel.”',
          starter: 'Mormons follow a strange cult book that they falsely say came from an angel.',
          tests: [
            { name: 'Uses their name: Latter-day Saints', uses: 'latter-day saints|church of jesus christ', flags: 'i' },
            { name: 'Attributes the belief (believe, teach, hold, say)', uses: 'believe|teach|hold|according to|say that', flags: 'i' },
            { name: 'Avoids loaded words and the nickname “Mormons”', lacks: '\\bmormons\\b|strange|cult|falsely|so-called|weird|superstit', flags: 'i' },
            { name: 'Names the Book of Mormon', uses: 'book of mormon', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Use the name Latter-day Saints, and say that they believe, not that it is false.',
            'Say what they believe: that the Book of Mormon is scripture, translated by Joseph Smith, and read alongside the Bible.',
          ],
          solution: 'Latter-day Saints believe the Book of Mormon is scripture, translated by Joseph Smith from ancient records. They read it alongside the Bible. Smith taught that an angel named Moroni directed him to the records.',
          review: 'A good answer names the group as it names itself, attributes each claim with a word like believe or teach, adds a plain detail, and passes no verdict.',
          after: 'Notice nothing was lost, only the verdict. The paragraph says more, and a Latter-day Saint could read it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you write about a faith fairly without being dull or taking a side?',
          look: ['specific', 'attribute', 'sources', 'detail'],
          model: 'Be exact about whose belief it is, use neutral words and the group’s own names, compare like with like, use good sources, and add concrete details. That is accurate and lively, and it takes no side on truth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Attribute claims and be specific: say which group, and use “many” or “some” instead of “all.”',
      'Choose neutral words and the group’s own names; loaded words such as “cult” and “so-called” pass a verdict.',
      'Compare like with like: ideals with ideals, practice with practice.',
      'Use good sources, say who you are, add concrete detail, and keep believers’ claims apart from historians’ claims.',
    ],
    words: [
      { term: 'methodological agnosticism', means: 'Smart’s term for describing a faith without ruling on whether it is true' },
      { term: 'loaded word', means: 'a word that carries a verdict, such as “cult” or “so-called”' },
      { term: 'new religious movement', means: 'the scholar’s neutral term for a recent religious group' },
      { term: 'attribution', means: 'naming who holds a belief or makes a claim' },
      { term: 'like with like', means: 'comparing ideals with ideals and practice with practice' },
      { term: 'positionality', means: 'the writer’s own background, which shapes what they see' },
    ],
    homework: {
      deed: 'Write 150 words about a practice of a tradition not your own, then check it',
      how: 'Pick one holiday or practice of a tradition you do not belong to. Read two sources, one scholarly and one from the community. Write about 150 words using the five habits, then check each habit with a pencil. About thirty minutes.',
      link: 'https://pluralism.org',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rel302-5',
    title: 'Practice: three lenses on harder cases',
    minutes: 13,
    goals: [
      'Use the three-move method: describe, ask each lens, weigh',
      'Apply Durkheim, Weber and James to a messy modern case on your own',
      'Catch reductionism and other common mistakes in your own analysis',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the three lenses from lesson 1. Today you use them on harder, messier cases until the moves feel natural.',
        board: {
          title: 'REL 302 · Lesson 5: Lenses in practice',
          lines: [
            'Worked example: a Día de los Muertos altar',
            'Your turn: a big Sunday service, streamed to phones',
            'On your own: a weekend meditation retreat',
            'Then: the mistakes people really make',
          ],
        },
      },
      {
        say: 'The method has three moves. Describe the scene first. Then ask each lens its question. Then say what each one shows and what it misses.',
        board: {
          title: 'The three-move method',
          lines: [
            '1. Describe: who, what, where, when, in plain words',
            '2. Ask: Durkheim (group), Weber (meaning), James (experience)',
            '3. Weigh: what each lens shows, and what it misses',
            'Write the scene before the theory, never after',
          ],
        },
      },
      { say: 'Worked example. In many Mexican and Mexican American homes, families build an ofrenda, an altar, for Día de los Muertos on November 1 and 2.' },
      { say: 'It holds photos of the dead, marigolds called cempasúchil, candles, sugar skulls and the foods the dead loved. Families gather, cook and tell stories.' },
      {
        say: 'Each lens takes one question. Notice the last two lines: every lens leaves something out, and a good analysis says so.',
        board: {
          title: 'Worked example: the ofrenda',
          lines: [
            'Durkheim: the family gathers; shared acts bind it',
            'Weber: what do they think they are doing? Welcoming the dead',
            'James: what does a grieving daughter feel, and what changes?',
            'Misses: Durkheim alone misses the private grief',
            'Misses: James alone misses the parade and the shared food',
          ],
        },
      },
      {
        check: {
          ask: 'In the ofrenda example, which observation belongs to Weber’s lens?',
          replies: ['Families say they welcome the dead home, so they cook their favorite foods', 'The whole street joins the parade', 'One widow says she felt calm for the first time in a year', 'Marigolds cost two dollars a bunch'],
          right: 0,
          why: 'Weber asks what people think they are doing and how that shapes action. The family’s own account, welcoming the dead, explains why they cook those foods.',
        },
      },
      { say: 'Your turn. A large church streams its Sunday service. Two thousand people sing in the hall, and ten thousand more watch on phones at home.' },
      { say: 'Do not start with theory. Start by describing the hall, the stream and the chat, as plainly as a camera would.' },
      {
        lab: {
          title: 'A streamed service, three lenses',
          at: 0,
          intro: 'Come to the demonstration table. Imani has the order of service and the stream’s chat log. Work the three moves yourself.',
          steps: [
            {
              do: 'Describe before you theorize',
              ask: 'Which is a plain description, not yet a theory?',
              replies: ['The crowd was brainwashed by the lights', 'About 2,000 people sang four songs; the chat posted 600 messages', 'The service proves religion is a business'],
              right: 1,
              why: 'A description counts and reports. The other two are verdicts dressed as observations, and they skip the first move.',
            },
            {
              do: 'Ask Durkheim’s question',
              ask: 'What would Durkheim ask about the viewers at home?',
              replies: ['Does a shared screen still create collective effervescence?', 'What does the pastor earn?', 'Is the sermon true?'],
              right: 0,
              why: 'Durkheim tied the binding power of ritual to people gathered together. Whether a stream and a chat can do the same is a live question in the study of digital religion.',
            },
            {
              do: 'Ask James’s question',
              ask: 'Which is James’s question?',
              replies: ['How many people attend?', 'What does a viewer alone in a kitchen experience, and what does it change?', 'How is the church governed?'],
              right: 1,
              why: 'James looks at the individual’s experience and its fruits in a life, not at numbers or institutions.',
            },
            {
              do: 'Weigh the lenses',
              see: 'Durkheim helps with the hall, James with the viewer in the kitchen, Weber with what members say worship online means. Each lens misses something the others catch.',
            },
          ],
          record: 'In your own words: which lens did the most work for the streamed service, and what did it miss?',
          after: 'You just did all three moves without me. That is the skill.',
        },
      },
      { say: 'Weber’s question needs people’s own words. For any real case you will want an interview, and lesson 8 practices what to do with one.' },
      {
        say: 'Now the mistakes people really make. The commonest is reductionism: saying religion is “nothing but” the thing your lens sees.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Reductionism: “religion is nothing but social glue”',
            'Ruling on truth: “the dead do not really visit”',
            'One lens for everything: no lens sees the whole',
            'Theory first: forcing the scene to fit',
            'Cherry-picking: using only the details that fit',
          ],
        },
      },
      { say: 'Durkheim is sometimes read as a reductionist. You can use his question without his “nothing but.” Say “one thing this ritual does is…”' },
      {
        check: {
          ask: 'Which sentence avoids reductionism?',
          replies: ['The retreat is nothing but stress relief for the rich', 'One thing the retreat does is give people a shared schedule and silence', 'Meditation is just a trick of the brain', 'The retreat is only a business'],
          right: 1,
          why: '“One thing it does” makes a claim you can support and leaves room for others. “Nothing but,” “just” and “only” shut out every other reading.',
        },
      },
      { say: 'On your own now. A weekend Buddhist meditation retreat: forty people, silent meals, a bell before each sitting, a short evening talk.' },
      { say: 'Before you write, list three plain details. Then give each lens its question, and end with what your analysis cannot see.' },
      {
        code: {
          title: 'Three lenses on a retreat',
          kind: 'write',
          prompt: 'In four to six sentences, apply all three lenses to the silent weekend retreat, and end with one thing your analysis cannot see.',
          starter: 'The retreat is nothing but a way to relax.',
          tests: [
            { name: 'Names Durkheim', uses: 'durkheim', flags: 'i' },
            { name: 'Names Weber', uses: 'weber', flags: 'i' },
            { name: 'Names James', uses: 'james', flags: 'i' },
            { name: 'Says what the analysis misses', uses: 'cannot|misses|leaves out|does not show', flags: 'i' },
            { name: 'No “nothing but,” “just a” or “only a”', lacks: 'nothing but|just a\\b|only a\\b', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'One sentence per lens: Durkheim on the shared silence and schedule, Weber on what retreatants think they are doing, James on one person’s experience.',
            'End with a sentence like “My analysis cannot see what the silence is like from the inside unless I ask people.”',
          ],
          solution: 'Durkheim would notice that forty people keep the same silence and the same schedule, which binds them into a temporary community. Weber would ask what the retreatants think they are doing, perhaps training the mind as the Buddha taught, and how that shapes their week at home. James would look at one person’s experience in a long sitting and what it changes in her life. My analysis cannot see what the silence is like from the inside unless I ask people afterward.',
          review: 'A good answer gives each lens its own question about the same retreat, describes before it theorizes, and admits a limit without saying “nothing but.”',
          after: 'Three lenses and an honest limit. That is a scholar’s paragraph.',
        },
      },
      { say: 'Last, check your own work. Read your paragraph and underline every verdict word. Then ask: did I describe before I theorized?' },
      {
        explain: {
          ask: 'In your own words: what is reductionism, and how do you avoid it when you use a theory?',
          look: ['nothing but', 'one thing', 'lens', 'misses'],
          model: 'Reductionism is saying religion is nothing but the one thing your theory sees, such as social glue. You avoid it by saying “one thing this does is…”, using more than one lens, and naming what your analysis misses.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The three-move method: describe the scene plainly, ask each lens its question, then weigh what each shows and misses.',
      'Durkheim sees the group, Weber the participants’ meanings, James the individual’s experience; no lens sees everything.',
      'Reductionism says religion is “nothing but” one function; say “one thing it does is…” instead.',
      'Check your work: underline verdict words, and make sure the description came before the theory.',
    ],
    words: [
      { term: 'reductionism', means: 'explaining religion as “nothing but” one thing, such as social glue or brain chemistry' },
      { term: 'ofrenda', means: 'a home altar for the dead built for Día de los Muertos' },
      { term: 'digital religion', means: 'religious practice and community carried on through screens, streams and apps' },
      { term: 'cherry-picking', means: 'using only the details that fit your argument' },
      { term: 'three-move method', means: 'describe, ask each lens, then weigh what each shows and misses' },
    ],
    homework: {
      deed: 'Apply all three lenses to one event you can observe, in about 200 words',
      how: 'Pick an event you can watch freely this week: a holiday meal, a public festival, a team ritual, or a congregation’s public livestream. 1) Write five plain details. 2) Write a short paragraph for each lens. 3) Add one line on what your analysis misses. 4) Underline any verdict words and fix them. Save the page. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rel302-6',
    title: 'Practice: analyzing a ritual from start to finish',
    minutes: 13,
    goals: [
      'Break a ritual into roles, script, objects, change and meaning with a worksheet',
      'Read symbols from the participants’ point of view, not your own',
      'Catch the mistake of forcing a pattern that does not fit',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you van Gennep, Turner and symbols. Today you use them as a full worksheet on real rituals, the way a scholar plans a paper.',
        board: {
          title: 'REL 302 · Lesson 6: A ritual, start to finish',
          lines: [
            'The ritual worksheet: six questions',
            'Worked example: a Jewish wedding',
            'Your turn: prayer beads in three traditions',
            'On your own: a Hindu sacred thread ceremony',
          ],
        },
      },
      {
        say: 'Here is the worksheet. Use it on any ritual, religious or not.',
        board: {
          title: 'The ritual worksheet',
          lines: [
            '1. Who takes part, and in what roles?',
            '2. What is done, in order? (the script)',
            '3. Which objects, words and gestures carry meaning?',
            '4. What changes, and for whom? (status, mood, bond)',
            '5. What do participants say it means? (emic)',
          ],
        },
      },
      { say: 'Question six is yours: which theory helps, and where does it strain? That is the etic step, and it always comes last.' },
      { say: 'Worked example: a traditional Jewish wedding. The couple stands under a chuppah, a canopy that many explain as a sign of the new home.' },
      { say: 'A ketubah, a marriage contract, is signed and read. Seven blessings are said. At the end the groom breaks a glass, and guests shout “Mazel tov!”' },
      {
        say: 'Here is the worksheet filled in. Read the last line carefully.',
        board: {
          title: 'Worked example: the wedding',
          lines: [
            'Roles: couple, officiant (often a rabbi), witnesses, guests',
            'Objects: chuppah, ketubah, rings, a glass',
            'Change: two people become a household before the community',
            'Emic: many say the glass recalls the Temple’s destruction',
            'Strain: the three phases blur; much happens at once',
          ],
        },
      },
      { say: 'Van Gennep’s pattern is a tool, not a law. When the phases blur, say so. Forcing a fit is a classic mistake.' },
      {
        check: {
          ask: 'A guest says the broken glass is “just for luck.” The couple says it recalls the destruction of the Temple. How should you report this?',
          replies: ['Pick the meaning you find more interesting', 'Report both, attributed: meanings vary among participants', 'Say the guest is wrong', 'Leave the glass out'],
          right: 1,
          why: 'Symbols carry several meanings at once. You report who says what. Variation among participants is data, not a mistake to fix.',
        },
      },
      { say: 'Your turn, at the prayer case. Prayer beads appear across traditions. The objects look alike, but the rituals around them differ.' },
      {
        lab: {
          title: 'Prayer beads in three traditions',
          at: 2,
          intro: 'Come to the prayer case. Imani has laid out a rosary, a mala and a misbaha. Read each as part of a ritual, not just as an object.',
          steps: [
            {
              do: 'Look at the rosary',
              see: 'A Catholic rosary has five sets of ten beads, called decades, plus a few more. On each decade a person says the Hail Mary ten times while thinking about an event in the lives of Jesus and Mary.',
            },
            {
              do: 'Look at the mala',
              see: 'A Hindu or Buddhist mala often has 108 beads. A person may repeat a mantra or a name of the divine once for each bead, moving the beads with the fingers.',
            },
            {
              do: 'Look at the misbaha',
              see: 'A Muslim misbaha, or tasbih, often has 33 or 99 beads. A common practice after prayer is to say “Glory be to God,” “Praise be to God” and “God is greatest” about 33 times each.',
            },
            {
              do: 'Compare the three',
              ask: 'What is the fairest conclusion from the three strands?',
              replies: ['They are really the same ritual with different names', 'A similar object serves different words, aims and meanings in each tradition', 'The rosary is the original and the others copied it'],
              right: 1,
              why: 'The shared form, counting repetitions, is real, but each tradition gives it its own words and purpose. Calling them “the same” erases what participants say.',
            },
          ],
          record: 'In your own words: what do the three bead practices share, and what is different?',
          after: 'Same shape, different scripts. That is why question five, what participants say, is never optional.',
        },
      },
      {
        say: 'Now the mistakes people make in ritual analysis, and how to catch them.',
        board: {
          title: 'Mistakes in ritual analysis',
          lines: [
            'Forcing three phases on every ritual',
            'Reading a symbol with your own meaning',
            'Calling two rituals “the same” because they look alike',
            'Treating one family’s practice as the whole tradition',
            'Fix: check each claim against what participants say',
          ],
        },
      },
      { say: 'On your own now. The upanayana is a Hindu sacred thread ceremony, held in some communities when a child begins sacred study. Some now include girls.' },
      { say: 'The child receives a sacred thread worn over the left shoulder, learns the Gayatri mantra from a teacher, and is called “twice-born.”' },
      {
        code: {
          title: 'A ritual analysis paragraph',
          kind: 'write',
          prompt: 'In four to six sentences, analyze the sacred thread ceremony: name a phase, a symbol, what changes, and where van Gennep’s pattern fits or strains.',
          starter: 'This is a primitive ritual about a string.',
          tests: [
            { name: 'Names van Gennep', uses: 'van gennep', flags: 'i' },
            { name: 'Names a phase', uses: 'separation|transition|liminal|incorporation', flags: 'i' },
            { name: 'Names a symbol (the thread or the mantra)', uses: 'thread|mantra|symbol', flags: 'i' },
            { name: 'Says where the pattern fits or strains', uses: 'fits|strain|blur|does not', flags: 'i' },
            { name: 'No loaded words', lacks: 'primitive|superstit|nothing but|strange', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Walk through the worksheet: who, what is done, which symbols, what changes, what participants call it.',
            'End with a sentence on van Gennep, such as “The pattern fits fairly well, but I would ask families how they describe the steps.”',
          ],
          solution: 'In the sacred thread ceremony, a child is set apart from ordinary childhood, which fits van Gennep’s separation. Learning the Gayatri mantra from a teacher is a transition, a time between statuses. The thread, worn over the left shoulder, is a symbol of the new status of a student of sacred texts. Participants call the result being “twice-born,” so what changes is the child’s religious standing. The pattern fits fairly well, but I would ask families how they themselves describe the steps.',
          review: 'A good answer uses the worksheet, reports the community’s own word “twice-born,” and treats van Gennep as a tool to test, not a law.',
          after: 'Worksheet, symbol, change, and a test of the theory. That is a full ritual analysis in miniature.',
        },
      },
      {
        check: {
          ask: 'Your draft says “all Hindus perform the sacred thread ceremony.” What is wrong?',
          replies: ['Nothing; it is specific', 'It sweeps: the ceremony belongs to some communities and families, not all', 'It should say “all Indians”', 'It is too short'],
          right: 1,
          why: 'The ceremony is traditional in some communities and families, and practice varies widely. “Some” or “in many families” is accurate; “all Hindus” is false.',
        },
      },
      { say: 'Check your own work with one question: could a participant read your paragraph and say, “Yes, that is what we do”?' },
      {
        note: {
          prompt: 'Copy the six-question ritual worksheet into your notebook, in your own words.',
          example: '1. Who takes part, and in what roles?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The ritual worksheet asks about roles, script, symbols, change, participants’ meanings, and last of all which theory helps.',
      'Van Gennep’s phases are a tool to test, not a law; when phases blur, say so.',
      'A similar object, like prayer beads, can carry different words and meanings in each tradition.',
      'Report several meanings with attribution, and never let one family stand for a whole tradition.',
    ],
    words: [
      { term: 'chuppah', means: 'the canopy a Jewish couple stands under at their wedding' },
      { term: 'ketubah', means: 'a Jewish marriage contract, signed and read at the wedding' },
      { term: 'mala', means: 'a string of prayer beads, often 108, used in Hindu and Buddhist practice' },
      { term: 'misbaha', means: 'Muslim prayer beads, also called tasbih, often of 33 or 99 beads' },
      { term: 'upanayana', means: 'the Hindu sacred thread ceremony that marks the start of sacred study' },
      { term: 'twice-born', means: 'the status of one who has received the sacred thread' },
    ],
    homework: {
      deed: 'Fill in the six-question ritual worksheet for one ritual you can see',
      how: 'Choose a ritual you can observe or have taken part in: a wedding, a graduation, a holiday meal, or a service streamed publicly. Answer the six worksheet questions in writing, quoting at least one participant’s own words if you can (ask first). Mark where van Gennep fits and where he strains. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rel302-7',
    title: 'Practice: reading a myth closely',
    minutes: 13,
    goals: [
      'Read a myth with five questions: teller, story, use, enactment, comparison',
      'Explain what a myth does for those who tell it',
      'Compare two myths without ranking or merging them',
    ],
    steps: [
      {
        say: 'Lesson 2 said a myth is a sacred story. Today you read myths closely, the way a scholar reads a source: slowly, with questions.',
        board: {
          title: 'REL 302 · Lesson 7: Reading a myth',
          lines: [
            'Five questions for any myth',
            'Worked example: Holika and Prahlad, told at Holi',
            'Your turn: the Buddha’s Four Sights',
            'Mistakes: “just a story” and “they are all the same”',
          ],
        },
      },
      {
        say: 'Here are the five questions. Keep them beside you whenever you read a sacred story.',
        board: {
          title: 'Five questions for a myth',
          lines: [
            '1. Who tells it, to whom, and when?',
            '2. What happens? Retell it plainly',
            '3. What does it explain or justify? (Malinowski’s charter)',
            '4. Where is it acted out? (ritual, festival, art)',
            '5. What does a comparison show, and what does it hide?',
          ],
        },
      },
      { say: 'Worked example. Many Hindus tell of Prahlad, a boy devoted to the god Vishnu, whose father, a demon king, demanded to be worshiped himself.' },
      { say: 'The king’s sister Holika, said to be safe from fire, sat with Prahlad in a bonfire. Holika burned, and Prahlad came out unharmed.' },
      { say: 'On the night before Holi, many communities light bonfires for Holika Dahan. The story is told, and the fire acts it out.' },
      {
        say: 'Now the five questions, put to that story.',
        board: {
          title: 'Worked example: Holika and Prahlad',
          lines: [
            'Told by families and priests, every spring, at Holi',
            'Explains the bonfire: devotion is protected',
            'Acted out: Holika Dahan, the bonfire the night before',
            'Tellers stress devotion, or good over evil',
            'Compare carefully: not every fire story means the same',
          ],
        },
      },
      {
        check: {
          ask: 'Which reading best fits Malinowski’s idea of myth as a charter?',
          replies: ['The story explains and justifies why families light a bonfire before Holi', 'The story is false because people burn', 'The story is an early science of fire', 'The story is just entertainment for children'],
          right: 0,
          why: 'A charter story tells where a custom began and why it matters. The Holika story grounds the bonfire rite.',
        },
      },
      { say: 'Mircea Eliade said myths tell of a sacred time of beginnings, and that ritual lets people step back into it. He is debated, but often useful.' },
      { say: 'Your turn. Buddhists tell how Prince Siddhartha, raised in comfort, left the palace and saw an old man, a sick man, a corpse and a wandering holy man.' },
      {
        lab: {
          title: 'The Four Sights, five questions',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has a children’s book and a temple mural print of the Four Sights. Put the five questions to them.',
          steps: [
            {
              do: 'Retell it plainly',
              see: 'Siddhartha sees old age, sickness and death, which his father had hidden from him. Then he sees a calm wandering ascetic. Soon he leaves home to seek an end to suffering.',
            },
            {
              do: 'Ask what it explains',
              ask: 'What does the story most clearly explain or justify for Buddhists?',
              replies: ['Why the Buddha left home, and why suffering is where the path begins', 'Why palaces are bad', 'How old the Buddha was'],
              right: 0,
              why: 'It grounds a core teaching: life involves suffering (dukkha), and the path begins by facing it. That is the myth working as a charter.',
            },
            {
              do: 'Find where it is acted out',
              ask: 'Where would you look for this story in practice?',
              replies: ['Only in printed books', 'In festivals like Vesak, in temple art and in teaching children and new monks', 'Nowhere; it is only read'],
              right: 1,
              why: 'Vesak, kept by many Buddhists, marks the Buddha’s birth, awakening and death. Murals and teaching retell the Four Sights.',
            },
            {
              do: 'Set the history question aside',
              see: 'Historians debate which details of the Buddha’s life are early. As a reader of myth you need not settle that; you study what the story does for those who tell it.',
            },
          ],
          record: 'In your own words: what does the Four Sights story do for those who tell it?',
          after: 'You read a sacred story closely and took no side on its history. That is the method.',
        },
      },
      { say: 'Notice how much the story does: it explains a teaching, fills a festival and teaches children. That is what “a sacred story” means in practice.' },
      {
        say: 'Now the mistakes people really make with myth.',
        board: {
          title: 'Mistakes in reading myth',
          lines: [
            '“Just a story”: misses what it does for its tellers',
            '“They are all the same”: erases each meaning',
            'One version only: myths have many tellings',
            'Ranking: “ours is deeper than theirs”',
            'Fix: name the teller and the version you read',
          ],
        },
      },
      { say: 'Myths come in many versions. The Holika story differs by region, and the Four Sights is told differently in different texts. Always name your version.' },
      {
        check: {
          ask: 'A student writes: “Holika and the Four Sights are the same myth about good and evil.” What is the main fault?',
          replies: ['It names two traditions', 'It merges two stories with different points, erasing what each community says', 'It is too exact', 'It should give dates'],
          right: 1,
          why: 'Holika is about devotion protected; the Four Sights is about facing suffering. A comparison should show differences as clearly as likenesses.',
        },
      },
      {
        code: {
          title: 'Compare two myths fairly',
          kind: 'write',
          prompt: 'In four to six sentences, compare the Holika story and the Four Sights: one likeness, one difference, and what each does for its tellers. Do not rank them.',
          starter: 'The Buddhist story is deeper than the Hindu one.',
          tests: [
            { name: 'Names the Holika story', uses: 'holika|prahlad', flags: 'i' },
            { name: 'Names the Four Sights', uses: 'four sights|siddhartha', flags: 'i' },
            { name: 'States a likeness', uses: 'both|alike|similar|like each other', flags: 'i' },
            { name: 'States a difference', uses: 'differ|difference|while|whereas', flags: 'i' },
            { name: 'Does not rank or dismiss', lacks: 'better|deeper|superior|more true|just a story|primitive', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Likeness: both are sacred stories that explain something people still do. Difference: what each one is about.',
            'Try “The two differ in their point: one celebrates protection, while the other begins a search for release.”',
          ],
          solution: 'Both the Holika story and the Four Sights are sacred stories told to explain something people still do. In the Holika story, told at Holi, devotion to Vishnu protects Prahlad, and the bonfire acts that out. The Four Sights shows Siddhartha meeting old age, sickness and death, which grounds the Buddhist teaching about suffering. The two differ in their point: one celebrates protection, while the other begins a search for release. Each does its own work for its tellers.',
          review: 'A good answer names a real likeness and a real difference, keeps each story tied to its tellers and its practice, and ranks neither.',
          after: 'Likeness and difference, side by side, and no winner. That is fair comparison.',
        },
      },
      { say: 'Check your own work: did you name the version, keep the tellers in view, and show a difference as clearly as a likeness?' },
      {
        explain: {
          ask: 'In your own words: why should a scholar name which version of a myth she read?',
          look: ['version', 'tellers', 'different', 'region'],
          model: 'Myths are told in many versions by different communities, regions and texts. Naming your version shows readers what your reading rests on, and keeps you from treating one telling as the whole tradition.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Five questions for a myth: who tells it, what happens, what it explains, where it is acted out, and what a comparison shows.',
      'A myth often works as a charter: it explains and justifies a rite, like the Holika bonfire before Holi.',
      'Myths have many versions, so name the teller and the version you read.',
      'Compare without ranking or merging: show differences as clearly as likenesses.',
    ],
    words: [
      { term: 'charter', means: 'Malinowski’s word for a myth that explains and justifies a custom' },
      { term: 'Holika Dahan', means: 'the bonfire lit the night before Holi, recalling Holika and Prahlad' },
      { term: 'Four Sights', means: 'old age, sickness, death and a holy man, seen by Siddhartha before he left home' },
      { term: 'dukkha', means: 'the Buddhist term for suffering or unsatisfactoriness' },
      { term: 'Vesak', means: 'a festival that, for many Buddhists, marks the Buddha’s birth, awakening and death' },
      { term: 'sacred time', means: 'Eliade’s term for the time of beginnings that ritual lets people re-enter' },
    ],
    homework: {
      deed: 'Read one sacred story in two versions and answer the five questions',
      how: 'Choose a sacred story from any tradition: a creation story, a flood, or a festival story. Find two tellings, one from a scholarly reference and one from the community’s own source, such as a temple or church website. Answer the five questions in a page, noting where the versions differ. Do not rank them. About thirty minutes.',
      link: 'https://www.britannica.com/topic/myth',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rel302-8',
    title: 'Practice: coding field notes and interviews',
    minutes: 13,
    goals: [
      'Code a short transcript and group the codes into a theme',
      'Test a finding with a negative case and a member check',
      'Write a finding with a quote and a limit that does not overclaim',
    ],
    steps: [
      {
        say: 'Lesson 3 taught you to gather notes and interviews. Now you have pages of words. Today: how scholars turn raw notes into a finding, and check it.',
        board: {
          title: 'REL 302 · Lesson 8: From notes to findings',
          lines: [
            'Coding: label each passage with what it is about',
            'Themes: codes that keep coming back',
            'Testing: negative cases and member checks',
            'Writing: a finding, a quote, a limit',
          ],
        },
      },
      {
        say: 'Step one is coding. A code is a short label you put on a passage, like “food,” “family duty” or “doubt.”',
        board: {
          title: 'Coding, step by step',
          lines: [
            '1. Read everything once without marking',
            '2. Label passages with short codes, in the margin',
            '3. Group the codes into themes',
            '4. Write a memo: what you think, and why',
            '5. Go back and look for what does not fit',
          ],
        },
      },
      { say: 'Start with the people’s own words, called in vivo codes. If a volunteer says “it keeps me honest,” that phrase can be a code.' },
      { say: 'Codes can also be your own analytic words, like “reciprocity.” Mark which are theirs and which are yours: emic and etic again.' },
      { say: 'Worked example. Volunteers at a mosque’s community iftar during Ramadan were interviewed. Here are four lines and their codes.' },
      {
        say: 'Look at how short the codes are. Then look at the theme: it names a pattern across people, not one person’s line.',
        board: {
          title: 'Worked example: iftar volunteers',
          lines: [
            '“My mother cooked for this; now I do.” → family duty',
            '“Strangers become friends over dates.” → welcome',
            '“I fast, so I know hunger a little.” → empathy',
            '“Honestly, I come for my friends.” → friendship',
            'Theme: the meal builds bonds outward from family',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a good code for the line “Strangers become friends over dates”?',
          replies: ['Welcome', 'Muslims are friendly people', 'The volunteer is lonely', 'Dates are healthy'],
          right: 0,
          why: 'A code is a short label for what the passage is about. The others make claims the line cannot support: about a whole group, a feeling or nutrition.',
        },
      },
      { say: 'Your turn. Imani has a short transcript from a volunteer at a Catholic parish food pantry. Code it, then find the theme.' },
      {
        lab: {
          title: 'Code the transcript',
          at: 0,
          intro: 'Come to the demonstration table. Imani has printed the transcript with wide margins. Read it once, then code it line by line.',
          steps: [
            {
              do: 'Read the whole transcript',
              see: '“I started after my husband died. Mass on Sunday, pantry on Tuesday. Father says faith without works is dead. Mostly I like the people. Some weeks I am tired and do not want to come.”',
            },
            {
              do: 'Code “faith without works is dead”',
              ask: 'Which code fits that line best?',
              replies: ['Religious teaching as a reason', 'Grief', 'Complaining about the priest'],
              right: 0,
              why: 'She cites a teaching, from the Letter of James in the New Testament, as a reason for her work. “Religious teaching as a reason” labels it without adding a verdict.',
            },
            {
              do: 'Code “Some weeks I am tired”',
              ask: 'What is this line, for your analysis?',
              replies: ['A line to skip, because it does not fit', 'A negative case: it complicates a neat story of pure devotion', 'Proof that she does not believe'],
              right: 1,
              why: 'A line that does not fit your theme is precious. Report it. It keeps your finding honest and shows that real life is mixed.',
            },
            {
              do: 'Name a theme',
              ask: 'Which theme fits her transcript best?',
              replies: ['Service mixes faith, grief, friendship and fatigue', 'She volunteers only for religious reasons', 'Catholics volunteer more than others'],
              right: 0,
              why: 'It covers all her codes, including the negative case. The second ignores lines, and the third claims something about a group from one person.',
            },
          ],
          record: 'In your own words: why is a line that does not fit worth keeping?',
          after: 'That is real qualitative analysis. Researchers do the same with hundreds of pages, in a spreadsheet or a program such as NVivo.',
        },
      },
      { say: 'In professional work, codes live in a codebook: each code, what it means, and an example. A second coder can then check your work.' },
      {
        say: 'Now test your reading before you trust it.',
        board: {
          title: 'Testing a finding',
          lines: [
            'Negative cases: look for what does not fit, and report it',
            'Member check: ask a participant if your summary rings true',
            'Audit trail: keep notes on how you reached each code',
            'Count with care: “four of six” beats “most”',
            'Never generalize from a few people to a whole faith',
          ],
        },
      },
      { say: 'A member check is simple: show a participant your summary and ask, “Did I get this right? What did I miss?” Their correction is data too.' },
      { say: 'The commonest mistake is overclaiming. Six volunteers at one mosque tell you about those six. They do not tell you what Muslims in general think.' },
      {
        check: {
          ask: 'You interviewed six volunteers at one gurdwara. Which finding is stated fairly?',
          replies: ['Sikhs serve langar because of equality', 'Four of the six volunteers I interviewed linked serving langar to equality', 'All Sikhs think the same about langar', 'Langar is basically a soup kitchen'],
          right: 1,
          why: 'It counts exactly and limits the claim to the people interviewed. The others generalize to a whole faith or swap the community’s meaning for an outsider’s label.',
        },
      },
      {
        code: {
          title: 'Write a finding',
          kind: 'write',
          prompt: 'In three to five sentences, write one finding from the pantry transcript: a theme, one short quote, the negative case and a limit on the claim.',
          starter: 'Catholics volunteer because of their faith.',
          tests: [
            { name: 'Quotes her words', uses: '“|"' },
            { name: 'Reports the negative case (tired)', uses: 'tired|negative case|does not fit|complicat', flags: 'i' },
            { name: 'Limits the claim to this volunteer', uses: 'one volunteer|one interview|one person|this volunteer|single', flags: 'i' },
            { name: 'Does not generalize to all Catholics', lacks: '\\ball catholics\\b|every catholic|catholics always|nothing but', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Open with the theme for this volunteer, then quote her line about faith and works.',
            'Add the line about being tired as the complication, and end with “This finding comes from one interview, so…”',
          ],
          solution: 'For this volunteer, service at the pantry mixes faith, grief and friendship. She ties it to a teaching: “faith without works is dead.” She also says some weeks she is tired and does not want to come, which complicates a picture of pure devotion. This finding comes from one interview, so it describes one volunteer and not Catholics in general.',
          review: 'A good finding states a theme, backs it with an exact quote, reports the negative case and limits the claim to the people actually interviewed.',
          after: 'Theme, evidence, complication, limit. That is how a finding should read.',
        },
      },
      { say: 'Check your own work before you hand it in: is every claim tied to a quote or a count, and does the limit sentence say who it is about?' },
      {
        note: {
          prompt: 'List the five steps of coding and the two main tests of a finding, in your own words.',
          example: '1. Read it all once without marking…',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Coding labels passages with short codes; codes that keep coming back are grouped into themes.',
      'In vivo codes use the people’s own words; analytic codes are yours. Mark which is which.',
      'Test a finding with negative cases, member checks and an audit trail.',
      'Count exactly and limit the claim to the people you studied; never generalize to a whole faith.',
    ],
    words: [
      { term: 'code', means: 'a short label for what a passage of notes or transcript is about' },
      { term: 'in vivo code', means: 'a code taken from the participant’s own words' },
      { term: 'theme', means: 'a pattern that several codes and people share' },
      { term: 'negative case', means: 'evidence that does not fit your emerging finding' },
      { term: 'member check', means: 'asking participants whether your summary of them is accurate' },
      { term: 'audit trail', means: 'a record of how you reached each code and finding' },
      { term: 'codebook', means: 'a list of codes with their meanings and an example of each' },
    ],
    homework: {
      deed: 'Code an interview transcript and write one finding with a quote and a limit',
      how: '1) Take your interview notes from lesson 3, or a free oral history interview online (StoryCorps has many; code ten minutes of it). 2) Code each passage in the margin. 3) Group the codes into two themes. 4) Find one negative case. 5) Write a four- or five-sentence finding with a quote and a limit. Save it. About thirty-five minutes.',
      link: 'https://storycorps.org',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rel302-9',
    title: 'On the job: a hospital chaplain’s visit',
    minutes: 13,
    goals: [
      'Describe how a hospital chaplain serves patients of every faith and none',
      'Use the FICA questions to take a brief spiritual history respectfully',
      'Write a short, factual chart note for the care team',
    ],
    steps: [
      {
        say: 'Unit 3 is the work itself. Today you shadow a hospital chaplain. Chaplains use this class’s skills every day: listening, fairness and good notes.',
        board: {
          title: 'REL 302 · Lesson 9: The chaplain’s rounds',
          lines: [
            'The case: a patient after surgery asks for help to pray',
            'The tool: the FICA spiritual history',
            'The ethics: the patient’s faith, not yours',
            'The deliverable: a short chart note',
          ],
        },
      },
      { say: 'Many U.S. hospitals employ chaplains. Board-certified ones usually hold a graduate theology degree and four units of Clinical Pastoral Education.' },
      { say: 'A chaplain serves everyone: people of every faith and of none. Her job is to support the patient’s own beliefs, never to recruit him to hers.' },
      {
        say: 'The case. Mr. Rahman, 68, had hip surgery yesterday. His nurse pages the chaplain: he seems upset and asked how to pray from bed.',
        board: {
          title: 'The case: Mr. Rahman, bed 12',
          lines: [
            'Age 68, one day after hip surgery',
            'Muslim; normally prays five times a day',
            'Cannot stand or kneel yet',
            'Ramadan begins next week; he is on pain medicine',
            'Nurse’s note: “upset, asked about prayer”',
          ],
        },
      },
      {
        say: 'Many chaplains use a short guide called FICA, from Dr. Christina Puchalski. It is four open topics, not a script.',
        board: {
          title: 'FICA: a brief spiritual history',
          lines: [
            'F: Faith and belief. What gives your life meaning?',
            'I: Importance. How important is it to you now?',
            'C: Community. Is there a community that supports you?',
            'A: Address in care. How would you like us to help?',
          ],
        },
      },
      { say: 'Notice the skills from lesson 3: open questions, nothing leading, real listening. FICA works because the patient says what matters in his own words.' },
      { say: 'FICA works for someone with no religion too. “What gives your life meaning?” has an answer for nearly everyone: family, nature, work, art.' },
      {
        check: {
          ask: 'Mr. Rahman asks the chaplain whether he must fast in Ramadan while on medication. What is her best response?',
          replies: ['Tell him firmly that he must fast', 'Tell him fasting is unhealthy and he should skip it', 'Listen, offer to call an imam, and send the medicine question to his doctor', 'Change the subject'],
          right: 2,
          why: 'She supports without ruling. The Qur’an (2:184) lets the sick make up missed fasts later, but his imam and his doctor answer for their own fields. She connects him to both.',
        },
      },
      {
        lab: {
          title: 'Prayer from a hospital bed',
          at: 2,
          intro: 'Come to the prayer case. Imani has a prayer rug, a compass card and a misbaha. Plan with me how to help Mr. Rahman pray.',
          steps: [
            {
              do: 'Ask before you act',
              ask: 'What should the chaplain do first?',
              replies: ['Ask Mr. Rahman what he usually does and what he would like', 'Bring a prayer rug and lay it on the bed', 'Tell him which way to face and leave'],
              right: 0,
              why: 'The patient is the expert on his own practice. Asking first follows FICA’s last question: how would you like us to help?',
            },
            {
              do: 'Find the direction',
              see: 'Muslims face the Kaaba in Mecca to pray; the direction is the qibla. From most of the U.S. it lies to the northeast. A compass app can find it, and staff can mark it if he wants.',
            },
            {
              do: 'Adapt the posture',
              ask: 'He cannot stand or kneel. What do Muslim teachers widely say?',
              replies: ['He must wait until he can stand', 'Prayer may be done sitting or lying down, with small gestures, when one cannot stand', 'He should skip prayer while in hospital'],
              right: 1,
              why: 'Islamic teaching widely allows the sick to pray seated or lying down, using small movements of the head. An imam’s visit lets him hear it from his own tradition.',
            },
            {
              do: 'Plan the washing',
              see: 'Before prayer, Muslims wash (wudu). If water is hard to use in bed, a basin can help, and many teachers allow a dry form, tayammum. The nurse can bring a basin.',
            },
          ],
          record: 'In your own words: why does the chaplain ask before she brings anything?',
          after: 'Small, practical help, offered on his terms. That is much of chaplaincy.',
        },
      },
      {
        say: 'Now the chart note. Chaplains write brief notes in the medical record so the team knows what was done. Keep it factual and short.',
        board: {
          title: 'A chaplain’s chart note',
          lines: [
            'Who asked, and why (the referral)',
            'What the patient said matters, briefly',
            'What you did',
            'The plan: follow-up, referrals, needs for the team',
            'Leave out sermons, guesses and private details',
          ],
        },
      },
      { say: 'The record is protected health information, guarded in the U.S. by HIPAA. Write only what the team needs, and never discuss patients outside it.' },
      {
        check: {
          ask: 'Which line belongs in the chart note?',
          replies: ['Patient is a very devout man, unlike most Muslims', 'Patient asked for help praying in bed; qibla marked; imam visit requested', 'I explained why his faith is beautiful', 'He seems scared of dying, I think'],
          right: 1,
          why: 'It is factual and useful: what he asked, what was done, the plan. The others pass judgment, preach or guess at feelings.',
        },
      },
      { say: 'Know your limits. A chaplain does not diagnose, prescribe or give legal advice. When a belief affects treatment, the doctors and ethics team lead.' },
      { say: 'Ethics in the room: ask before you pray with someone, and pray in words of their tradition, or in silence. Never assume.' },
      {
        code: {
          title: 'The chart note',
          kind: 'write',
          prompt: 'Write a chaplain’s chart note for Mr. Rahman in three to five sentences: the referral, what he said, what you did and the plan.',
          starter: 'The patient is very devout and I think he is scared.',
          tests: [
            { name: 'Says who referred him (the nurse)', uses: 'nurse|referr|paged', flags: 'i' },
            { name: 'Mentions prayer', uses: 'pray', flags: 'i' },
            { name: 'Mentions the imam', uses: 'imam', flags: 'i' },
            { name: 'Gives a plan', uses: 'plan|follow|tomorrow', flags: 'i' },
            { name: 'No judgments or guesses', lacks: 'devout|beautiful|I think|seems scared|true faith', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Start with “Referred by nurse after patient asked…”, then one sentence on what he said matters to him.',
            'Say what you did (posture, qibla marked with his permission), then “Plan: imam visit requested…”',
          ],
          solution: 'Referred by nurse after patient asked how to pray from bed. Patient said daily prayer matters to him and he is worried about Ramadan next week. Discussed praying seated or lying down; qibla direction marked with his permission. Plan: imam visit requested for tomorrow, and his fasting question passed to his doctor.',
          review: 'A good note is short and factual: the referral, the patient’s own concern, what was done and a clear plan, with no judgment of his faith.',
          after: 'The next chaplain or nurse can act on that note at once.',
        },
      },
      { say: 'The handoff matters as much as the visit. If the next shift knows the plan, Mr. Rahman does not have to explain himself again.' },
      {
        note: {
          prompt: 'Write the four FICA topics, and one rule a chaplain follows about her own beliefs.',
          example: 'F: Faith and belief. What gives your life meaning?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Hospital chaplains serve people of every faith and none; board-certified chaplains usually have a theology degree and four units of CPE.',
      'FICA covers faith, importance, community and how to address it in care, through open questions.',
      'The chaplain supports the patient’s own practice, asks before acting and refers medical and religious-law questions onward.',
      'A chart note is short and factual: referral, concern, action, plan. It is protected health information.',
    ],
    words: [
      { term: 'chaplain', means: 'a trained spiritual caregiver who serves people in a hospital, prison, school or the military' },
      { term: 'Clinical Pastoral Education', means: 'supervised training in spiritual care, done in units, often in hospitals (CPE)' },
      { term: 'FICA', means: 'a four-part spiritual history: faith, importance, community, address in care' },
      { term: 'qibla', means: 'the direction of the Kaaba in Mecca, which Muslims face to pray' },
      { term: 'wudu', means: 'the washing Muslims do before prayer' },
      { term: 'tayammum', means: 'a dry form of ritual washing allowed when water cannot be used' },
      { term: 'chart note', means: 'a brief entry in a patient’s medical record' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of health information' },
    ],
    homework: {
      deed: 'Answer FICA for yourself and make a one-page care sheet for one tradition',
      how: '1) Answer the four FICA questions about your own life, privately, in a few lines each, so you know how they feel to answer. 2) Pick one tradition. From two reliable sources, a scholarly reference and the community’s own site, write a one-page sheet a hospital visitor could use: prayer, diet, modesty, holy days. 3) Add a line that practice varies and each patient should be asked. About thirty-five minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rel302-10',
    title: 'On the job: labeling sacred objects in a museum',
    minutes: 13,
    goals: [
      'Write a museum label with a tombstone line and a short text',
      'Check facts against the object file and consult the community',
      'Name the duties museums have toward sacred objects, including NAGPRA',
    ],
    steps: [
      {
        say: 'Today you work at a small city museum. The curator is installing a case called “Faith at Home” and needs labels by Friday.',
        board: {
          title: 'REL 302 · Lesson 10: The museum label',
          lines: [
            'The case: three objects from three living traditions',
            'The tool: the label, a tombstone line plus text',
            'The ethics: consult, present tense, no “exotic”',
            'The deliverable: a short label and an email',
          ],
        },
      },
      { say: 'Museums tell the public what objects mean. A careless label can teach a stereotype to thousands of visitors. A good one teaches respect.' },
      {
        say: 'A museum label has two parts: a tombstone line of facts, and a short text.',
        board: {
          title: 'Anatomy of a label',
          lines: [
            'Tombstone: name, tradition, place, date, material',
            'Credit line: how the museum got it',
            'Text: what it is, how it is used, why it matters',
            'Often about 50 to 75 words: short enough to read standing',
            'Present tense for living traditions',
          ],
        },
      },
      { say: 'The first object: a Tibetan Buddhist prayer wheel. Inside is a roll of paper printed many times with the mantra Om mani padme hum.' },
      { say: 'Users turn it clockwise. Many Tibetan Buddhists say each turn spreads the mantra’s blessing, like saying it aloud, and builds merit.' },
      { say: 'The second: a mezuzah case. It holds a small handwritten parchment of verses from Deuteronomy, including the Shema. Many Jews fix one to a doorpost.' },
      { say: 'The third, an Ethiopian Orthodox hand cross, is for your homework. Priests use crosses like it to bless people, who often kiss the cross.' },
      {
        check: {
          ask: 'Which label sentence fits a living tradition best?',
          replies: ['Tibetans once believed spinning the wheel helped them.', 'Many Tibetan Buddhists turn wheels like this, saying each turn spreads blessing.', 'This exotic wheel shows primitive Tibetan magic.', 'This wheel was used by Tibetans long ago.'],
          right: 1,
          why: 'Present tense and “many” show a living practice, and the belief is attributed. “Once believed” and “long ago” put a living tradition in the past; “exotic” and “primitive” are loaded.',
        },
      },
      {
        lab: {
          title: 'Check the objects before you write',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has the case’s replicas and the museum’s file on each. A label starts with checking facts.',
          steps: [
            {
              do: 'Open the mezuzah file',
              see: 'The file says: case, carved olive wood, Jerusalem, about 1990; scroll missing. Gift of a local family. The donor’s letter says it hung on her grandmother’s door in Brooklyn.',
            },
            {
              do: 'Check the scroll detail',
              ask: 'The scroll is missing. What should the label say?',
              replies: ['Nothing about the scroll', 'That a mezuzah case normally holds a handwritten parchment, which this one has lost', 'That the scroll was stolen'],
              right: 1,
              why: 'Say what is normal and what is true of this object. Do not guess why the scroll is missing; the file does not say.',
            },
            {
              do: 'Spot a protected category',
              ask: 'A donor offers a Native American ceremonial pipe found in an attic. What must the museum do?',
              replies: ['Display it at once with a nice label', 'Check its duties under NAGPRA and consult the tribe before any display', 'Sell it at auction'],
              right: 1,
              why: 'NAGPRA (1990), with new rules in 2024, requires museums that get federal funds to consult tribes, and to get consent before showing sacred or cultural items. A curator does not decide alone.',
            },
            {
              do: 'Ask the community',
              see: 'The curator emails a local rabbi and a Tibetan Buddhist center: “Here is our draft label. Is anything wrong or missing?” Both answer within a week, with two small fixes.',
            },
          ],
          record: 'In your own words: why does the curator send drafts to the communities themselves?',
          after: 'That is consultation. It is standard in good museums now, and in some cases it is the law.',
        },
      },
      {
        say: 'Here are the label mistakes museums really make.',
        board: {
          title: 'Label mistakes to catch',
          lines: [
            'Past tense for a living tradition: “they believed”',
            'Loaded words: exotic, primitive, fetish, idol',
            'One meaning for all: “Jews believe” vs. “many Jews”',
            'Guesses printed as facts: date, use, owner',
            'No consultation with the community',
          ],
        },
      },
      { say: 'Think about display itself, too. Some communities ask that certain objects not be shown at all, or only with care. A good museum asks and listens.' },
      {
        check: {
          ask: 'The prayer wheel’s date is unknown, but it looks old. What goes on the tombstone line?',
          replies: ['“Ancient”', '“Date unknown,” or a range the file supports', '“About 1200,” a good guess', '“Very old”'],
          right: 1,
          why: 'A label prints only what the record supports. “Date unknown” or an evidence-based range is honest; “ancient” and a guessed year mislead.',
        },
      },
      {
        code: {
          title: 'Write the label',
          kind: 'write',
          prompt: 'Write the text of the mezuzah case label in three to five sentences: what it is, how it is used today and this one’s story. Use present tense for the practice.',
          starter: 'Ancient Jews believed this charm protected the house.',
          tests: [
            { name: 'Names the mezuzah', uses: 'mezuzah', flags: 'i' },
            { name: 'Says where it is placed (the doorpost)', uses: 'doorpost|door', flags: 'i' },
            { name: 'Says what it holds', uses: 'parchment|scroll|shema|deuteronomy', flags: 'i' },
            { name: 'Attributes the practice (“many Jews”)', uses: 'many jews|many jewish|jewish families|jewish homes', flags: 'i' },
            { name: 'No past-tense belief or loaded words', lacks: 'believed|exotic|ancient|primitive|superstit|charm', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 90 words', words: [40, 90] },
          ],
          hints: [
            'Sentence one: what a mezuzah case holds. Sentence two: how many Jews use it today, in present tense.',
            'Then this object’s own story from the file: olive wood, Jerusalem, about 1990, a grandmother’s door in Brooklyn, scroll lost.',
          ],
          solution: 'A mezuzah case holds a small handwritten parchment with verses from Deuteronomy, including the Shema. Many Jews fix a mezuzah to the right doorpost of their homes and touch it as they pass. This carved olive wood case was made in Jerusalem around 1990. It hung on a grandmother’s door in Brooklyn, and her family gave it to the museum; its scroll has been lost.',
          review: 'A good label explains the object, describes a living practice in the present tense with “many,” tells only what the file supports and uses no loaded words.',
          after: 'Short, exact and respectful. A visitor learns something true in thirty seconds.',
        },
      },
      { say: 'Read your label aloud while standing. If you run out of breath or patience, so will a visitor. Cut it.' },
      {
        say: 'Then the email. Send the draft to the curator with what you checked, what you could not confirm, and who you consulted.',
        board: {
          title: 'The email to the curator',
          lines: [
            'Subject: Draft label, mezuzah case (for Friday)',
            'What you checked, and against which record',
            'What you could not confirm',
            'Who you consulted, and what they changed',
          ],
        },
      },
      { say: 'Credit people. If the rabbi corrected your label, thank her by name in your email, and ask whether she wants to be named in the exhibit.' },
      {
        explain: {
          ask: 'In your own words: why should a label use present tense for a living tradition?',
          look: ['living', 'today', 'past', 'stereotype'],
          model: 'Because people practice it today. Past tense, like “they believed,” suggests the tradition is dead or primitive, and teaches visitors a stereotype. Present tense with “many” is accurate and respectful.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A label has a tombstone line of checked facts and a short text, often about 50 to 75 words.',
      'Use present tense and “many” for living traditions; avoid loaded words and guesses printed as facts.',
      'Consult the community on drafts; under NAGPRA, federally funded museums must consult tribes and get consent before showing Native sacred items.',
      'Report to the curator what you checked, what you could not confirm, and who helped.',
    ],
    words: [
      { term: 'tombstone', means: 'the label’s line of basic facts: name, place, date, material' },
      { term: 'credit line', means: 'the label line saying how the museum got the object' },
      { term: 'consultation', means: 'asking a community to review how its objects and practices are shown' },
      { term: 'NAGPRA', means: 'the Native American Graves Protection and Repatriation Act (1990)' },
      { term: 'mezuzah', means: 'a case holding a parchment of Torah verses, fixed to a Jewish doorpost' },
      { term: 'prayer wheel', means: 'a Tibetan Buddhist wheel holding printed mantras, turned clockwise' },
      { term: 'Shema', means: 'the Jewish declaration of faith that begins “Hear, O Israel”' },
    ],
    homework: {
      deed: 'Write a museum-style label for one religious object from a museum website',
      how: 'Pick one religious object from a museum’s free online collection, such as the Met or a local museum, or the Ethiopian hand cross from class. Read its record. Write a tombstone line and a 50–75 word label, in present tense for a living practice, with no loaded words. Then compare with the museum’s own label and note one difference. About thirty minutes.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rel302-11',
    title: 'On the job: a research brief for an interfaith council',
    minutes: 13,
    goals: [
      'Turn a client’s request into a research question you can answer',
      'Plan a sample, a consent form and a data-privacy plan',
      'Write a one-page brief that says what the study can and cannot show',
    ],
    steps: [
      {
        say: 'Today you are a researcher hired by a county interfaith council. The director writes: “Why do people volunteer at our pantries? We need more of them.”',
        board: {
          title: 'REL 302 · Lesson 11: The research brief',
          lines: [
            'The client: an interfaith council of 14 congregations',
            'The request: why volunteers serve, to plan recruiting',
            'The tools: a question, a sample, a guide, a consent form',
            'The deliverable: a one-page brief to the director',
          ],
        },
      },
      { say: 'Research for organizations often looks like this: a practical question, a small budget, a deadline, and people who will act on what you find.' },
      {
        say: 'First, turn the request into a research question you can actually answer.',
        board: {
          title: 'From request to research question',
          lines: [
            'Request: “We need more volunteers.”',
            'Too broad: “Why are people religious?”',
            'Answerable: “What draws volunteers, and what keeps them?”',
            'Add the limits: at four pantries, this spring',
            'Method: 12 interviews and 2 observed shifts',
          ],
        },
      },
      { say: 'Next, the sample: who you will talk to. Choose on purpose, across traditions and ages, so you are not hearing only the leaders’ favorites.' },
      { say: 'Twelve interviews across four pantries is a small, honest study. For reasons and meanings, a dozen good interviews often show the main patterns.' },
      {
        check: {
          ask: 'The director offers to pick the twelve volunteers for you. What is the best reply?',
          replies: ['Accept; she knows them best', 'Ask for the full list and choose across pantries, ages and years of service', 'Interview only people who quit', 'Interview only clergy'],
          right: 1,
          why: 'A director’s picks may be the most eager volunteers. Choosing on purpose across groups gives a fuller picture, including people who are tired or thinking of leaving.',
        },
      },
      {
        say: 'Then the ethics. At a university an IRB reviews such a study; federally funded work falls under the Common Rule. Either way, the same duties apply.',
        board: {
          title: 'Professional ethics, in short',
          lines: [
            'Do no harm',
            'Be open and honest about your work',
            'Get informed consent and the needed permissions',
            'Protect and preserve your records',
            'Make your results accessible',
          ],
        },
      },
      { say: 'Those come from the American Anthropological Association’s principles of professional responsibility. Journalists and evaluators keep similar codes.' },
      {
        lab: {
          title: 'Build the consent form',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a draft consent form with gaps. Fill them in as a professional would.',
          steps: [
            {
              do: 'Read the draft',
              see: 'The draft says: “We are studying volunteers. Please answer our questions. Thank you!” It has no name, no purpose, no time, no contact, and no word about privacy.',
            },
            {
              do: 'Add what is missing',
              ask: 'Which item must a consent form include?',
              replies: ['That taking part is voluntary, and the person may skip questions or stop at any time', 'A promise of a gift card', 'The researcher’s religion'],
              right: 0,
              why: 'Voluntary participation is the heart of consent. The form also gives the purpose, what is asked and for how long, any risks, privacy, and who to contact.',
            },
            {
              do: 'Plan the privacy',
              ask: 'How should you store names and recordings?',
              replies: ['On a shared drive anyone at the council can open', 'Apart from the notes, with pseudonyms, on a password-protected device', 'In a public folder so participants can check'],
              right: 1,
              why: 'Keep a separate key linking names to pseudonyms, protect the files, and say in the form who can see them and when they will be deleted.',
            },
            {
              do: 'Handle the recording',
              ask: 'A volunteer agrees to talk but not to be recorded. What now?',
              replies: ['Record anyway, for accuracy', 'Take written notes instead, and say so in your log', 'Cancel the interview'],
              right: 1,
              why: 'Consent to talk is not consent to record. Notes are fine; just log that this interview was notes-only, so your data trail is honest.',
            },
          ],
          record: 'In your own words: list the six parts of a consent form.',
          after: 'Now the form protects the volunteers, and it protects the council’s trust in you.',
        },
      },
      {
        say: 'The brief is the document the director reads. One page, plain words, no jargon.',
        board: {
          title: 'A one-page research brief',
          lines: [
            'Question: what you will find out, and why it helps',
            'Method: who, how many, how, when',
            'Ethics: consent, privacy, who sees the data',
            'Timeline, and what you need from the council',
            'What it will and will not tell them',
          ],
        },
      },
      { say: 'That last line protects everyone. Twelve interviews can show reasons and patterns. They cannot give a percentage for the whole county.' },
      { say: 'Also say what you need: a quiet room, an hour of each volunteer’s time, and an introduction from each pantry’s coordinator.' },
      {
        check: {
          ask: 'The director asks, “Will this tell us what percent of members would volunteer?” What do you answer?',
          replies: ['Yes, twelve interviews give an exact percent', 'No; interviews show reasons and patterns. A member survey could estimate a percent.', 'Yes, if we interview more clergy', 'No research could ever answer that'],
          right: 1,
          why: 'Qualitative interviews explain why; a well-sampled survey estimates how many. Saying plainly what your method can and cannot do is a professional duty.',
        },
      },
      {
        code: {
          title: 'The brief to the director',
          kind: 'write',
          prompt: 'Write the core of your brief in four to six sentences: the question, the method, consent and privacy, and one limit.',
          starter: 'We will find out why people are religious.',
          tests: [
            { name: 'States the question about volunteers', uses: 'volunteer', flags: 'i' },
            { name: 'Names the method (interviews)', uses: 'interview', flags: 'i' },
            { name: 'Covers consent', uses: 'consent|voluntary', flags: 'i' },
            { name: 'Covers privacy', uses: 'pseudonym|privacy|private|confidential|protect', flags: 'i' },
            { name: 'States a limit', uses: 'cannot|will not|limit|not tell', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with the question, then the method: twelve interviews across four pantries and two observed shifts this spring.',
            'Add consent (voluntary, may stop), privacy (pseudonyms, a protected device), and end with what the study cannot tell them.',
          ],
          solution: 'We will ask what draws volunteers to the four pantries and what keeps them serving. This spring I will interview twelve volunteers, chosen across pantries, ages and years of service, and observe two shifts. Taking part is voluntary, and each person will sign a consent form and may skip questions or stop at any time. Names will be replaced with pseudonyms, and files will be kept private on a protected device. The study will explain reasons and patterns, but it cannot tell you what percent of members would volunteer.',
          review: 'A good brief states an answerable question, a purposeful sample, real consent and privacy measures, and an honest limit, in plain words a director can act on.',
          after: 'A director could approve that in five minutes. That is the goal.',
        },
      },
      { say: 'Before you send it, read it as the director would: could she approve it in five minutes, and does she know what to do next?' },
      { say: 'Plan to give results back. The AAA asks researchers to make results accessible. A short thank-you summary for the volunteers does it.' },
      {
        note: {
          prompt: 'Write the five parts of a one-page research brief, and the six parts of a consent form.',
          example: 'Brief: question, method, ethics, timeline, limits.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Turn a client’s request into an answerable research question with clear limits of place and time.',
      'Choose a purposeful sample across groups, not only the people a leader picks.',
      'A consent form has six parts: purpose, tasks and time, risks, privacy, contact, and that taking part is voluntary.',
      'A one-page brief says what the study will and will not show, and what you need from the client.',
    ],
    words: [
      { term: 'research question', means: 'a specific question a study is designed to answer' },
      { term: 'purposive sample', means: 'people chosen on purpose to cover the range you need' },
      { term: 'consent form', means: 'a document explaining a study so a person can freely agree or decline' },
      { term: 'pseudonym', means: 'a made-up name used to protect a participant’s identity' },
      { term: 'Common Rule', means: 'the U.S. federal rules for research with human participants' },
      { term: 'research brief', means: 'a short document telling a client what a study will do and show' },
    ],
    homework: {
      deed: 'Draft a one-page research brief and a short consent form for a small study',
      how: 'Pick a question about religion or meaning you could study in your own community, such as why people attend a weekly gathering. Write a one-page brief: question, method, ethics, timeline, limits. Then write a short consent form with the six parts. You will reuse both in your project. Do not start interviewing yet. About forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rel302-12',
    title: 'On the job: a neutral explainer for the public',
    minutes: 13,
    goals: [
      'Use neutrality standards from encyclopedias and newsrooms',
      'Fact-check a draft against reliable sources and community review',
      'Write a short public explainer with no tourist tone',
    ],
    steps: [
      {
        say: 'Today your client is the public library. It wants a short explainer on Vaisakhi for a spring display, and the local gurdwara will be invited.',
        board: {
          title: 'REL 302 · Lesson 12: The public explainer',
          lines: [
            'The client: the town library’s spring display',
            'The topic: Vaisakhi, a major Sikh festival',
            'The tools: reliable sources and a neutrality standard',
            'The deliverable: the text, a source list, an email',
          ],
        },
      },
      { say: 'Explainers are everywhere: library displays, news sidebars, school newsletters, encyclopedias. Many people learn about a faith from one.' },
      { say: 'The stakes are real. A wrong date or a careless word on a library wall is read by hundreds of neighbors, including the community it describes.' },
      {
        say: 'Professionals write to neutrality standards. Wikipedia’s are public and widely studied, and newsrooms keep similar rules.',
        board: {
          title: 'Wikipedia’s three core content policies',
          lines: [
            'Neutral point of view: all significant views, in proportion',
            'Verifiability: every fact traceable to a reliable source',
            'No original research: report sources, not your own theories',
            'Newsrooms: the AP Stylebook’s religion entries',
          ],
        },
      },
      { say: 'Start with sources: a scholarly reference written by experts, and the community’s own voice, such as the gurdwara or a Sikh organization.' },
      {
        say: 'Here is what reliable sources agree on.',
        board: {
          title: 'Vaisakhi: the checked facts',
          lines: [
            'Held each year around April 13 or 14',
            'Marks Guru Gobind Singh founding the Khalsa in 1699',
            'Also a spring harvest festival in Punjab',
            'Many gurdwaras hold a Nagar Kirtan, a street procession',
            'The Guru Granth Sahib is carried with honor',
          ],
        },
      },
      { say: 'The Khalsa is the community of initiated Sikhs. Initiated Sikhs keep the Five Ks, including uncut hair (kesh) and a steel bracelet (kara).' },
      {
        check: {
          ask: 'Your draft says “Vaisakhi is the Sikh New Year.” What should you do?',
          replies: ['Keep it; it sounds right', 'Check reliable sources; where they differ, say who says what', 'Delete all dates', 'Ask a friend who is not Sikh'],
          right: 1,
          why: 'Verifiability: every fact needs a source. Calendars and customs vary, so where sources differ, attribute each view. Unchecked lines are how errors spread.',
        },
      },
      {
        lab: {
          title: 'Fact-check the draft',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a volunteer’s draft explainer and two sources. Check it line by line.',
          steps: [
            {
              do: 'Check line one',
              ask: '“Vaisakhi marks the founding of the Khalsa by Guru Nanak in 1499.” What is wrong?',
              replies: ['Nothing', 'Guru Gobind Singh founded the Khalsa, in 1699', 'It should say 1999'],
              right: 1,
              why: 'Guru Nanak (1469–1539) founded the Sikh tradition. The tenth Guru, Gobind Singh, founded the Khalsa on Vaisakhi in 1699. Mixing up the Gurus is a common error.',
            },
            {
              do: 'Check line two',
              ask: '“Sikhs worship their holy book.” What is the fair fix?',
              replies: ['Sikhs honor the Guru Granth Sahib as their living Guru', 'Sikhs idolize a book', 'Leave it'],
              right: 0,
              why: 'Use the community’s own terms, attributed. Sikhs treat the scripture as their eternal Guru; “worship a book” misstates how they describe it.',
            },
            {
              do: 'Check line three',
              ask: '“The colorful parade is a fun show for tourists.” What is the problem?',
              replies: ['It is too long', 'It trivializes a religious procession; describe what it is', 'Parades are not allowed'],
              right: 1,
              why: 'Describe it plainly: a Nagar Kirtan, a procession with hymns, led by five people representing the first initiated Sikhs, the Panj Pyare.',
            },
            {
              do: 'Send it for review',
              see: 'You email the gurdwara’s secretary: “Could you check these facts?” She fixes one date and adds that all visitors are welcome at langar, the free meal. You credit her help.',
            },
          ],
          record: 'In your own words: how does a community checking your facts differ from a community approving your analysis?',
          after: 'Community review checks facts and respect. Your analysis stays yours, and you say so.',
        },
      },
      {
        say: 'Here are the mistakes public explainers really make.',
        board: {
          title: 'Explainer mistakes to catch',
          lines: [
            'Unsourced facts: dates and names from memory',
            'Mixed-up figures: the wrong Guru, prophet or saint',
            'Tourist tone: “colorful,” “exotic,” “a fun show”',
            'Only one voice: no community source at all',
            'No date on the text, so it quietly goes stale',
          ],
        },
      },
      { say: 'Proportion matters. If most sources stress the Khalsa and the harvest, so should you. A rare view gets a line, not half the space.' },
      {
        check: {
          ask: 'The gurdwara secretary asks you to remove an accurate fact from a scholarly source. What is the professional move?',
          replies: ['Remove it at once', 'Ignore her', 'Hear why; fix it if wrong, and if it stands, keep it attributed and explain', 'Cancel the explainer'],
          right: 2,
          why: 'Community review is for accuracy and respect. If she shows an error, fix it. If the fact is solid, you may keep it, attributed to its source, and explain your choice courteously.',
        },
      },
      {
        code: {
          title: 'The library explainer',
          kind: 'write',
          prompt: 'Write a four- to six-sentence explainer on Vaisakhi for the library display. Use the checked facts, the community’s own terms and no tourist tone.',
          starter: 'Vaisakhi is a colorful Sikh festival.',
          tests: [
            { name: 'Names Guru Gobind Singh', uses: 'gobind singh', flags: 'i' },
            { name: 'Names the Khalsa', uses: 'khalsa', flags: 'i' },
            { name: 'Gives the year 1699', uses: '1699' },
            { name: 'Uses a community term (gurdwara, Guru Granth Sahib, Nagar Kirtan, langar)', uses: 'gurdwara|guru granth sahib|nagar kirtan|langar', flags: 'i' },
            { name: 'No tourist tone or errors', lacks: 'exotic|colou?rful|fun show|worship (their|a) book|nanak founded the khalsa', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with what and when: a major Sikh festival around April 13 or 14. Then why: Guru Gobind Singh founded the Khalsa in 1699.',
            'Add the harvest, the Nagar Kirtan with the Guru Granth Sahib, and langar. Describe; do not decorate.',
          ],
          solution: 'Vaisakhi is a major Sikh festival held each year around April 13 or 14. It marks the day in 1699 when Guru Gobind Singh, the tenth Sikh Guru, founded the Khalsa, the community of initiated Sikhs. In Punjab it is also a spring harvest festival. Many gurdwaras hold a Nagar Kirtan, a procession with hymns in which the Guru Granth Sahib, honored as the living Guru, is carried through the streets. Visitors are often welcome at langar, the free community meal.',
          review: 'A good explainer gets the Guru, the year and the Khalsa right, uses the community’s own terms, keeps proportion and has no tourist tone.',
          after: 'Exact, plain and respectful. That can go on the library wall.',
        },
      },
      { say: 'Count your words. Displays have little room, and a reader standing in a hallway gives you maybe a minute.' },
      { say: 'Then the email to the librarian: the text, the source list, who reviewed it, and the date. Put the date on the explainer too.' },
      { say: 'This is lesson 4’s craft under real conditions: a deadline, a client, a community reader and a public that trusts the library.' },
      {
        explain: {
          ask: 'In your own words: what makes a public explainer neutral, and how do you check it?',
          look: ['sources', 'attribute', 'proportion', 'community'],
          model: 'It reports what reliable sources say, in proportion, with views attributed and no loaded or tourist words. You check every fact against sources and ask the community to review facts, while the analysis stays yours.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Neutral writing follows standards like Wikipedia’s: neutral point of view, verifiability and no original research.',
      'Use a scholarly source and the community’s own voice; check every date and name.',
      'Community review checks facts and respect; your analysis stays yours, attributed and explained.',
      'Avoid tourist tone, keep proportion, and date the text.',
    ],
    words: [
      { term: 'neutral point of view', means: 'presenting all significant published views fairly and in proportion' },
      { term: 'verifiability', means: 'the rule that every fact can be traced to a reliable source' },
      { term: 'reliable source', means: 'a published source with a record of accuracy, such as a scholarly reference' },
      { term: 'Vaisakhi', means: 'a Sikh festival in April marking the founding of the Khalsa in 1699' },
      { term: 'Khalsa', means: 'the community of initiated Sikhs, founded by Guru Gobind Singh' },
      { term: 'Nagar Kirtan', means: 'a Sikh street procession with hymns, carrying the Guru Granth Sahib' },
      { term: 'community review', means: 'asking the people described to check facts and wording' },
    ],
    homework: {
      deed: 'Fact-check one Wikipedia article on a religious practice and log fixes',
      how: '1) Pick a short Wikipedia article on a festival or practice. 2) Check three facts against reliable sources you can open, such as a scholarly reference and the community’s own site. 3) Note any loaded words or unsourced claims. 4) Write a short log: claim, source, verdict, suggested fix. You may post a suggestion on the article’s Talk page, but you need not. About thirty-five minutes.',
      link: 'https://en.wikipedia.org/wiki/Wikipedia:Neutral_point_of_view',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rel302-13',
    title: 'Project: plan your field study',
    minutes: 13,
    goals: [
      'Choose a public, welcoming site and a question you can answer in one visit',
      'Plan the ethics: first contact, permission, consent and privacy',
      'Make a one-page plan and a two-column field-notes template',
    ],
    steps: [
      {
        say: 'Unit 4 is one project: a short field report on a religious gathering or place you can visit, or a public livestream. You do it yourself and keep it.',
        board: {
          title: 'REL 302 · Lesson 13: Plan your field study',
          lines: [
            'The product: a two-page field report',
            '13 plan · 14 observe and interview · 15 check · 16 finish',
            'It uses it all: lenses, ritual, myth, fieldwork, fairness',
            'Today: site, question, ethics, schedule',
          ],
        },
      },
      { say: 'Choose a site that welcomes visitors: an open service, a public festival, a community meal, or a livestream a congregation posts publicly.' },
      { say: 'You will not go into a private ceremony, a home, or a place that asks visitors to stay away. Public, welcoming and safe are the rules.' },
      {
        say: 'Here is how to choose well.',
        board: {
          title: 'Choosing a site',
          lines: [
            'Open to visitors: check the website or call',
            'Reachable: a short trip, or a public livestream',
            'Safe: a public place, a reasonable hour; tell someone',
            'Not your own tradition is best, but yours is allowed',
            'Have a backup in case the first says no',
          ],
        },
      },
      { say: 'If it is your own community, that is fine. Lesson 3’s reflexivity applies: name your position, and watch for what you take for granted.' },
      {
        check: {
          ask: 'Which question can you really answer with one visit and one interview?',
          replies: ['Why do people believe in God?', 'How does the Sunday meal at this gurdwara organize who serves and who eats?', 'Is this religion growing in America?', 'Which religion is best?'],
          right: 1,
          why: 'It is about one place and things you can see and ask about. The others need a national survey, cannot be settled by fieldwork, or are not a scholar’s question.',
        },
      },
      {
        say: 'Now make the question a good one.',
        board: {
          title: 'A good field question',
          lines: [
            'One place, one event or practice',
            'About things you can see, hear or ask about',
            '“How” or “what” questions, not “is it true”',
            'One lens to try: Durkheim, Weber, James, or ritual',
          ],
        },
      },
      { say: 'Then ethics. Contact the site first. Say who you are, that this is a class project, and what you hope to do. Ask what is welcome and what is not.' },
      {
        lab: {
          title: 'Plan the first contact',
          at: 0,
          intro: 'Come to the demonstration table. Imani has two versions of a first email to a congregation. Pick the right one, then plan for a “no.”',
          steps: [
            {
              do: 'Read email A',
              see: 'Email A: “I’m coming Sunday to study your religion. I’ll record everything.” It does not say who the writer is, asks no permission and assumes recording is fine.',
            },
            {
              do: 'Read email B',
              see: 'Email B introduces the student, names the class project, asks whether a visitor may attend and take notes, asks about dress and photos, and offers to share the finished report.',
            },
            {
              do: 'Choose',
              ask: 'Which email should you send?',
              replies: ['A, because it is short', 'B, because it asks permission and says what you will do', 'Neither; just show up'],
              right: 1,
              why: 'B is honest about who you are and what you will do, asks before recording and offers results back. Those are the AAA’s principles in one email.',
            },
            {
              do: 'Plan for a no',
              ask: 'The office says visitors may attend but may not take notes during worship. What do you do?',
              replies: ['Take notes on your phone secretly', 'Attend without notes and write them right after, outside', 'Cancel the project'],
              right: 1,
              why: 'Follow their rule and write from memory as soon as you leave. Field researchers do this often. Secret notes break trust and your consent.',
            },
          ],
          record: 'In your own words: what will your first message to your site say?',
          after: 'Good. You have made the most important decision of the project: to ask first.',
        },
      },
      { say: 'If you plan an interview, adapt your consent form from lesson 11. For anyone under 18, a parent or guardian must agree too.' },
      { say: 'Online works too. Many congregations stream services publicly. Watching one counts, and the same courtesy applies: no recording or reposting.' },
      {
        check: {
          ask: 'Your site allows photos of the building but not of people at worship. Which plan follows the rule?',
          replies: ['Photograph people from behind', 'Photograph the building outside only, and describe people in words', 'Photograph everything and blur faces later', 'Skip the visit'],
          right: 1,
          why: 'Follow the rule as given, not a loophole around it. Words can describe what a photo would show, and that is good writing practice anyway.',
        },
      },
      {
        say: 'Last, the schedule and your tools, all on one page.',
        board: {
          title: 'Your plan, on one page',
          lines: [
            'Site, date, time, and a backup site',
            'Question and lens',
            'Contact made: who, when, what they said',
            'Ethics: notes allowed? photos? interview consent?',
            'Tools: notes template, consent form, pen',
          ],
        },
      },
      { say: 'Make your field-notes template now: two columns, observation and interpretation, with a top line for date, place, time and who you are.' },
      {
        code: {
          title: 'Your one-paragraph plan',
          kind: 'write',
          prompt: 'Write your project plan in four to six sentences: site and backup, question, lens, how you will ask permission, and when you will go.',
          starter: 'I will go to a church and see what happens.',
          tests: [
            { name: 'Names a backup', uses: 'backup|second choice|alternative', flags: 'i' },
            { name: 'States the question', uses: 'question|\\?', flags: 'i' },
            { name: 'Names a lens', uses: 'durkheim|weber|james|van gennep|turner|ritual|myth|symbol', flags: 'i' },
            { name: 'Says how you will ask permission', uses: 'permission|consent|email|call|ask', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Sentence one: the site and a backup. Sentence two: your question, starting with “how” or “what.”',
            'Then your lens, how you will contact the site and ask permission, and when you will go.',
          ],
          solution: 'I will observe the Sunday langar at a gurdwara near me, with a mosque’s Friday community meal as my backup. My question is: how does the meal organize who cooks, who serves and who eats? I will try Durkheim’s lens, looking at how shared work binds the community. This week I will email the gurdwara’s office to introduce myself, explain the class project and ask if I may attend and take notes. If they agree, I will go on a Sunday this month and write my notes the same day.',
          review: 'A good plan names a public site and a backup, a “how” or “what” question about things you can see, one lens, a first contact that asks permission, and a date.',
          after: 'That is a plan you can act on this week.',
        },
      },
      { say: 'Your homework is this plan, in real life, with the first message actually sent. A plan you send is a project; a plan in a drawer is a wish.' },
      {
        note: {
          prompt: 'Write your site, backup, question and lens in four lines.',
          example: 'Site: the Sunday langar at a gurdwara near me.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a two-page field report on a public, welcoming religious gathering or a public livestream.',
      'A good field question is about one place and things you can see, hear or ask about.',
      'Ask first: introduce yourself, explain the project, and follow the site’s rules on notes and photos.',
      'Make a one-page plan with a backup site, and a two-column field-notes template.',
    ],
    words: [
      { term: 'field site', means: 'the place or event where fieldwork is done' },
      { term: 'gatekeeper', means: 'the person who can grant access to a site, such as an office manager or leader' },
      { term: 'field question', means: 'a specific “how” or “what” question one visit can help answer' },
      { term: 'field-notes template', means: 'a page set up with observation and interpretation columns and a header' },
      { term: 'first contact', means: 'the first message introducing yourself and asking permission' },
    ],
    homework: {
      deed: 'Write your one-page project plan and send your first contact message',
      how: '1) Choose your site and a backup: an open service, festival, community meal or public livestream. 2) Write your one-page plan: site, date, question, lens, ethics, tools. 3) Make your two-column field-notes template. 4) Send a polite email or call the office to introduce yourself and ask permission (not needed for a public livestream). Save the plan and the message. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rel302-14',
    title: 'Project: observe, take notes and interview',
    minutes: 13,
    goals: [
      'Take two-column field notes during or right after a visit',
      'Run a short, consented interview with open questions and probes',
      'Write up your notes the same day and keep a fieldwork log',
    ],
    steps: [
      {
        say: 'Lesson 14 is the visit. Today we rehearse it step by step, and your homework is to do it.',
        board: {
          title: 'REL 302 · Lesson 14: Into the field',
          lines: [
            'Before: confirm, dress as advised, arrive early',
            'During: watch, take part where fitting, note',
            'After: write it up the same day',
            'If you can: one 15-minute consented interview',
          ],
        },
      },
      { say: 'Before you go, confirm the time, reread the visitor guidance, dress as advised and arrive ten minutes early. Introduce yourself to whoever greets you.' },
      { say: 'Bring a small notebook and a pen. A notebook is quieter than a phone, and in worship many people see a phone as rude.' },
      {
        say: 'During the visit, take notes the way lesson 3 taught, in two columns. Here is what to look for.',
        board: {
          title: 'What to note',
          lines: [
            'Space: layout, objects, light, sound',
            'People: about how many, ages, roles, who sits where',
            'Sequence: what happens, in order, with rough times',
            'Words: short exact phrases, in quotes',
            'Your reactions: in the interpretation column',
          ],
        },
      },
      { say: 'Count when you can: “about 60 people, 12 of them children” beats “a big crowd.” Times help you rebuild the sequence later.' },
      {
        check: {
          ask: 'During the service everyone stands, and you are unsure whether to join in. What is a good default?',
          replies: ['Stay seated to show you are an outsider', 'Stand with others; you need not say prayers you do not hold', 'Leave the room', 'Ask loudly what is happening'],
          right: 1,
          why: 'Participant observation means taking part where fitting. Standing is a courtesy; you may stay silent during prayers and need not do anything against your own conscience.',
        },
      },
      {
        lab: {
          title: 'Practice notes from a scene',
          at: 2,
          intro: 'Come to the prayer case. Imani will act a short scene with a mala and a bell. Take notes as if you were in the field.',
          steps: [
            {
              do: 'Watch the scene',
              see: 'Imani rings a small bell three times, sits, and moves the mala bead by bead while softly repeating a short phrase. After a few minutes she touches the mala to her forehead and stands.',
            },
            {
              do: 'Write the observation',
              ask: 'Which is the best line for the observation column?',
              replies: ['Rang a bell three times, sat, moved beads one by one, repeating a short phrase', 'She was very spiritual', 'She was praying to Krishna'],
              right: 0,
              why: 'It records what a camera would. “Spiritual” is a judgment, and “Krishna” is a guess: you did not hear a name, so you cannot write one.',
            },
            {
              do: 'Write the interpretation',
              ask: 'Which belongs in the interpretation column?',
              replies: ['Bell rang three times', 'Perhaps the bell marks the start of a set time of practice; ask later', '108 beads'],
              right: 1,
              why: 'It is your reading, marked as a guess, with a plan to check it. That is how interpretation should look in notes.',
            },
            {
              do: 'Plan the follow-up',
              see: 'You write a question for afterward: “What was the phrase you repeated, and what does it mean to you?” Now your guess can be checked by the person herself.',
            },
          ],
          record: 'In your own words: what will you do when you are not sure what something means during your visit?',
          after: 'Notes like these are worth more than a hundred photos. They hold sequence, words and your own questions.',
        },
      },
      {
        say: 'If someone agrees to an interview, run it this way.',
        board: {
          title: 'A 15-minute interview',
          lines: [
            'Consent first: purpose, voluntary, may stop, privacy',
            'Open with a story: “Tell me about the last time…”',
            'Probe: “Can you say more?” “What did that look like?”',
            'Close: “Is there anything I should have asked?”',
            'Thank them; say when they will see the report',
          ],
        },
      },
      { say: 'Record audio only with clear permission. If you record, say so at the start of the recording, and keep the file private.' },
      { say: 'In the U.S., some states require everyone’s consent to record a conversation. Always ask everyone, and you will meet every state’s rule.' },
      {
        check: {
          ask: 'In the interview, the person says something you think is historically wrong. What do you do?',
          replies: ['Correct them at once', 'Listen and note it; you are learning their view, not grading it', 'End the interview', 'Change their words in your notes'],
          right: 1,
          why: 'In an interview you gather the person’s account. You may check the history later and report it separately, but you do not argue in the interview or alter their words.',
        },
      },
      { say: 'Write up the same day. Expand your short notes into full sentences while you remember. Mark anything you are unsure of with a question mark.' },
      { say: 'If the visit falls through, use your backup or a public livestream. Note in your log what happened; changing plans is normal fieldwork.' },
      {
        say: 'Keep a fieldwork log beside your notes.',
        board: {
          title: 'Your fieldwork log',
          lines: [
            'Date, place, time in and out',
            'Who you spoke to (pseudonyms), and consent given',
            'What you could and could not note or record',
            'Problems and surprises',
            'Questions for next time',
          ],
        },
      },
      {
        code: {
          title: 'Write up a field note',
          kind: 'write',
          prompt: 'Expand these jotted notes into a write-up of four to six sentences, keeping observation and interpretation apart: “10:02 bell x3 · ~40 ppl · women left, men right · hymn in Punjabi · ‘we all eat together’”.',
          starter: '10:02 bell x3 · ~40 ppl · women left, men right · hymn in Punjabi · ‘we all eat together’',
          tests: [
            { name: 'Keeps the time', uses: '10:02', flags: 'i' },
            { name: 'Keeps the count', uses: '40|forty', flags: 'i' },
            { name: 'Keeps the exact quote', uses: 'we all eat together', flags: 'i' },
            { name: 'Labels the observation', uses: 'observ|I saw|I heard|I counted', flags: 'i' },
            { name: 'Labels the interpretation as tentative', uses: 'perhaps|may|might|interpret', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Turn each jotting into a full sentence of what you saw or heard, and keep the quote exactly.',
            'End with a sentence that starts “My interpretation, to check later:” and uses “may” or “perhaps.”',
          ],
          solution: 'Observation: at 10:02 a bell rang three times and the hall grew quiet. I counted about 40 people, with women seated on the left and men on the right. A hymn was sung in Punjabi. Afterward, a volunteer told me, “we all eat together.” My interpretation, to check later: the seating may follow custom, while the shared meal may express the equality the volunteer described.',
          review: 'A good write-up turns jottings into full sentences, keeps times, counts and quotes exact, and marks the interpretation as a guess to be checked.',
          after: 'Clear, exact, and honest about what is a guess. That is a usable field note.',
        },
      },
      { say: 'Your homework is the visit itself, an interview if you get one, and the same-day write-up. Keep the raw notes too; lesson 15 uses them.' },
      {
        explain: {
          ask: 'In your own words: why write up your notes the same day, and what goes in the fieldwork log?',
          look: ['memory', 'same day', 'consent', 'log'],
          model: 'Memory fades fast, so details, quotes and the order of events are lost if you wait. The log records when and where you went, who you spoke to and their consent, what you could not record, and any problems.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Before a visit, confirm, read the visitor guidance, dress as advised and arrive early.',
      'Note space, people, sequence and exact words; keep interpretation in its own column.',
      'Interview with consent, open questions and probes; record only with everyone’s permission.',
      'Write up the same day and keep a fieldwork log of dates, consent and problems.',
    ],
    words: [
      { term: 'jottings', means: 'quick short notes taken during a visit' },
      { term: 'write-up', means: 'full field notes expanded from jottings, written the same day' },
      { term: 'fieldwork log', means: 'a record of where, when and with whose consent you did fieldwork' },
      { term: 'probe', means: 'a follow-up question that asks a person to say more' },
      { term: 'all-party consent', means: 'a rule in some U.S. states that everyone must agree before a talk is recorded' },
    ],
    homework: {
      deed: 'Do your field visit, take two-column notes, and write them up that day',
      how: '1) Visit your site as planned, or watch the public livestream, and observe for about 30 minutes, taking two-column notes where allowed. 2) If someone agrees, hold a short consented interview, then or at another time. 3) The same day, write up your notes in full sentences and fill in your fieldwork log. Keep the raw notes. Go only to public, welcoming places, and tell someone where you are. About forty-five minutes, not counting travel.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rel302-15',
    title: 'Project: check and improve your draft',
    minutes: 13,
    goals: [
      'Code your notes and find a theme with a negative case',
      'Apply one lens and test it against your evidence',
      'Run a fairness edit, a privacy check and a member check on your draft',
    ],
    steps: [
      {
        say: 'You have notes. Today you turn them into a draft and check it hard, the way an editor or a professor would.',
        board: {
          title: 'REL 302 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: code the notes, find a theme',
            'Pass 2: apply your lens, and see where it strains',
            'Pass 3: the fairness edit (lesson 4’s habits)',
            'Pass 4: privacy, and a member check if you can',
          ],
        },
      },
      { say: 'Pass one uses lesson 8. Code your notes in the margin, group the codes into one or two themes, and look hard for a negative case.' },
      { say: 'A theme is a pattern across your notes, not one striking moment. If you saw it once, call it a moment; if you saw it five times, it may be a theme.' },
      {
        say: 'Draft the report in this shape.',
        board: {
          title: 'The field report, in five parts',
          lines: [
            '1. Setting: where, when, and who you are',
            '2. What happened: a plain account, in order',
            '3. Theme: what you found, with quotes and counts',
            '4. Lens: what a theory shows, and what it misses',
            '5. Limits: one visit, one view; what next',
          ],
        },
      },
      { say: 'Pass two: put your lens to work. Write a paragraph on what it shows, then one sentence on what it misses. That sentence shows a scholar at work.' },
      {
        check: {
          ask: 'Your Durkheim paragraph says the meal “binds the community.” Your notes show newcomers ate alone in a corner. What now?',
          replies: ['Delete the corner from your notes', 'Report it as a negative case and refine the claim: it binds some more than others', 'Switch to James so the problem goes away', 'Say the newcomers were rude'],
          right: 1,
          why: 'Evidence that does not fit improves the claim. “The meal binds regulars more than newcomers” is more exact, and more interesting, than the first draft.',
        },
      },
      {
        lab: {
          title: 'Edit a sample draft',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a student’s draft paragraph. Run the passes on it with me.',
          steps: [
            {
              do: 'Read the draft',
              see: '“The Hindu temple was exotic and full of idols. Hindus all come every week. Everyone was obviously very devout. The ceremony proved Durkheim right.”',
            },
            {
              do: 'Fix the loaded words',
              ask: 'What should replace “exotic and full of idols”?',
              replies: ['A plain description: the shrines, the sacred images (murtis), how people honored them', 'Strange and full of statues', 'Leave it; it is vivid'],
              right: 0,
              why: '“Exotic” and “idols” pass a verdict. Name what is there, using the community’s word murti for a sacred image, and describe what people did.',
            },
            {
              do: 'Fix the sweep',
              ask: 'What should replace “Hindus all come every week”?',
              replies: ['Most Hindus come every week', 'A greeter told me many families come on weekends', 'Hindus rarely come'],
              right: 1,
              why: 'One visit cannot speak for more than a billion Hindus. Attribute what you heard to the person who said it.',
            },
            {
              do: 'Fix the overclaim',
              ask: 'What should replace “proved Durkheim right”?',
              replies: ['Durkheim’s lens helps explain the shared chanting; it misses one man praying alone', 'Durkheim was wrong', 'Leave it'],
              right: 0,
              why: 'A lens helps or strains; one visit proves no theory. Saying what it shows and what it misses is the honest form.',
            },
          ],
          record: 'In your own words: which of these mistakes can you find in your own draft?',
          after: 'Each fix made the paragraph more accurate. That is what editing for fairness means.',
        },
      },
      {
        say: 'Pass three is the fairness edit. Use lesson 4’s habits as a checklist, with a pencil in hand.',
        board: {
          title: 'The fairness checklist',
          lines: [
            'Specific: whose practice? “many” or “some,” not “all”',
            'Neutral words, and the community’s own names',
            'Like with like in any comparison',
            'Observation kept apart from interpretation',
            'Every quote exact and attributed (pseudonym if asked)',
          ],
        },
      },
      { say: 'Pass four starts with privacy. Did you use pseudonyms as promised? Did you leave out anything someone asked you not to share?' },
      {
        say: 'Then the member check. If your interviewee agreed, send them the part about them and ask, “Did I get this right?”',
        board: {
          title: 'The member check',
          lines: [
            'Send only the parts about that person',
            'Ask: is it accurate? Is anything missing?',
            'Facts they can correct; the analysis stays yours',
            'Record their reply, and any disagreement',
          ],
        },
      },
      {
        check: {
          ask: 'Your interviewee says you got a detail wrong, and asks you to change your analysis too. What do you do?',
          replies: ['Change everything she asks', 'Fix the factual error; keep your analysis but note her view of it', 'Ignore her reply', 'Remove her from the report'],
          right: 1,
          why: 'She can correct facts about herself and her practice. Your analysis is yours, but her disagreement is data, and noting it makes the report better.',
        },
      },
      { say: 'Member checks have limits. Some people will not answer, and some are too polite to disagree. Ask specific questions, like “Is this quote exact?”' },
      { say: 'Then read the draft aloud. Mark any sentence you would be uncomfortable reading to the people you described. Fix it or cut it.' },
      {
        code: {
          title: 'Your limits paragraph',
          kind: 'write',
          prompt: 'Write the limits section of your report in three to five sentences: what one visit can show, what it cannot, and what you would study next.',
          starter: 'My visit proves what this religion is about.',
          tests: [
            { name: 'Names the scale (one visit)', uses: 'one visit|single visit|one day|one service', flags: 'i' },
            { name: 'Says what it cannot show', uses: 'cannot|can.t|does not', flags: 'i' },
            { name: 'Says what comes next', uses: 'next|return|further', flags: 'i' },
            { name: 'Mentions people or interviews', uses: 'interview|people|members', flags: 'i' },
            { name: 'No overclaim', lacks: 'prove|all (hindus|muslims|christians|sikhs|jews|buddhists)', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Begin with what the report rests on: one visit and one interview, so it shows a single day.',
            'Then what it cannot say (how typical the day was, what the whole tradition teaches), and what you would do next.',
          ],
          solution: 'This report rests on one visit and one interview, so it shows what happened on a single Sunday. It cannot say how typical that day was or what the wider tradition teaches. My lens explained the shared meal, but it did not show what individuals felt. Next I would return on a festival day and interview more people, including newcomers.',
          review: 'A good limits section names the scale of the evidence, what it cannot support, where the lens fell short, and a sensible next step.',
          after: 'An honest limits section makes readers trust everything else you wrote.',
        },
      },
      { say: 'Last, ask a reader. A friend who has never been there should be able to picture the place from your report. Ask what they could not see.' },
      { say: 'Keep every version. The draft, your marked copy and the final show your process, and that is a strong thing to show a professor or employer.' },
      {
        note: {
          prompt: 'Write the three problems you fixed in your draft, and how you fixed each one.',
          example: 'I wrote “everyone”; I changed it to “about half of the people I saw.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Code your notes into a theme, and report the negative case instead of hiding it.',
      'Apply one lens: say what it shows and what it misses; one visit proves no theory.',
      'Run the fairness checklist and a privacy check: specific, neutral, like with like, exact quotes, pseudonyms.',
      'A member check lets people correct facts; your analysis stays yours, and their disagreement is data.',
    ],
    words: [
      { term: 'murti', means: 'a sacred image in Hindu worship, in which the divine is honored as present' },
      { term: 'fairness edit', means: 'a pass through a draft checking specificity, neutral words, comparisons and quotes' },
      { term: 'limits section', means: 'the part of a report that says what the evidence cannot support' },
      { term: 'refine a claim', means: 'make a finding more exact so it fits all the evidence' },
    ],
    homework: {
      deed: 'Code your notes, draft your report and run the four checking passes',
      how: '1) Code your write-up and find one theme and one negative case. 2) Draft the report in five parts, about 600–800 words. 3) Run the four passes: lens, fairness checklist, privacy, and a member check (send only the part about your interviewee, if they agreed). 4) Fix at least three problems and keep the marked copy. About forty-five minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rel302-16',
    title: 'Project: finish, share and name your work',
    minutes: 13,
    goals: [
      'Finish the field report and give something back to the community you studied',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next and know where these skills are used',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the report, give something back, and learn to describe what you did, because this is real work you can show.',
        board: {
          title: 'REL 302 · Lesson 16: Finish and show',
          lines: [
            'Finish: title, final read, format, date',
            'Give back: a thank-you and a summary',
            'Show it: résumé line, portfolio page, interview answer',
            'Next: courses, careers, practice',
          ],
        },
      },
      {
        say: 'First, finish it properly.',
        board: {
          title: 'The final checklist',
          lines: [
            'A clear title: place, practice, finding',
            'Five parts, about 600 to 800 words',
            'Pseudonyms as promised; no private details',
            'Sources and the visit date listed at the end',
            'Saved as a PDF with your name and the date',
          ],
        },
      },
      { say: 'Give it a title that says what you found, not just where you went. “Serving as equals: the Sunday langar at one gurdwara” beats “My visit.”' },
      { say: 'Then give back. Send those who helped you a thank-you and, if they want it, the report or a summary. The AAA calls this making results accessible.' },
      { say: 'If they would rather not see it, respect that too. Giving back is an offer, not a duty you impose.' },
      {
        check: {
          ask: 'Which thank-you note is best?',
          replies: ['Thanks. Here is my grade.', 'Thank you for welcoming me on May 4. Here is a one-page summary; I used no real names.', 'You were all so exotic and interesting!', 'No note is needed; the event was public'],
          right: 1,
          why: 'It is specific, keeps the promise of privacy and gives something back. Courtesy after fieldwork keeps doors open for the next student who asks.',
        },
      },
      {
        say: 'Now show it. Employers rarely ask for “religious studies.” They ask for research, interviewing, writing and cultural competence. Name those skills.',
        board: {
          title: 'Name the skills',
          lines: [
            'Qualitative research: observation, interviews, coding',
            'Research ethics: consent, privacy, pseudonyms',
            'Writing: a clear, fair 800-word report',
            'Cultural competence: working respectfully across faiths',
          ],
        },
      },
      { say: 'A résumé line starts with a verb and ends with a result: “Conducted a field study of a community meal; interviewed a volunteer; wrote a report.”' },
      {
        lab: {
          title: 'Tell it in thirty seconds',
          at: 0,
          intro: 'Come to the demonstration table. Imani plays an interviewer at a nonprofit. Answer her the way a professional would.',
          steps: [
            {
              do: 'Hear the question',
              see: 'Imani asks: “Tell me about a time you had to understand people very different from you.” This is your project’s moment.',
            },
            {
              do: 'Choose a frame',
              ask: 'Which shape suits a 30-second answer?',
              replies: ['Situation, task, action, result', 'A list of every theory in the class', 'Your personal beliefs about religion'],
              right: 0,
              why: 'The STAR shape (situation, task, action, result) keeps a story short and concrete. Interviewers want to hear what you did and what came of it.',
            },
            {
              do: 'Pick the result',
              ask: 'Which result is strongest?',
              replies: ['I learned a lot', 'I wrote a fair report; the community checked a quote and asked for a copy', 'I got an A'],
              right: 1,
              why: 'It is concrete and shows that others valued the work. A specific outcome convinces more than a feeling or a grade.',
            },
            {
              do: 'Avoid the trap',
              see: 'Keep the answer on your method and your respect, not on whose faith is right. Interviewers listen for judgment and fairness, not for your theology.',
            },
          ],
          record: 'In your own words: write your 30-second answer in four sentences, one for each part of STAR.',
          after: 'Say it aloud twice. It will be ready when someone asks.',
        },
      },
      { say: 'For a portfolio, make one page: the title, a two-line summary, your methods, one short quote, and the PDF. Leave out anything that names people.' },
      {
        say: 'Where are these skills used? More places than you might think.',
        board: {
          title: 'Where this work goes',
          lines: [
            'Chaplaincy: hospitals, hospices, the military, colleges',
            'Journalism: religion reporting and fact-checking',
            'Museums, libraries and archives',
            'User experience (UX) research and market research',
            'Nonprofits, social work, teaching, public policy',
          ],
        },
      },
      { say: 'UX researchers in tech companies use exactly these methods: observation, open interviews, coding and fair reporting. Many trained in anthropology.' },
      {
        check: {
          ask: 'Which next step builds most directly on this project?',
          replies: ['Stop studying religion', 'Take a qualitative research methods course or join a research project', 'Memorize more dates', 'Read only about your own tradition'],
          right: 1,
          why: 'Methods carry over. A qualitative methods course, research-ethics training, or helping on a faculty project builds the same skills further.',
        },
      },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write a résumé line for your project and a two-sentence portfolio summary: three sentences in all, with strong verbs, a number and no real names.',
          starter: 'I learned a lot about religion.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^\\s*(conducted|observed|interviewed|designed|led|carried out|completed)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions ethics (consent or pseudonyms)', uses: 'consent|ethic|pseudonym', flags: 'i' },
            { name: 'Mentions the report', uses: 'report', flags: 'i' },
            { name: 'No vague or loaded lines', lacks: 'learned a lot|exotic|best religion', flags: 'i' },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Start with “Conducted a field study of…” and include the interview with consent and pseudonyms.',
            'Then two sentences: what the report describes, and which lens it uses and where it falls short.',
          ],
          solution: 'Conducted a field study of a weekly community meal at a gurdwara, including a 15-minute interview with consent and pseudonyms. The 800-word report describes how volunteers organize cooking and serving. It tests Durkheim’s idea that shared ritual binds a group, and names its limits.',
          review: 'A good line starts with a verb, gives concrete numbers, shows ethical practice and names a real product, without naming anyone or judging the faith.',
          after: 'That line could go on a résumé tomorrow.',
        },
      },
      { say: 'Keep learning. Read one ethnography a year, such as Karen McCarthy Brown’s Mama Lola, about a Vodou priestess in Brooklyn. Watch how a master works.' },
      { say: 'You began this class asking what religion is. You end it able to study it fairly, with real people, and show the work. That is the scholar’s toolkit.' },
      {
        explain: {
          ask: 'In your own words: how would you describe this class’s skills to an employer who has never heard of religious studies?',
          look: ['research', 'interview', 'writing', 'fair'],
          model: 'I can plan and carry out qualitative research: observe a setting, interview people with consent, code what I find, and write a clear, fair report about people very different from me, without taking sides.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a clear title, five parts, pseudonyms, sources and a dated PDF.',
      'Give back: thank the people who helped and offer them a summary, respecting their wishes.',
      'Name the skills employers want: qualitative research, research ethics, fair writing and cultural competence.',
      'Use STAR for interview answers, and keep building with a methods course or a research project.',
    ],
    words: [
      { term: 'STAR', means: 'situation, task, action, result: a shape for interview answers' },
      { term: 'portfolio', means: 'a collection of finished work you can show employers or schools' },
      { term: 'UX research', means: 'studying how people use products, often through observation and interviews' },
      { term: 'ethnography', means: 'a detailed written study of a community based on fieldwork' },
      { term: 'cultural competence', means: 'the skill of working respectfully and effectively across cultures and faiths' },
    ],
    homework: {
      deed: 'Finish your report as a PDF, send a thank-you, and write your résumé line',
      how: '1) Run the final checklist and save the report as a dated PDF. 2) Send a thank-you to the people who helped, with a summary if they wanted one. 3) Write your résumé line and a one-page portfolio entry. 4) Say your 30-second STAR answer aloud twice, then write it down. About forty minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which definition of religion is closest to Durkheim’s?',
    replies: ['Belief in spiritual beings', 'Beliefs and practices about sacred things that bind a community', 'Private feelings about the divine', 'A way to explain natural events'],
    right: 1,
    why: 'Durkheim stressed the sacred and the community: shared beliefs and practices that unite believers. Tylor’s is belief in spirits and James’s is personal experience.',
  },
  {
    ask: 'Which best summarizes Weber’s Protestant ethic thesis?',
    replies: ['Capitalism created Calvinism', 'Religion is only a private feeling', 'Calvinist ideas about salvation encouraged a disciplined work ethic that helped shape capitalism', 'Protestants were richer by nature'],
    right: 2,
    why: 'Weber argued that ideas such as predestination led believers to seek signs of grace in disciplined work, and that this outlook helped shape modern capitalism. Historians debate how far it holds.',
  },
  {
    ask: 'William James said a religious experience should be judged by its…',
    replies: ['Age', 'Number of believers', 'Roots, meaning its origin', 'Fruits, meaning what it does in a life'],
    right: 3,
    why: 'James proposed judging religious experience by its fruits, its effects in a person’s life, not by whether its roots can be explained away.',
  },
  {
    ask: 'Which definition of religion is most likely to leave out Theravada Buddhism?',
    replies: ['Religion is belief in a creator god', 'Religion is a system of beliefs and practices that bind a community', 'Religion is a response to what a group sees as sacred', 'Religion is a way of making meaning'],
    right: 0,
    why: 'Theravada Buddhism teaches no creator god, so a definition tied to one excludes it. The others are broader, functional ways of defining religion.',
  },
  {
    ask: 'New recruits are marched to a camp, wear identical clothes and are called neither civilians nor soldiers until a final ceremony. Which phase is that middle time?',
    replies: ['Incorporation', 'Separation', 'The liminal phase', 'Profane time'],
    right: 2,
    why: 'Between leaving the old status and joining the new is the liminal phase, “betwixt and between.” Identical clothes and shared hardship build Turner’s communitas.',
  },
  {
    ask: 'A scholar calls the story of a community’s origin a myth. What does she mean?',
    replies: ['A sacred story that carries the community’s view of the world', 'A story proven false', 'A story for children', 'A story no one believes'],
    right: 0,
    why: 'In religious studies, myth names a kind of story that carries a worldview. It is not a verdict on whether the story is true.',
  },
  {
    ask: 'A researcher writes down a Sikh volunteer’s phrase, “we are keeping langar,” and later calls it “a communal meal expressing equality.” Which is the etic part?',
    replies: ['“We are keeping langar”', 'The volunteer’s tone of voice', 'The volunteer’s name', '“A communal meal expressing equality”'],
    right: 3,
    why: 'Etic means the outsider’s analytic language. The volunteer’s own phrase is the emic, insider’s category.',
  },
  {
    ask: 'You would like to interview a congregation member for a class paper. What should you do first?',
    replies: ['Begin recording at once', 'Explain who you are and the purpose, and ask for consent', 'Ask for their full name and address', 'Promise to quote them by name'],
    right: 1,
    why: 'Informed consent comes first: say who you are and what the work is for. Names should be protected if people ask, so you should not promise to publish them.',
  },
  {
    ask: 'Which is the best, non-leading interview question?',
    replies: ['Don’t you think the service was moving?', 'Do you like going?', 'Why do people like you pray so much?', 'What was the service like for you?'],
    right: 3,
    why: 'It is open and lets the person answer in their own words. The first signals the right answer, the second is yes-or-no, and the third sets the person apart as a type.',
  },
  {
    ask: 'Which sentence best follows the habits of fair writing?',
    replies: ['Many Sikhs honor the Guru Granth Sahib as a living guru.', 'Sikhs worship a book, which is odd.', 'All Sikhs agree about everything.', 'The so-called Sikh scripture is just poems.'],
    right: 0,
    why: 'It is specific (“many”), attributes the view and passes no verdict. The others carry judgment, sweep across a whole community or use loaded words.',
  },
  // ——— Units 2–4
  {
    ask: 'A student writes: “The festival is nothing but a way to keep the town together.” What mistake is this?',
    replies: ['Cherry-picking', 'Comparing like with like', 'Reductionism: treating one function as the whole of religion', 'Reflexivity'],
    right: 2,
    why: '“Nothing but” reduces religion to the one thing a lens sees. A careful scholar says “one thing the festival does is…” and leaves room for other readings.',
  },
  {
    ask: 'A rosary, a mala and a misbaha are all strings of prayer beads. What is the fairest conclusion?',
    replies: ['A similar object is used with different words and meanings in each tradition', 'They are one ritual under three names', 'The mala was copied from the rosary', 'The beads have no meaning in any of them'],
    right: 0,
    why: 'Counting repetitions on beads is a shared form, but each tradition gives it its own words and purposes. Calling them “the same” erases what participants say.',
  },
  {
    ask: 'Many Hindus light a bonfire the night before Holi and tell the story of Holika and Prahlad. In Malinowski’s terms, the story works as…',
    replies: ['A proof of history', 'A false belief', 'An early science of fire', 'A charter that explains and justifies the rite'],
    right: 3,
    why: 'Malinowski called myth a charter: a sacred story that explains where a custom came from and why it matters, as the Holika story grounds the bonfire.',
  },
  {
    ask: 'You interviewed eight members of one congregation. Which finding is stated most fairly?',
    replies: ['Members of this faith value community above all', 'Five of the eight members I interviewed said the shared meal mattered most to them', 'All members value the meal', 'The congregation is basically a social club'],
    right: 1,
    why: 'It counts exactly and limits the claim to the people interviewed. The others generalize beyond the evidence or swap the members’ meaning for an outsider’s label.',
  },
  {
    ask: 'In coding interview notes, what is a negative case?',
    replies: ['A participant who refuses consent', 'A passage that criticizes religion', 'Evidence that does not fit your emerging theme, which you report', 'A code with a negative word in it'],
    right: 2,
    why: 'A negative case complicates your finding. Reporting it, not hiding it, keeps the analysis honest and often makes the claim more exact.',
  },
  {
    ask: 'What is the FICA tool used for in hospital chaplaincy?',
    replies: ['Billing for spiritual care', 'Checking a patient’s medication', 'Choosing which faith the chaplain will teach', 'Taking a brief spiritual history: faith, importance, community and care'],
    right: 3,
    why: 'FICA is a short guide of open questions about faith and belief, its importance, community, and how to address it in care. It centers the patient’s own words.',
  },
  {
    ask: 'A museum label reads: “Tibetans once believed spinning this wheel brought blessing.” What is the main fault?',
    replies: ['It puts a living practice in the past tense', 'It is too short', 'It names the object', 'It gives a credit line'],
    right: 0,
    why: 'Many Tibetan Buddhists turn prayer wheels today. “Once believed” suggests a dead tradition; present tense with “many” is accurate and respectful.',
  },
  {
    ask: 'Which item belongs on every interview consent form?',
    replies: ['The researcher’s opinion of the faith', 'That taking part is voluntary, and the person may skip questions or stop at any time', 'A promise to use real names', 'A list of the other participants'],
    right: 1,
    why: 'Voluntary participation is the heart of consent. A form also gives the purpose, tasks and time, risks, how privacy is protected and whom to contact.',
  },
  {
    ask: 'Wikipedia’s verifiability policy and good newsroom practice both require that…',
    replies: ['Every article be approved by a religious leader', 'The writer share the community’s beliefs', 'Only positive facts be printed', 'Facts can be traced to reliable published sources'],
    right: 3,
    why: 'Verifiability means a reader can check each fact in a reliable source. Community review helps with accuracy, but no group holds a veto over what is true.',
  },
  {
    ask: 'For your field project, a congregation lets you attend but asks you not to take notes during worship. What should you do?',
    replies: ['Take notes secretly on your phone', 'Record audio instead', 'Attend without notes and write them up right after you leave', 'Choose a site with no rules at all'],
    right: 2,
    why: 'Follow the community’s rule and write from memory as soon as you leave. Secret notes or recordings break the consent your work depends on.',
  },
];
