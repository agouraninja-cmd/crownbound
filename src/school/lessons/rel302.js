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
];
