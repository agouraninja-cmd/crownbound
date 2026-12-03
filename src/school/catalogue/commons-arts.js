// Highstrand Commons, the Gen Ed & Liberal Arts Campus — the arts and
// humanities (the College of Arts & Sciences): the Atheneum, hall of History,
// Philosophy and Religious Studies, and the Great Theater, with its art studio,
// its music room and the stage itself as the Theater major's classroom.
//
// Six majors: History, Philosophy, Religious Studies, Visual Arts, Theater and
// Music; forty classes in seven rooms. Nine of the classes are the shared ones
// whose home is this file (phil101, phil102, hist101, hist102, hist103,
// art101, thea101, mus101, rel101): other peaks' degrees name them by id.
//
// Beyond the catalogue's own fields, each class carries `outline` (the titles
// of its four lessons, in teaching order) and each room `exhibits` (things on
// display that a student may walk up to and read) and `people` (who else is in
// the room, and at which station).
//
// Checked by `node scripts/catalogue-check.mjs commons-arts`.

export const CAMPUS = 'commons';

export const HALLS = {
  atheneum: {
    name: 'the Atheneum', short: 'the Atheneum', subject: 'History, Philosophy & Religious Studies',
    also: 'the Hall of the Humanities',
    tab: 'History, Philosophy & Religious Studies',
    look: 'A small round-fronted hall of tan sandstone on the high knob, two storeys under a copper dome, with tall windows and a stair curling up inside.',
  },
  theater: {
    name: 'the Great Theater', short: 'the Great Theater', subject: 'Art, Theater & Music',
    also: 'the Hall of the Arts',
    tab: 'Art, Theater & Music',
    look: 'A grand theater of tan sandstone with a columned front, a tall fly tower behind, and a great auditorium that hosts plays, concerts and talent shows.',
  },
};

export const ROOMS = {
  // ——— the Atheneum, ground floor ———
  ejiofor: {
    name: 'the Map Room', hall: 'atheneum', floor: 0, lab: 'maps',
    labNote: 'A great brass-ringed globe in the middle, a long timeline wall painted from the first cities to today, and a table of trade routes; a teaching assistant stands at the globe.',
    stations: ['the demonstration table', 'the great globe', 'the timeline wall'],
    teacher: { name: 'Professor Amara Ejiofor', short: 'Professor Ejiofor', woman: true, subject: 'History',
      about: 'Teaches the world and American history surveys and the ancient world. Grew up hearing her grandmother’s stories and became a historian to find out which ones were true.',
      hello: 'I teach history from the first cities to today. My grandmother told stories; I became a historian to learn which were true. Many were.' },
    exhibits: [
      { name: 'the great globe', text: 'A globe is the only map that shows the Earth’s true shapes and sizes. Flat maps stretch things: on the common Mercator map Greenland looks as large as Africa, though Africa is about fourteen times bigger.' },
      { name: 'the timeline wall', text: 'The earliest known writing is about 5,000 years old, yet people have lived on Earth far longer. Most of this wall is blank before writing began; every empire you will study fits in the last stretch.' },
      { name: 'the trade-route table', text: 'The Silk Roads were many routes, not one road, linking China, India, Persia and the Mediterranean. Silk went west, but so did paper, plague and ideas, including the spread of Buddhism and Islam.' },
    ],
    people: [
      { name: 'Dara', title: 'the teaching assistant', woman: true, at: 1,
        lines: ['I turn the globe slowly when I explain a trade route. Seeing it round makes the shortest path look so different from a flat map.',
          'Most of my students think history is dates. It is really cause and effect: why did this happen, and why then?',
          'Try tracing the route from Venice to Beijing with your finger. Then think about how long that took without engines.'] },
    ],
  },
  vandekamp: {
    name: 'the Seminar Room', hall: 'atheneum', floor: 0,
    stations: ['the demonstration table', 'the round table'],
    teacher: { name: 'Professor Soraya Vandekamp', short: 'Professor Vandekamp', woman: true, subject: 'Philosophy',
      about: 'Teaches philosophy and the first class on world religions. Started in physics, then kept asking “but why does that work?” until she was a philosopher.',
      hello: 'I teach philosophy and the first class on world religions. I started in physics and kept asking why, until I landed here. Questions welcome.' },
    exhibits: [
      { name: 'the trolley model', text: 'Philippa Foot posed it in 1967: a runaway trolley will kill five people unless you divert it to a track where it kills one. Most say divert, yet most say do not push a man off a bridge to stop it. That gap is where ethics begins.' },
      { name: 'the ship of Theseus', text: 'If you replace every plank of a ship one by one, is it still the same ship? Plutarch told the puzzle, and philosophers still use it to ask what keeps a person or a thing the same over time.' },
    ],
    people: [
      { name: 'Jun', title: 'the graduate assistant', woman: false, at: 1,
        lines: ['I help run the discussion groups. The rule at this table is simple: attack the argument, never the person who made it.',
          'Changing your mind because of a good argument is not losing. It is the whole point of the exercise.'] },
    ],
  },
  // ——— the Atheneum, upstairs ———
  pakulski: {
    name: 'the Archive Room', hall: 'atheneum', floor: 1, lab: 'archive',
    labNote: 'Glass cases of primary sources (letters, a ship’s ledger, a census page), a map chest, and a reading desk with cotton gloves; an archive intern is sorting boxes.',
    stations: ['the demonstration table', 'the source cases'],
    teacher: { name: 'Professor Dov Pakulski', short: 'Professor Pakulski', woman: false, subject: 'History',
      about: 'Teaches the ancient, medieval and modern European courses and the research classes. Spent a decade in archives, and still gets a little thrill when a dusty box holds a surprise.',
      hello: 'I teach European history and research. I spent ten years in archives. Nothing beats a dusty box holding something nobody has read in ages.' },
    exhibits: [
      { name: 'the source cases', text: 'Historians call original records primary sources: letters, diaries, laws, photographs, receipts. These cases show a ship’s ledger, a census page and a private letter, each telling a different part of one town’s story.' },
      { name: 'the census page', text: 'The U.S. census has counted everyone every ten years since 1790. Names stay sealed for 72 years, so today researchers can read the 1950 census and earlier. The 1960 records open in 2032.' },
    ],
    people: [
      { name: 'Pilar', title: 'the archive intern', woman: true, at: 1,
        lines: ['I wear cotton gloves for some papers, but not all. Oils on skin hurt paper; clean dry hands are actually fine for most documents.',
          'My job is sorting a donated attic. A shoebox of receipts can tell you more about daily life than a king’s speech.'] },
    ],
  },
  kolhatkar: {
    name: 'the Room of Many Doors', hall: 'atheneum', floor: 1, lab: 'artifacts',
    labNote: 'A circular room with a shelf of sacred texts, a case of prayer beads and lamps from many traditions, and a great calendar wheel; replicas only, each labeled; a curator’s assistant tends them.',
    stations: ['the demonstration table', 'the sacred shelf', 'the prayer case'],
    teacher: { name: 'Professor Anand Kolhatkar', short: 'Professor Kolhatkar', woman: false, subject: 'Religious Studies',
      about: 'Teaches the study of religion as a scholar, not a believer for or against: texts, history, practice and how people actually live their faith. Has visited temples, mosques, synagogues and churches on four continents.',
      hello: 'I study religion as a historian would: carefully, fairly, curious about every tradition. You need not believe anything to take this class.' },
    exhibits: [
      { name: 'the sacred shelf', text: 'Each text shown here is treated as its tradition treats it: a Torah scroll is read with a pointer and not touched, a Qur’an is kept raised, and the Guru Granth Sahib is given a seat of honor. These are study replicas.' },
      { name: 'the prayer case', text: 'Prayer beads appear in many traditions: the rosary in Catholic practice, the mala in Hindu and Buddhist practice, the misbaha in Islam. Counting repetitions lets the mind rest and the hands stay busy.' },
      { name: 'the calendar wheel', text: 'Religious calendars follow different clocks. The Islamic calendar is lunar and about 11 days shorter than the solar year, so Ramadan moves through the seasons. The Jewish calendar adds a leap month in some years to keep pace with them.' },
    ],
    people: [
      { name: 'Imani', title: 'the curator’s assistant', woman: true, at: 1,
        lines: ['Every object here comes with a rule about respect. We ask first, handle gently, and never set a text on the floor.',
          'People think comparing religions means ranking them. Scholars do the opposite: we try to understand each one on its own terms.'] },
    ],
  },
  // ——— the Great Theater ———
  barzegar: {
    name: 'the Art Studio', hall: 'theater', floor: 0, lab: 'studio',
    labNote: 'Easels in a circle under a skylight, a model’s stand with a draped chair, a pigment cabinet, a potter’s wheel and a kiln; a model sits for drawing, a technician tends the kiln.',
    stations: ['the demonstration table', 'the model’s stand', 'the kiln'],
    teacher: { name: 'Professor Nilufar Barzegar', short: 'Professor Barzegar', woman: true, subject: 'Visual Arts',
      about: 'Teaches drawing, painting, sculpture, ceramics and digital art. A painter who came to teaching after her work sold and she realized she liked helping others see more than selling her own.',
      hello: 'I teach drawing, painting, clay and digital art. Nobody is born able to draw: seeing is a skill, and I can teach it. Bring patience.' },
    exhibits: [
      { name: 'the still-life table', text: 'Artists have arranged bowls, fruit and cloth to study light for centuries. A still life holds still, so you can take an hour to see exactly how light falls and where shadows turn cool or warm.' },
      { name: 'the kiln', text: 'Clay must be bone dry before firing, because trapped water turns to steam and can burst a pot. A first firing is about 1,800°F; some glaze firings reach 2,200°F. The kiln is opened only after it cools.' },
      { name: 'the pigment cabinet', text: 'Ultramarine blue was once ground from lapis lazuli mined in Afghanistan, and cost more than gold. Painters saved it for the most important robes. A cheap synthetic version was invented in 1826.' },
    ],
    people: [
      { name: 'Cosmo', title: 'the model', woman: false, at: 1,
        lines: ['I hold a pose for twenty minutes, then rest five. Good drawing models learn to find a pose they can hold without shaking.',
          'The best part is watching ten people draw the same chair ten ways. Nobody is wrong; everyone sees something different.'] },
      { name: 'Lena', title: 'the kiln technician', woman: true, at: 2,
        lines: ['I load the kiln with a bit of space around every pot so heat reaches it evenly. Pots that touch can fuse together.',
          'Clay shrinks about ten percent as it dries and fires, so everything you make comes out smaller than you shaped it.'] },
    ],
  },
  fairbrother: {
    name: 'the Music Room', hall: 'theater', floor: 0, lab: 'music',
    labNote: 'A grand piano with its lid open to show the strings, a tuning fork stand, a corner of hand drums and a rack of student instruments; an accompanist is at the piano.',
    stations: ['the demonstration table', 'the piano', 'the drum corner'],
    teacher: { name: 'Professor Callum Fairbrother', short: 'Professor Fairbrother', woman: false, subject: 'Music',
      about: 'Teaches theory, ear training, history and composition, and how to practice and perform. A cellist and a songwriter who plays in a Friday-night band in the village.',
      hello: 'I teach how music works and how to make it. I play cello by day and guitar in a band on Fridays. Everybody can learn to hear more than they do now.' },
    exhibits: [
      { name: 'the tuning fork', text: 'A tuning fork rings at one pitch. The standard orchestral A is 440 vibrations every second. Strike it and touch its stem to a tabletop: the whole table sings, because vibration travels through wood.' },
      { name: 'the open piano', text: 'Inside, a piano has about 230 strings, tight enough that together they pull with some 20 tons of force. Each key swings a felt hammer to strike them. Move up an octave and the pitch doubles in frequency.' },
    ],
    people: [
      { name: 'Ravi', title: 'the accompanist', woman: false, at: 1,
        lines: ['I play the piano so singers can hear the harmony under their melody. A good accompanist listens more than they play.',
          'I practice slowly, on purpose. If you can play it clean at half speed, you can play it clean at full speed.'] },
    ],
  },
  ibarguen: {
    name: 'the Stage', hall: 'theater', floor: 0, lab: 'stage',
    labNote: 'The real stage under the fly tower: a table at center stage, wings with rope rails and props tables, and a lighting gallery overhead; a stage manager and a lighting technician are at work.',
    stations: ['the demonstration table', 'the wings', 'the lighting gallery'],
    teacher: { name: 'Professor Esperanza Ibarguen', short: 'Professor Ibarguen', woman: true, subject: 'Theater',
      about: 'Teaches acting, directing, playwriting and stagecraft, on the stage itself. An actor and director for twenty-five years who believes every shy student has a voice waiting.',
      hello: 'I teach acting, directing, writing and stagecraft, right here on the stage. I feared audiences once. Stagefright is energy with nowhere to go.' },
    exhibits: [
      { name: 'the ghost light', text: 'Theaters leave a single bulb burning on the empty stage between shows. It keeps people from stepping into the dark orchestra pit, and, by tradition, it lets the theater’s ghosts have their own performances.' },
      { name: 'the fly system', text: 'Counterweights balance scenery against steel weights, so a single stagehand can lift a pipe holding hundreds of pounds with one hand. The tower above the stage hides all the lifted scenery out of the audience’s sight.' },
      { name: 'the prompt book', text: 'The stage manager keeps a copy of the script marked with every cue for lights, sound and scenery. During a show, the stage manager calls each cue aloud, and the crew obeys, in perfect silence.' },
    ],
    people: [
      { name: 'Marcus', title: 'the stage manager', woman: false, at: 1,
        lines: ['I run the show from the wings. I call every light and sound cue, and my voice is the only one the crew listens to.',
          'The golden rule is “be early.” Fifteen minutes early is on time; on time is late.',
          'If something goes wrong, the audience should never know. That is the whole job, really.'] },
      { name: 'Bea', title: 'the lighting technician', woman: true, at: 2,
        lines: ['Light is the cheapest magic in the theater. A single color can change a scene from a morning to a funeral.',
          'Every lamp up here has a safety cable. We never skip it, because a falling lamp is a long way down.'] },
    ],
  },
};

export const CLASSES = [
  // ——— History ———
  {
    id: 'hist101', code: 'HIST 101', title: 'World History I', level: 'basic', room: 'ejiofor', needs: [],
    blurb: 'The story of people from the first farms and cities to about 1500: how states, empires, trade and the great religions took shape in every part of the world.',
    learn: ['Explain why farming led to cities and states', 'Compare great empires of Asia, Africa, Europe and the Americas', 'Trace how trade carried goods, ideas and disease', 'Read a map and a timeline together'],
    world: 'Understanding how the world got here helps you read news, travel and argue about the present with more care.',
    outline: ['The first farmers, cities and states', 'Empires: Persia, India, China and Rome', 'Trade, faith and the great world religions', 'The world around 1500: connections and collisions'],
  },
  {
    id: 'hist102', code: 'HIST 102', title: 'World History II', level: 'basic', room: 'ejiofor', needs: [],
    blurb: 'World history since about 1500: oceans crossed, empires built and broken, revolutions and industry, two world wars and the connected world of today.',
    learn: ['Describe how global trade and empire changed the world', 'Explain causes of revolutions and industrialization', 'Summarize the world wars and decolonization', 'Connect past events to a modern headline'],
    world: 'Most of today’s borders, economies and conflicts trace back to these centuries, so they come up everywhere.',
    outline: ['Oceans, empires and the first global trade', 'Revolutions and the age of industry', 'World wars, decolonization and the Cold War', 'A connected world: 1989 to today'],
  },
  {
    id: 'hist103', code: 'HIST 103', title: 'American History', level: 'basic', room: 'ejiofor', needs: [],
    blurb: 'The history of the land that became the United States, from Native nations and colonies through the Revolution, the Civil War and the modern age.',
    learn: ['Explain why the colonies broke from Britain', 'Describe how slavery shaped the nation and the war', 'Summarize Reconstruction and industrial growth', 'Read the Constitution and Declaration in context'],
    world: 'Voting, rights, immigration and who counts as American are all live questions with long histories.',
    outline: ['Native nations, colonies and the Revolution', 'A new nation: the Constitution, slavery and expansion', 'Civil War and Reconstruction', 'The modern United States: industry to today'],
  },
  {
    id: 'hist201', code: 'HIST 201', title: 'Ancient Greece & Rome', level: 'intermediate', room: 'ejiofor', needs: ['hist101'],
    blurb: 'The Greek city-states and Rome from republic to empire: politics, war, law, daily life and the ideas that still shape Western institutions.',
    learn: ['Compare Athens and Sparta', 'Explain how the Roman Republic became an empire', 'Describe daily life of ordinary people', 'Read excerpts from ancient historians critically'],
    world: 'Democracy, law, architecture and many words you use every day come from these two civilizations.',
    outline: ['Greek city-states and the idea of the polis', 'Athens, Sparta and the great wars', 'Rome from republic to empire', 'Daily life, law and the fall of the western empire'],
  },
  {
    id: 'hist202', code: 'HIST 202', title: 'Medieval Worlds', level: 'intermediate', room: 'pakulski', needs: ['hist101'],
    blurb: 'The world from about 500 to 1500: Byzantium, the Islamic caliphates, medieval Europe, Africa, the Mongols, and the Silk Roads that joined them.',
    learn: ['Explain what happened after Rome’s western fall', 'Compare medieval societies across three continents', 'Describe how plague and trade changed the world', 'Use medieval sources with care'],
    world: 'Universities, banks, hospitals and many ideas in math and medicine reached modern life through these centuries.',
    outline: ['After Rome: three heirs of the Roman world', 'Medieval Africa, Asia and the Silk Roads', 'Villages, castles and cathedrals in Europe', 'Plague, war and the road to the Renaissance'],
  },
  {
    id: 'hist203', code: 'HIST 203', title: 'Modern Europe', level: 'intermediate', room: 'pakulski', needs: ['hist102'],
    blurb: 'Europe from the French Revolution to today: nations, industry and empire, the world wars and the Holocaust, the Cold War and the European Union.',
    learn: ['Explain the causes of the French Revolution', 'Describe how nationalism and industry reshaped Europe', 'Summarize the causes of both world wars', 'Explain how the European Union began'],
    world: 'Europe’s history explains current alliances, borders and debates over immigration and identity.',
    outline: ['The French Revolution and Napoleon', 'Industry, nations and empire in the 1800s', 'The world wars and the Holocaust', 'Cold War Europe and the European Union'],
  },
  {
    id: 'hist301', code: 'HIST 301', title: 'Historical Methods', level: 'advanced', room: 'pakulski', needs: ['hist101', 'hist102'],
    blurb: 'How historians actually work: finding sources, judging their reliability, asking good questions and building an argument from evidence.',
    learn: ['Tell primary from secondary sources', 'Search archives and databases', 'Analyze a source for bias and purpose', 'Cite sources correctly in footnotes'],
    world: 'Checking a source and weighing evidence is a skill every researcher, reporter and lawyer needs.',
    outline: ['Primary and secondary sources', 'Finding evidence in archives and databases', 'Reading a source: bias, context and purpose', 'Citing, footnotes and avoiding plagiarism'],
  },
  {
    id: 'hist302', code: 'HIST 302', title: 'Senior Research Seminar', level: 'advanced', room: 'pakulski', needs: ['hist301'],
    blurb: 'Your own piece of historical research: choose a question, read what others have said, gather evidence and write and defend a thesis.',
    learn: ['Pick a question that can be answered', 'Write a literature review', 'Draft an evidence-based argument', 'Present and defend your findings'],
    world: 'A finished research paper proves you can manage a long project, which is exactly what employers and graduate programs look for.',
    outline: ['Choosing a question you can answer', 'Building a literature review', 'Argument and evidence: drafting the paper', 'Revising, presenting and defending your thesis'],
  },
  // ——— Philosophy ———
  {
    id: 'phil101', code: 'PHIL 101', title: 'Intro to Philosophy', level: 'basic', room: 'vandekamp', needs: [],
    blurb: 'The big questions, asked carefully: what can we know, what is a mind, are we free, and what makes a life good. You learn to build and test arguments.',
    learn: ['Identify the premises and conclusion of an argument', 'Explain skepticism and why it matters', 'State the mind-body problem', 'Argue both sides of a hard question'],
    world: 'Thinking clearly and arguing fairly helps in law, science, business and every difficult conversation.',
    outline: ['What philosophy is and how arguments work', 'Knowledge and doubt: what can we be sure of?', 'Mind, body and the self', 'Free will and the meaning of life'],
  },
  {
    id: 'phil102', code: 'PHIL 102', title: 'Ethics', level: 'basic', room: 'vandekamp', needs: [],
    blurb: 'How should we live and treat one another? The three great theories of right and wrong, tried on real cases in medicine, technology and work.',
    learn: ['Explain utilitarianism, duty ethics and virtue ethics', 'Apply each theory to a hard case', 'Spot the difference between a law and a moral rule', 'Defend your own view with reasons'],
    world: 'Doctors, engineers, managers and voters all face choices where the right answer is not obvious.',
    outline: ['Consequences: utilitarianism', 'Duties and rights: Kant and deontology', 'Virtue: Aristotle and the good life', 'Applying ethics: hard cases in medicine, tech and work'],
  },
  {
    id: 'phil201', code: 'PHIL 201', title: 'Logic & Critical Reasoning', level: 'intermediate', room: 'vandekamp', needs: ['phil101'],
    blurb: 'The rules of good reasoning: valid and sound arguments, common fallacies, a taste of formal logic and weighing evidence in everyday life.',
    learn: ['Test an argument for validity and soundness', 'Name and avoid common fallacies', 'Build a truth table', 'Judge evidence and simple probabilities'],
    world: 'You will spot weak arguments in ads, politics and your own thinking, and build stronger ones.',
    outline: ['Arguments, validity and soundness', 'Common fallacies and how to spot them', 'Propositional logic and truth tables', 'Evidence, probability and everyday reasoning'],
  },
  {
    id: 'phil202', code: 'PHIL 202', title: 'History of Western Philosophy', level: 'intermediate', room: 'vandekamp', needs: ['phil101'],
    blurb: 'A guided walk through the major thinkers from ancient Greece to the nineteenth century, and how each answered the one before.',
    learn: ['Summarize Plato’s and Aristotle’s views', 'Explain what changed with Descartes, Locke and Hume', 'Describe Kant’s answer to Hume', 'Read a short primary text closely'],
    world: 'Many ideas about rights, science and the self in modern life came from these thinkers’ arguments.',
    outline: ['Socrates, Plato and Aristotle', 'Late antiquity and medieval thinkers', 'Descartes, Locke and Hume: modern philosophy begins', 'Kant, Hegel, Mill and Nietzsche'],
  },
  {
    id: 'phil301', code: 'PHIL 301', title: 'Knowledge, Mind & Reality', level: 'advanced', room: 'vandekamp', needs: ['phil202'],
    blurb: 'Advanced questions about what is real, how we know, and what a mind is, from time and causation to consciousness and machines.',
    learn: ['Explain theories of knowledge and justification', 'Discuss personal identity and causation', 'Compare theories of consciousness', 'Argue about whether machines can think'],
    world: 'Questions about minds and AI are now practical ones for scientists, lawyers and engineers.',
    outline: ['Epistemology: knowledge, belief and justification', 'Metaphysics: time, causation and personal identity', 'Philosophy of mind: consciousness and the brain', 'Science, AI and the limits of explanation'],
  },
  {
    id: 'phil302', code: 'PHIL 302', title: 'Political Philosophy', level: 'advanced', room: 'vandekamp', needs: ['phil102'],
    blurb: 'Why have governments at all? Theories of justice, liberty, equality and democracy, from Hobbes and Locke to Rawls and today’s debates.',
    learn: ['Explain social contract theory', 'Compare competing ideas of justice', 'Weigh liberty against equality', 'Write a short argued essay on a current policy question'],
    world: 'Debates about taxes, rights and protest all rest on these ideas, whether people notice or not.',
    outline: ['Why have a state? Hobbes and Locke', 'Justice: Rawls, Nozick and their critics', 'Liberty, equality and democracy', 'Protest, power and global justice'],
  },
  // ——— Religious Studies ———
  {
    id: 'rel101', code: 'REL 101', title: 'World Religions', level: 'basic', room: 'vandekamp', needs: [],
    blurb: 'An even-handed tour of the world’s major religions: what people believe, how they worship and how scholars study faith without taking sides.',
    learn: ['Describe core beliefs and practices of six traditions', 'Explain how scholars study religion fairly', 'Read a short sacred text in context', 'Talk about religious difference with respect'],
    world: 'Your coworkers, neighbors and patients may follow any of these traditions, and knowing them helps you work with them kindly.',
    outline: ['How scholars study religion', 'Judaism, Christianity and Islam', 'Hinduism and Buddhism', 'Indigenous traditions and new religious movements'],
  },
  {
    id: 'rel201', code: 'REL 201', title: 'The Bible: Scriptures & Their World', level: 'intermediate', room: 'kolhatkar', needs: ['rel101'],
    blurb: 'The Hebrew Bible and the New Testament read as history and literature: who wrote them, when, and how different communities have read them since.',
    learn: ['Outline the major books and genres', 'Explain how the books were written and collected', 'Compare readings by different traditions', 'Read a passage in its historical setting'],
    world: 'Phrases, stories and laws from these books appear throughout art, law, literature and politics.',
    outline: ['The Hebrew Bible: stories, law and prophets', 'How the Bible was written and collected', 'The Gospels and the early Christian movement', 'Reading scripture: history, literature and tradition'],
  },
  {
    id: 'rel202', code: 'REL 202', title: 'Islam: History & Practice', level: 'intermediate', room: 'kolhatkar', needs: ['rel101'],
    blurb: 'Islam from Muhammad’s time to now: the Qur’an, the five pillars, law and theology, Sufism, and the many ways Muslims live across the world.',
    learn: ['Describe the five pillars', 'Explain the Qur’an’s role and how it is studied', 'Outline the main branches and schools', 'Describe Muslim life in at least three regions'],
    world: 'About a quarter of humanity is Muslim, so understanding Islam matters in business, health care and civic life.',
    outline: ['Muhammad and the early community', 'The Qur’an and the hadith', 'Law, theology and Sufism', 'Islam today: diversity across the world'],
  },
  {
    id: 'rel203', code: 'REL 203', title: 'Religions of Asia', level: 'intermediate', room: 'kolhatkar', needs: ['rel101'],
    blurb: 'Hindu, Buddhist, Confucian, Daoist, Shinto, Sikh and Jain traditions: their stories, practices and how they have lived together and changed.',
    learn: ['Explain key ideas such as dharma, karma and nirvana', 'Describe how Buddhism spread across Asia', 'Compare Confucian and Daoist outlooks', 'Describe Asian religions in America'],
    world: 'Yoga, meditation and festivals like Diwali and Lunar New Year come from these traditions, and are part of life in many U.S. towns.',
    outline: ['Hindu traditions: gods, texts, yoga and devotion', 'The Buddha and the spread of Buddhism', 'Confucianism, Daoism and Shinto in East Asia', 'Sikhism, Jainism and Asian religions in America'],
  },
  {
    id: 'rel301', code: 'REL 301', title: 'Religion in America', level: 'advanced', room: 'kolhatkar', needs: ['rel101'],
    blurb: 'How religion has shaped, and been shaped by, American life: from Native traditions and colonial faiths to revivals, immigration and today’s politics.',
    learn: ['Explain the First Amendment’s two religion clauses', 'Describe major revivals and waves of immigration', 'Discuss the role of Black churches', 'Read data on religion in the U.S. today'],
    world: 'Religion is part of elections, schools, courts and workplaces, so reading it fairly is a civic skill.',
    outline: ['Native traditions and colonial religion', 'Revivals, immigration and religious freedom', 'Black churches and new American communities', 'Religion, politics and the nonreligious today'],
  },
  {
    id: 'rel302', code: 'REL 302', title: 'Theory & Method in Religious Studies', level: 'advanced', room: 'kolhatkar', needs: ['rel201', 'rel203'],
    blurb: 'The tools scholars use to study religion: classic theories, ritual and myth, interviews and fieldwork, and how to write about faith fairly.',
    learn: ['Compare classic theories of religion', 'Analyze a ritual or a myth', 'Plan an ethical interview or observation', 'Write about religion without taking sides'],
    world: 'The same skills of listening, observing and reporting fairly serve anthropologists, journalists and chaplains.',
    outline: ['Defining religion: Durkheim, Weber and James', 'Ritual, myth and symbol', 'Fieldwork: interviews and ethical observation', 'Writing about religion fairly'],
  },
  // ——— Visual Arts ———
  {
    id: 'art101', code: 'ART 101', title: 'Drawing I', level: 'basic', room: 'barzegar', needs: [],
    blurb: 'Learn to draw what you really see: contour, proportion, light and shadow, and perspective, with pencil and charcoal from real objects.',
    learn: ['Draw an object from observation with contour lines', 'Measure proportion by eye', 'Shade to show light and form', 'Draw a simple scene in perspective'],
    world: 'Drawing trains observation, and sketching ideas helps in design, engineering, medicine and every kind of planning.',
    outline: ['Seeing what is there: contour drawing', 'Shape, proportion and measuring by eye', 'Light, shadow and value', 'Perspective: drawing space and objects'],
  },
  {
    id: 'art102', code: 'ART 102', title: 'Design & Color', level: 'basic', room: 'barzegar', needs: [],
    blurb: 'The building blocks of any visual work: line, shape, texture, composition and color, practiced in small flat designs and one finished poster.',
    learn: ['Name the elements and principles of design', 'Arrange a balanced composition', 'Mix and combine colors on purpose', 'Finish a poster from sketch to final'],
    world: 'Posters, websites, packaging and slides all work better when someone understands layout and color.',
    outline: ['Line, shape, texture and the elements of design', 'Composition: balance, contrast and focal point', 'Color theory: hue, value, saturation and harmony', 'Designing a poster from sketch to finish'],
  },
  {
    id: 'art103', code: 'ART 103', title: 'History of Art', level: 'basic', room: 'barzegar', needs: [],
    blurb: 'A tour of art from cave paintings to today, in Europe and beyond: what artists made, for whom, and what it meant in its time.',
    learn: ['Recognize major styles from ancient art to modern', 'Explain how patrons and technology shaped art', 'Describe art outside Europe', 'Analyze one artwork in a short paragraph'],
    world: 'Looking closely at images is a useful skill in a world of ads, news photos and screens.',
    outline: ['Prehistoric to ancient Egypt and Greece', 'Medieval and Renaissance art', 'Baroque to Impressionism and modernism', 'Contemporary art and art beyond Europe'],
  },
  {
    id: 'art201', code: 'ART 201', title: 'Painting I', level: 'intermediate', room: 'barzegar', needs: ['art101'],
    blurb: 'Paint from observation with acrylic or oil: preparing surfaces, mixing from a limited palette, building a still life in layers.',
    learn: ['Prepare a canvas or panel', 'Mix a full range from a limited palette', 'Paint a still life from observation', 'Finish and care for a painting'],
    world: 'The color mixing and judging of value you practice here carries into photography, design, fashion and home decor.',
    outline: ['Materials, surfaces and preparing to paint', 'Mixing color: the limited palette', 'Painting from observation: still life', 'Layers, brushwork and finishing a painting'],
  },
  {
    id: 'art202', code: 'ART 202', title: 'Sculpture & Ceramics', level: 'intermediate', room: 'barzegar', needs: ['art101'],
    blurb: 'Make things in three dimensions: build forms in clay, hand-build and throw pots, then glaze and fire them in the kiln.',
    learn: ['Build a form over an armature', 'Hand-build a pot with coil, slab and pinch', 'Throw a simple cylinder on the wheel', 'Glaze and fire safely'],
    world: 'Three-dimensional thinking helps in product design, architecture and any craft business.',
    outline: ['Armatures, clay and building up form', 'Hand-building pots: coil, slab and pinch', 'Throwing on the wheel and trimming', 'Glazes, firing and the kiln'],
  },
  {
    id: 'art203', code: 'ART 203', title: 'Digital Art & Illustration', level: 'intermediate', room: 'barzegar', needs: ['art102'],
    blurb: 'Make images on a screen: layers and brushes, vector shapes and type, character illustration, and preparing files for print and web.',
    learn: ['Work with layers, brushes and resolution', 'Draw clean vector shapes and logos', 'Illustrate a character and a scene', 'Export files for print and web'],
    world: 'Illustration and graphic design are paid professions, and every business needs images.',
    outline: ['The digital canvas: layers, brushes and resolution', 'Vector shapes, type and logos', 'Illustration: character and storytelling', 'Exporting, color modes and preparing for print'],
  },
  {
    id: 'art301', code: 'ART 301', title: 'Senior Studio & Portfolio', level: 'advanced', room: 'barzegar', needs: ['art201', 'art202'],
    blurb: 'A final year of your own work: find a subject, make a connected body of pieces, take critiques and prepare to show and sell them.',
    learn: ['Develop a coherent body of work', 'Give and take a useful critique', 'Photograph and present work professionally', 'Write an artist statement and plan a first show'],
    world: 'A portfolio and a clear statement are the tools every artist, designer and illustrator uses to find clients and shows.',
    outline: ['Finding your subject and a body of work', 'Critique: giving and taking feedback', 'Photographing, framing and installing work', 'Artist statement, website and a first show'],
  },
  // ——— Theater ———
  {
    id: 'thea101', code: 'THEA 101', title: 'Intro to Theater', level: 'basic', room: 'ibarguen', needs: [],
    blurb: 'How theater works and where it came from: the stage and the audience, great plays, and everyone who makes a show happen.',
    learn: ['Describe the stages of theater history', 'Name the jobs behind a production', 'Read a play script', 'Write a short review of a performance'],
    world: 'Theater skills such as speaking, teamwork and staying calm under pressure serve in any career.',
    outline: ['What theater is: stage, audience and play', 'From Greek tragedy to the modern musical', 'Who makes a show: actor, director, designer, crew', 'Reading and reviewing a play'],
  },
  {
    id: 'thea102', code: 'THEA 102', title: 'Acting I', level: 'basic', room: 'ibarguen', needs: ['thea101'],
    blurb: 'The first steps in acting: relaxing, listening, playing an objective, and performing a scene with a partner and a short monologue.',
    learn: ['Warm up body and mind', 'Choose an objective and play it', 'Perform a two-person scene', 'Prepare and give a monologue'],
    world: 'Listening and speaking with purpose help in interviews, sales, teaching and public speaking.',
    outline: ['Relaxation, presence and listening', 'Objectives, obstacles and tactics', 'Scene work with a partner', 'Monologue and audition basics'],
  },
  {
    id: 'thea201', code: 'THEA 201', title: 'Voice & Movement', level: 'intermediate', room: 'ibarguen', needs: ['thea102'],
    blurb: 'Train the actor’s instrument: breath, posture and a healthy voice, then movement, gesture and physical character.',
    learn: ['Breathe and stand for strong speech', 'Project clearly without strain', 'Use movement to build a character', 'Practice stage-combat safety'],
    world: 'A clear, healthy voice and good posture help teachers, speakers, singers and anyone who speaks for a living.',
    outline: ['Breath, posture and a relaxed voice', 'Projection, articulation and range', 'Movement: weight, gesture and character', 'Stage combat safety and physical storytelling'],
  },
  {
    id: 'thea202', code: 'THEA 202', title: 'Stagecraft: Sets, Lights & Sound', level: 'intermediate', room: 'ibarguen', needs: ['thea101'],
    blurb: 'Backstage skills: build and paint scenery safely, hang and focus lights, run sound, and keep a show on track as a stage manager.',
    learn: ['Read a floor plan and build a simple set', 'Plan basic lighting and color', 'Cue sound and props', 'Keep a stage manager’s prompt book'],
    world: 'Concerts, events, film sets and theme parks all hire the people who know how to build, light and run a show.',
    outline: ['Reading a floor plan and building a set safely', 'Stage lighting: instruments, color and cues', 'Sound, props and costumes', 'Running a show: the stage manager’s prompt book'],
  },
  {
    id: 'thea203', code: 'THEA 203', title: 'Playwriting', level: 'intermediate', room: 'ibarguen', needs: ['thea101'],
    blurb: 'Write for the stage: characters who want something, dialogue that sounds real, scenes that build, and a finished ten-minute play.',
    learn: ['Give characters wants and conflict', 'Write natural dialogue', 'Structure a ten-minute play', 'Revise after hearing it read aloud'],
    world: 'Storytelling for the ear and for other people’s voices also helps in film, advertising, video games and speechwriting.',
    outline: ['Character, want and conflict', 'Dialogue that sounds like people', 'Structure: scenes and the ten-minute play', 'Revising from a table read'],
  },
  {
    id: 'thea301', code: 'THEA 301', title: 'Directing', level: 'advanced', room: 'ibarguen', needs: ['thea102', 'thea203'],
    blurb: 'Lead a production: analyze the script, form a concept, cast actors, block and rehearse a scene, and guide a show through tech week.',
    learn: ['Analyze a script and form a concept', 'Cast a show fairly', 'Block and rehearse a scene', 'Run tech week calmly'],
    world: 'Directing teaches leading people toward a shared goal, which is what managers and team leads do.',
    outline: ['The director’s concept and script analysis', 'Casting, auditions and building a cast', 'Blocking, rehearsal and working with actors', 'Tech week, previews and opening night'],
  },
  {
    id: 'thea302', code: 'THEA 302', title: 'Production Practicum', level: 'advanced', room: 'ibarguen', needs: ['thea201', 'thea202'],
    blurb: 'Put on a real show: plan the budget and calendar, rehearse, build, promote, sell tickets, perform on this stage, and strike the set afterward.',
    learn: ['Plan a production’s budget and schedule', 'Coordinate designers, actors and crew', 'Promote a show and sell tickets', 'Run performances and strike the set'],
    world: 'Producing a show is project management in real time, with a hard deadline and an audience.',
    outline: ['Planning a production: budget, calendar and venue', 'The rehearsal process and design meetings', 'Marketing, tickets and front of house', 'Performing, striking and the post-mortem'],
  },
  // ——— Music ———
  {
    id: 'mus101', code: 'MUS 101', title: 'Music Fundamentals', level: 'basic', room: 'fairbrother', needs: [],
    blurb: 'Read and understand written music: the staff, notes and rhythm, scales and keys, and how intervals and chords are built.',
    learn: ['Read notes on the treble and bass staff', 'Count rhythms in common time signatures', 'Build major and minor scales', 'Name intervals and basic chords'],
    world: 'Reading music lets you learn any instrument, join a group and understand how songs are put together.',
    outline: ['Pitch, the staff and reading notes', 'Rhythm, meter and time signatures', 'Scales, keys and the circle of fifths', 'Intervals and chords: how notes stack'],
  },
  {
    id: 'mus102', code: 'MUS 102', title: 'Ear Training & Sight-Singing', level: 'basic', room: 'fairbrother', needs: ['mus101'],
    blurb: 'Train your ear: sing and name scale steps, hear intervals and chords, and write down rhythms and short melodies from sound.',
    learn: ['Sing a melody from notation', 'Identify common intervals by ear', 'Write a short rhythm from dictation', 'Hear basic chord types'],
    world: 'A trained ear helps you learn songs fast, play by ear, tune an instrument and work with other musicians.',
    outline: ['Hearing steps: solfege and scale degrees', 'Intervals by ear', 'Rhythm dictation and sight-reading', 'Hearing chords and melodies'],
  },
  {
    id: 'mus201', code: 'MUS 201', title: 'Harmony & Theory', level: 'intermediate', room: 'fairbrother', needs: ['mus101'],
    blurb: 'How chords work together: triads and seventh chords, progressions and cadences, voice leading and part writing, and changing keys.',
    learn: ['Build chords from any key', 'Write common chord progressions', 'Connect chords with smooth voice leading', 'Analyze a short piece'],
    world: 'Knowing harmony lets you write songs, arrange for a band or accompany a singer.',
    outline: ['Triads and seventh chords in a key', 'Chord progressions and cadences', 'Voice leading and part writing', 'Modulation and borrowed chords'],
  },
  {
    id: 'mus202', code: 'MUS 202', title: 'Music History & World Music', level: 'intermediate', room: 'fairbrother', needs: ['mus101'],
    blurb: 'Music from chant to hip-hop, in Europe and around the world: who made it, how it sounded and how styles grew out of one another.',
    learn: ['Place major composers and styles in order', 'Hear the differences among eras', 'Describe music of Africa, India and Indonesia', 'Trace jazz, blues, rock and hip-hop'],
    world: 'Knowing where styles come from deepens listening and helps musicians, teachers and critics talk about music.',
    outline: ['Music before 1750: chant to Bach', 'Classical and Romantic: Mozart to Mahler', 'Blues, jazz, rock and hip-hop', 'Music of Africa, India, Indonesia and Latin America'],
  },
  {
    id: 'mus203', code: 'MUS 203', title: 'Composition & Songwriting', level: 'intermediate', room: 'fairbrother', needs: ['mus201'],
    blurb: 'Write your own music: melody and motif, lyrics and song form, arranging for voices and instruments, and recording a finished song.',
    learn: ['Write a memorable melody', 'Shape a song into verse, chorus and bridge', 'Arrange for several instruments', 'Notate and record a song'],
    world: 'Songwriting is a skill in its own right, and arranging and recording are how most working musicians earn.',
    outline: ['Melody: shape, motif and phrase', 'Lyrics and form: verse, chorus and bridge', 'Arranging for instruments and voices', 'Notating, recording and sharing your song'],
  },
  {
    id: 'mus301', code: 'MUS 301', title: 'Performance & Recording', level: 'advanced', room: 'fairbrother', needs: ['mus203'],
    blurb: 'Perform and record well: practice that works, playing in an ensemble, microphones and a first recording, mixing, and giving a recital.',
    learn: ['Plan and carry out effective practice', 'Play in an ensemble: blend and balance', 'Record with microphones and an interface', 'Mix a track and give a short recital'],
    world: 'Performing calmly and recording cleanly are the working skills of gigging musicians, teachers and producers.',
    outline: ['Practice that works: plan, slow down, repeat', 'Ensemble skills: blend, balance and following', 'Microphones, interfaces and a first recording', 'Mixing, mastering and giving a recital'],
  },
];

export const MAJORS = [
  { id: 'history', name: 'History', hallId: 'atheneum', open: true,
    about: 'The past, read from the evidence: empires and everyday lives, and how we know what we know.',
    likes: ['why', 'words', 'puzzle', 'teach'],
    degree: ['hist101', 'hist102', 'hist103', 'hist201', 'hist202', 'hist203', 'hist301', 'hist302'],
    minor: ['hist101', 'hist102', 'hist103', 'hist201', 'hist203'],
    careers: ['Teacher', 'Archivist', 'Museum curator', 'Paralegal', 'Policy analyst'] },
  { id: 'philosophy', name: 'Philosophy', hallId: 'atheneum', open: true,
    about: 'Clear thinking on the hardest questions: right and wrong, knowledge, minds and justice.',
    likes: ['why', 'puzzle', 'words', 'justice'],
    degree: ['phil101', 'phil201', 'phil102', 'phil202', 'psy101', 'pols101', 'phil301', 'phil302'],
    minor: ['phil101', 'phil102', 'phil201', 'phil202', 'phil302'],
    careers: ['Lawyer', 'Ethics consultant', 'Policy analyst', 'Writer', 'Professor'] },
  { id: 'religion', name: 'Religious Studies', hallId: 'atheneum', open: true,
    about: 'The world’s traditions studied fairly: beliefs, texts, practices and how people live them.',
    likes: ['why', 'people', 'words', 'teach'],
    degree: ['rel101', 'hist101', 'phil101', 'rel201', 'rel202', 'rel203', 'rel301', 'rel302'],
    minor: ['rel101', 'rel201', 'rel202', 'rel203', 'rel301'],
    careers: ['Chaplain', 'Nonprofit worker', 'Teacher', 'Journalist', 'Community organizer'] },
  { id: 'art', name: 'Visual Arts', hallId: 'theater', open: true,
    about: 'Drawing, painting, clay and digital art: learn to see, make things, and build a portfolio.',
    likes: ['create', 'design', 'hands', 'people'],
    degree: ['art101', 'art102', 'art103', 'art201', 'art202', 'art203', 'comm101', 'art301'],
    minor: ['art101', 'art102', 'art103', 'art201', 'art203'],
    careers: ['Illustrator', 'Graphic designer', 'Studio artist', 'Art teacher', 'Gallery assistant'] },
  { id: 'theater', name: 'Theater', hallId: 'theater', open: true,
    about: 'Acting, directing, writing and stagecraft, learned by putting on real shows.',
    likes: ['perform', 'create', 'people', 'lead'],
    degree: ['thea101', 'thea102', 'art101', 'thea201', 'thea202', 'thea203', 'thea301', 'thea302'],
    minor: ['thea101', 'thea102', 'thea201', 'thea202', 'thea203'],
    careers: ['Actor', 'Stage manager', 'Director', 'Lighting designer', 'Drama teacher'] },
  { id: 'music', name: 'Music', hallId: 'theater', open: true,
    about: 'How music works and how to make it: reading, listening, writing, performing and recording.',
    likes: ['perform', 'create', 'puzzle', 'teach'],
    degree: ['mus101', 'mus102', 'thea101', 'mus201', 'mus202', 'mus203', 'art103', 'mus301'],
    minor: ['mus101', 'mus102', 'mus201', 'mus202', 'mus203'],
    careers: ['Performer', 'Music teacher', 'Songwriter', 'Recording engineer', 'Church musician'] },
];

export const PATHS = [
  { id: 'artist', title: 'How to become a working artist',
    steps: [
      'Make work often and build a portfolio of 10 to 20 strong pieces around one clear focus. For actors and musicians: a headshot, resume and audition pieces.',
      'Photograph your work well, and put it on a simple website with an artist statement and a way to contact you.',
      'Show locally first: open calls, group shows, markets, co-ops, open mics and community theaters. Each credit builds your list.',
      'Apply for grants, residencies and fellowships. Real ones rarely charge more than a small fee, so be wary of any that ask for a lot.',
      'Treat it as a business. Keep records, price work to cover time and costs, and set aside tax: artists are usually self-employed and pay estimated tax quarterly.',
      'Learn the basics of contracts and copyright. You own your work from the moment you make it; check your state’s rules on sales tax.',
      'Keep a steady income too: teaching, commissions or part-time work. Many colleges ask for an MFA to teach, so check requirements.',
    ] },
  { id: 'curator', title: 'How to become a museum curator',
    steps: [
      'Earn a bachelor’s degree in art history, history, anthropology or a related field, and learn the basics of research and writing.',
      'Volunteer or intern at a museum, library or historical society as early as you can. Experience counts as much as grades.',
      'Choose a specialty, such as a period, region or kind of object, and read widely about it.',
      'Most curator jobs ask for a master’s degree in art history, museum studies or the field; large research museums often prefer a PhD.',
      'Start in entry roles such as collections assistant, registrar or education staff, then move up as you gain experience.',
      'Learn exhibition work: research, writing labels, handling objects, budgets and working with lenders and artists.',
      'Join the American Alliance of Museums, and watch its job board and your region’s museum association for openings.',
    ] },
];
