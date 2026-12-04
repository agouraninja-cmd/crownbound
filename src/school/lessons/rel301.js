// REL 301 — Religion in America. Professor Anand Kolhatkar, the Room of Many Doors
// (the Atheneum). Native traditions and colonial religion; revivals, immigration and
// the First Amendment; Black churches and new American communities (Latter-day
// Saints, Pentecostals, Muslims, Sikhs); religion, politics, the law today and the
// nonreligious, with how to read the data. Taught as a scholar of religion teaches
// it: described fairly, with the evidence. REL 101 gave the first sketch of how
// scholars work; REL 302 goes deeper into the theories and methods, so this class
// stays with the history, the law and the numbers. Stations: 0 the demonstration
// table (maps, case cards, charts), 1 the sacred shelf (texts new to America),
// 2 the prayer case. Imani, the curator’s assistant, tends them. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel301-1',
    title: 'Native traditions and colonial religion',
    minutes: 14,
    goals: [
      'Describe how Native traditions and the colonists’ faiths differed',
      'Contrast the religious rules of Virginia, Massachusetts and Rhode Island',
      'Explain what an established church is',
    ],
    steps: [
      {
        say: 'Welcome back. This class is about one country’s religious story. We start before there was a country, with the people who were already here.',
        board: {
          title: 'REL 301 · Lesson 1: The first religions',
          lines: [
            'Native nations: hundreds of peoples, hundreds of traditions',
            'Spanish missions and the Pueblo Revolt',
            'English colonies: Virginia, Massachusetts, Rhode Island',
            'Established churches, and who they left out',
          ],
        },
      },
      { say: 'First, a correction. There was never one “Native American religion.” There were hundreds of nations, each with its own language and ways.' },
      {
        say: 'Still, scholars notice themes that many nations share. Treat these as patterns, not rules. Every nation has its own story.',
        board: {
          title: 'Themes in many Native traditions',
          lines: [
            'Land is not just property; particular places are sacred',
            'People live in relationship with animals, plants, ancestors',
            'Ceremony is shared by the community, not private',
            'Teaching is oral: stories told by elders, season by season',
          ],
        },
      },
      { say: 'Place matters. The Diné (Navajo) honor four sacred mountains that mark their homeland. For the Lakota, the Black Hills, Paha Sapa, are a holy place.' },
      { say: 'Many Native communities do not set religion apart from farming, family, language and government. Ceremony runs through all of them.' },
      { say: 'Europeans arrived with the opposite assumption: that religion is a clear set of beliefs you hold, and that a church is where you practice it.' },
      {
        say: 'Spain came first: St. Augustine in 1565, Santa Fe in 1610. Franciscan missions sought to convert Native people to Catholicism.',
      },
      { say: 'In 1680 the Pueblo peoples of New Mexico rose together and drove the Spanish out for about twelve years. Banned ceremonies were one cause.' },
      {
        check: {
          ask: 'Why do scholars avoid the phrase “Native American religion” in the singular?',
          replies: ['Because Native nations were many peoples with distinct traditions', 'Because Native peoples had no religion at all', 'Because all nations shared one set of beliefs', 'Because it is too long to say'],
          right: 0,
          why: 'Hundreds of nations meant hundreds of traditions. Some themes recur, such as sacred places, but each nation’s ways are its own.',
        },
      },
      {
        say: 'Now the English. In 1607 Jamestown, Virginia, began as a colony with an official church: the Church of England. Colonists paid taxes to support it.',
        board: {
          title: 'Three answers to one question',
          lines: [
            'The question: who decides what people may believe?',
            'Virginia (1607): official Church of England',
            'Massachusetts Bay (1630): Puritan, enforced',
            'Rhode Island (1636): conscience left free',
          ],
        },
      },
      {
        say: 'An established church is one the government officially backs, often with taxes. It does not mean everyone belongs; it means the state supports it.',
        board: {
          title: 'Established church',
          lines: [
            'Officially backed by the government',
            'Often paid for by taxes',
            'Others may be tolerated, punished or left out',
            'Virginia: Church of England · Massachusetts: Puritan',
          ],
        },
      },
      { say: 'Puritans settled Massachusetts Bay in 1630 to purify the Church of England. John Winthrop called their colony a “city upon a hill.”' },
      { say: 'Notice the irony. Puritans left England to worship freely but did not offer that freedom to others. In 1660 Boston hanged the Quaker Mary Dyer.' },
      { say: 'Roger Williams, a minister, argued government must not force belief. Massachusetts banished him in 1635; he founded Providence in 1636.' },
      {
        check: {
          ask: 'Which colony was set up so that the government would not compel anyone’s beliefs?',
          replies: ['Virginia, under its official church', 'Massachusetts Bay, under the Puritans', 'Rhode Island, founded by Roger Williams', 'Spanish Florida, under its missions'],
          right: 2,
          why: 'Williams founded Providence on freedom of conscience. Virginia and Massachusetts each backed an official church and sometimes punished dissent.',
        },
      },
      {
        say: 'Maryland, begun in 1634 by a Catholic proprietor, passed a Toleration Act in 1649, but only for Christians who accepted the Trinity.',
      },
      {
        say: 'William Penn, a Quaker, opened Pennsylvania to many faiths in 1681. Newport’s Touro Synagogue, built in 1763, still stands.',
      },
      {
        lab: {
          title: 'Four colonies, four answers',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out a map with a card for each colony. Read each card and answer what it asks.',
          steps: [
            {
              do: 'Read the Virginia card',
              ask: 'Virginia, 1607. What was the colony’s official church?',
              replies: ['The Church of England', 'The Quakers', 'No official church'],
              right: 0,
              why: 'Virginia established the Church of England, and the colonists’ taxes helped support its ministers.',
            },
            {
              do: 'Read the Providence card',
              ask: 'Roger Williams, 1636. What did he try to build?',
              replies: ['A colony with an official Puritan church', 'A colony where government would not force belief', 'A colony only for Catholics'],
              right: 1,
              why: 'Williams held that forcing belief damaged both the state and the faith. Providence was founded on freedom of conscience.',
            },
            {
              do: 'Read the Maryland card',
              ask: 'Maryland’s Toleration Act, 1649. Whom did it protect?',
              replies: ['Every religion, Jewish and Muslim included', 'Only Catholics', 'Christians who accepted the Trinity, Catholic or Protestant'],
              right: 2,
              why: 'It was tolerance with limits. The law protected Trinitarian Christians, and it punished those who denied the Trinity.',
            },
            {
              do: 'Read the Salem card',
              see: 'In 1692, fear of witchcraft in Massachusetts led to trials. Twenty people were executed, most of them hanged. Years later, some jurors publicly apologized.',
            },
          ],
          record: 'In your own words: how did “religious freedom” mean different things in different colonies?',
          after: 'No colony matched our modern idea. But the argument between them is where the idea began.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence each for Virginia, Massachusetts Bay and Rhode Island: who decided what people could believe?',
          example: 'Virginia: the government backed one official church, the Church of England.',
        },
      },
      {
        code: {
          title: 'Two colonies, two answers',
          kind: 'write',
          prompt: 'In two to four sentences, explain how Massachusetts Bay and Rhode Island differed on religious freedom. Name Roger Williams.',
          starter: 'All the colonies were the same about religion.',
          tests: [
            { name: 'Names Massachusetts or the Puritans', uses: 'massachusetts|puritan', flags: 'i' },
            { name: 'Names Rhode Island or Providence', uses: 'rhode island|providence', flags: 'i' },
            { name: 'Names Roger Williams', uses: 'williams', flags: 'i' },
            { name: 'Mentions conscience, force, banished or freedom', uses: 'conscience|force|banish|freedom|free', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 85 words', words: [25, 85] },
          ],
          hints: [
            'Say that Massachusetts Bay was ruled by Puritans who enforced their faith and banished dissenters.',
            'Then say that Roger Williams, who was banished, founded Providence in Rhode Island on freedom of conscience.',
          ],
          solution: 'Massachusetts Bay was run by Puritans, who enforced their own faith and banished people who disagreed. One of them, Roger Williams, was banished in 1635 and founded Providence, Rhode Island, where government would not force anyone’s conscience.',
          review: 'A good answer shows the contrast: enforced Puritan belief in Massachusetts against freedom of conscience in Rhode Island, naming Williams and not ranking the colonists as good or bad.',
          after: 'You described two answers to the same question. That is how historians of religion work.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Native America held hundreds of distinct nations and traditions, many tying religion closely to place, community and daily life.',
      'Spain brought Catholic missions; the Pueblo Revolt of 1680 was a response to their pressure on Native ceremonies.',
      'The English colonies answered “who decides belief?” three ways: an official church, enforced Puritanism, freedom of conscience.',
      'An established church is one the government supports; colonial diversity grew even where such churches stood.',
    ],
    words: [
      { term: 'established church', means: 'a church officially backed by the government, often with tax money' },
      { term: 'Puritans', means: 'English Protestants who wanted to purify the Church of England' },
      { term: 'freedom of conscience', means: 'the idea that no government should compel what a person believes' },
      { term: 'toleration', means: 'putting up with other faiths; weaker than full equality' },
      { term: 'mission', means: 'a settlement run by religious workers, aiming to convert and teach' },
      { term: 'Pueblo Revolt', means: 'the 1680 uprising that drove Spain out of New Mexico for years' },
    ],
    homework: {
      deed: 'Find whose homelands you live on and read one nation’s own website',
      how: 'Go to Native Land Digital and enter your town. Note the nations whose homelands include it. Then find one nation’s own website, and write five sentences on what it says about its history or its ceremonies in its own voice. About twenty minutes.',
      link: 'https://native-land.ca',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel301-2',
    title: 'Revivals, immigration and religious freedom',
    minutes: 14,
    goals: [
      'State the two religion clauses of the First Amendment and tell them apart',
      'Describe the two Great Awakenings and what they changed',
      'Explain how immigration and nativism shaped religion in the U.S.',
    ],
    steps: [
      {
        say: 'Today: one famous sentence, two waves of revival, and the people who kept arriving. We begin with the sentence.',
        board: {
          title: 'REL 301 · Lesson 2: Freedom and waves',
          lines: [
            'The First Amendment’s two religion clauses (1791)',
            'The Great Awakenings: revival and new churches',
            'Immigration: Irish, German, Jewish, Italian, then Asian',
            'Nativism and the fight for a place',
          ],
        },
      },
      {
        say: 'Here is the First Amendment’s opening, ratified in 1791. Read it slowly; every phrase matters.',
        board: {
          title: 'The First Amendment (1791)',
          lines: [
            '“Congress shall make no law respecting an establishment',
            'of religion, or prohibiting the free exercise thereof.”',
            'Clause 1: the Establishment Clause',
            'Clause 2: the Free Exercise Clause',
          ],
        },
      },
      { say: 'The Establishment Clause: government may not set up or favor a religion. The Free Exercise Clause: it may not ban people from practicing theirs.' },
      { say: 'At first, these limits bound only Congress. Some states kept official churches for years. Massachusetts was last, ending its state church in 1833.' },
      { say: 'Later the Fourteenth Amendment changed that. The Court applied Free Exercise to the states in 1940 and Establishment in 1947 (Everson).' },
      { say: 'Article VI bars any religious test for federal office. Jefferson’s 1802 “wall of separation” between church and state is his phrase, not the text’s.' },
      {
        check: {
          ask: 'A city pays to build a Christian-only chapel in a public park. Which clause is most likely the problem?',
          replies: ['Free Exercise, because people can’t pray', 'Establishment, because government favors one religion', 'Neither, because chapels are private', 'Article VI, because it is a test for office'],
          right: 1,
          why: 'Government money for one faith’s building favors that faith, which the Establishment Clause forbids. Nothing stops anyone from praying, so Free Exercise is not the issue.',
        },
      },
      {
        lab: {
          title: 'Which clause is it?',
          at: 0,
          intro: 'Come to the demonstration table. Imani has four case cards, each a real kind of dispute. For each one, decide which clause is at stake.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A public school has all students recite a prayer the state wrote. Which clause?',
              replies: ['Establishment', 'Free Exercise'],
              right: 0,
              why: 'In Engel v. Vitale (1962) the Court held that a state-written prayer led in public school violates the Establishment Clause.',
            },
            {
              do: 'Read card two',
              ask: 'A Seventh-day Adventist is fired for refusing Saturday work, then denied unemployment pay. Which clause?',
              replies: ['Establishment', 'Free Exercise'],
              right: 1,
              why: 'In Sherbert v. Verner (1963) the Court ruled for her: the state burdened her practice of her faith.',
            },
            {
              do: 'Read card three',
              see: 'In Wisconsin v. Yoder (1972) the Court let Amish families end formal schooling after eighth grade, finding that state law burdened their free exercise.',
            },
            {
              do: 'Notice the tension',
              see: 'The clauses can pull against each other. Making room for a faith can look like favoring it. A lot of religion law is about finding that line.',
            },
          ],
          record: 'In your own words: how can protecting free exercise sometimes clash with the Establishment Clause?',
          after: 'Two clauses, one aim: government neither pushes a faith nor blocks one.',
        },
      },
      {
        say: 'Now the revivals. In the 1730s and 40s Jonathan Edwards and George Whitefield called for personal conversion: the First Great Awakening.',
        board: {
          title: 'The Great Awakenings',
          lines: [
            '1st (1730s–40s): Edwards, Whitefield; personal conversion',
            '2nd (about 1800–1840s): camp meetings, circuit riders',
            'Cane Ridge, Kentucky, 1801: many thousands gathered',
            'Methodists and Baptists grew fastest; reform movements',
          ],
        },
      },
      { say: 'Whitefield preached outdoors to huge crowds. Edwards’s 1741 “Sinners in the Hands of an Angry God” is famous. Both stressed an inner turning.' },
      { say: 'The Second Great Awakening began about 1800. In 1801 thousands met at Cane Ridge, Kentucky, and circuit-riding preachers reached farms.' },
      { say: 'It changed the churches. Methodists and Baptists became the largest Protestant groups, and revivalists fueled abolition and temperance.' },
      { say: 'It also produced new groups, like the Latter-day Saints (1830) and Adventists. With no official church, groups had to win followers.' },
      {
        check: {
          ask: 'Why did Methodists and Baptists grow so fast after states ended official churches?',
          replies: ['The government paid them to grow', 'They competed for members, using revival and traveling preachers', 'Catholicism was banned', 'Only they were allowed to preach'],
          right: 1,
          why: 'Without state support, a church had to persuade people. Revival meetings and circuit riders reached ordinary families far from any town church.',
        },
      },
      {
        say: 'Now immigration. In the 1840s and 50s, Irish Catholics fleeing famine and German Catholics, Lutherans and Jews arrived in large numbers.',
        board: {
          title: 'Waves of arrival',
          lines: [
            '1840s–50s: Irish and German; Catholic, Lutheran, Jewish',
            '1850s–1900s: Chinese temples in the West; Exclusion Act, 1882',
            '1880–1924: Italian, Polish, Eastern European Jewish, Orthodox',
            '1924: quotas favoring northern and western Europe',
            '1965 law ends quotas: Hindus, Buddhists, Muslims, Sikhs',
          ],
        },
      },
      { say: 'Many did not welcome them. Nativism, hostility to immigrants, often had a religious edge. Philadelphia had riots in 1844 over school Bibles.' },
      { say: 'Public schools read the Protestant King James Bible. Catholics objected, and built parochial schools, a huge private school system.' },
      { say: 'In the 1850s the Know-Nothing movement ran against Catholics. In 1924 new quotas shrank arrivals from southern and eastern Europe.' },
      { say: 'A 1965 law ended national-origin quotas. In the decades after, more Hindus, Buddhists, Muslims and Sikhs arrived and built temples and mosques.' },
      {
        solve: {
          title: 'How long did the clause wait?',
          prompt: 'The Establishment Clause was ratified in 1791. The Court first applied it to the states in 1947. How many years later was that?',
          answer: 156,
          unit: 'years',
          hints: ['Subtract the earlier year from the later one.', '1947 − 1791 = 156.'],
          solution: '1947 − 1791 = 156 years. Until then, the clause was understood to bind only the federal government.',
          after: 'That wait is why states like Massachusetts could keep official churches into the 1800s.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between the Establishment Clause and the Free Exercise Clause?',
          look: ['government', 'official', 'practice', 'favor'],
          model: 'The Establishment Clause says government may not set up an official church or favor one religion. The Free Exercise Clause says government may not stop people from practicing their religion. One limits government pushing faith; the other limits government blocking it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The First Amendment has two clauses: no establishment of religion, and no prohibiting free exercise. They were applied to the states in the 1900s.',
      'The Great Awakenings stressed personal conversion and, with no official church, helped Methodists and Baptists become the largest Protestant groups.',
      'Waves of immigration brought Catholics, Jews, Orthodox Christians, and after 1965, many Asian faiths; nativism often met them.',
      'Courts keep balancing the clauses: do not favor a faith, and do not burden one.',
    ],
    words: [
      { term: 'Establishment Clause', means: 'the First Amendment rule against government setting up or favoring a religion' },
      { term: 'Free Exercise Clause', means: 'the rule against government prohibiting the practice of religion' },
      { term: 'Great Awakening', means: 'a wave of Protestant revival, in the 1700s and again from about 1800' },
      { term: 'camp meeting', means: 'a multi-day outdoor revival where families camped and heard preaching' },
      { term: 'nativism', means: 'hostility to immigrants in favor of those already settled' },
      { term: 'parochial school', means: 'a school run by a church, most often Catholic in the U.S.' },
    ],
    homework: {
      deed: 'Read one Supreme Court religion case summary and write five sentences',
      how: 'On Oyez, search for Engel v. Vitale, Sherbert v. Verner or Wisconsin v. Yoder. Read the summary. Write five sentences: who sued, what the clause at stake was, and how the Court ruled. About twenty minutes.',
      link: 'https://www.oyez.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel301-3',
    title: 'Black churches and new American communities',
    minutes: 14,
    goals: [
      'Explain how enslaved people shaped their own religion and what it meant to them',
      'Describe the roles Black churches have played in American life',
      'Name new communities, such as Latter-day Saints, Pentecostals and Muslims, and how they began',
    ],
    steps: [
      {
        say: 'Last time, laws and waves. Today, people making religion their own, starting with the Black church, one of the country’s great institutions.',
        board: {
          title: 'REL 301 · Lesson 3: Making a home',
          lines: [
            'Enslaved people’s faith: the “invisible institution”',
            'Free Black churches: Richard Allen and Absalom Jones',
            'Church, school and civil rights',
            'New communities: Latter-day Saints, Pentecostals, Muslims',
          ],
        },
      },
      { say: 'Africans were first brought to Virginia in 1619, with varied traditions of their own. Some were Muslim.' },
      { say: 'Many slaveholders feared Christianity for the enslaved; Virginia ruled in 1667 that baptism did not free anyone. Later they stressed obedience.' },
      { say: 'Enslaved people often did something else. They met in secret, in woods and cabins, in what scholars call the “invisible institution.”' },
      {
        say: 'They read the same Bible with different eyes. Exodus, God freeing a people, became central. Spirituals like “Go Down, Moses” sang that hope.',
        board: {
          title: 'The invisible institution',
          lines: [
            'Secret meetings, often at night, in woods and cabins',
            'Spirituals: songs of faith, sorrow and hope',
            'Same Bible, different reading: Exodus, not obedience',
            'Blends of African practice and Christianity',
          ],
        },
      },
      {
        check: {
          ask: 'Why did the Exodus story matter so much to many enslaved Christians?',
          replies: ['It taught obedience to masters', 'It described God freeing an enslaved people', 'It was the only book they could read', 'It was required by law'],
          right: 1,
          why: 'Exodus tells of God freeing a people from bondage. Many enslaved Christians read it as a promise about their own future, a very different reading from the one slaveholders preferred.',
        },
      },
      {
        say: 'In Philadelphia, Richard Allen and Absalom Jones left a white-led church in the early 1790s and built Black-led congregations.',
        board: {
          title: 'Free Black churches',
          lines: [
            'Free African Society, 1787: Allen and Jones',
            'Allen: Bethel, 1794; AME Church, 1816',
            'Jones: St. Thomas African Episcopal, 1794',
            'Black-led congregations became denominations',
          ],
        },
      },
      { say: 'Allen founded Bethel in 1794. It grew into the African Methodist Episcopal Church, formally organized in 1816, with Allen as bishop.' },
      {
        say: 'After the Civil War, freed people formed their own churches in great numbers. The National Baptist Convention began in 1895.',
        board: {
          title: 'The church as an institution',
          lines: [
            'One of the few places Black Americans fully controlled',
            'Worship, school, mutual aid, burial, savings and loans',
            'Colleges, such as Wilberforce University, grew from churches',
            'A base for leaders, organizing and political voice',
          ],
        },
      },
      {
        check: {
          ask: 'A church in 1900 ran a school, a savings fund and a burial society. What does that show?',
          replies: ['It was a community institution as well as a place of worship', 'It had abandoned worship', 'It was run by the government', 'It served only its minister'],
          right: 0,
          why: 'Where other institutions excluded Black Americans, the church filled many roles: worship, schooling, aid and leadership. That is why it was so central.',
        },
      },
      { say: 'This is why the church shaped civil rights. Congregations hosted mass meetings, trained leaders and gave singers and speakers a platform.' },
      { say: 'The Montgomery bus boycott began in 1955. Martin Luther King Jr., a Baptist pastor, helped found the SCLC in 1957.' },
      { say: 'In 1963 King wrote his “Letter from Birmingham Jail” to white clergy. That September a bomb at a Birmingham church killed four girls.' },
      {
        lab: {
          title: 'Weighing the evidence',
          at: 0,
          intro: 'Come to the demonstration table. A popular claim says spirituals hid escape maps. Let us treat it the way a historian would: look at the evidence.',
          steps: [
            {
              do: 'Read the claim card',
              see: 'The claim: songs like “Follow the Drinking Gourd” contained secret directions for escaping north. It appears in many books and websites.',
            },
            {
              do: 'Ask what kind of evidence we need',
              ask: 'What would be the strongest evidence that songs were used as escape codes?',
              replies: ['Many websites repeat it', 'Records from the time showing it was done', 'It makes a good story'],
              right: 1,
              why: 'Historians trust sources from the period. Repetition and a good story are not evidence, since a claim can be repeated a thousand times without a source.',
            },
            {
              do: 'Check what historians found',
              see: 'Historians of slavery find little or no evidence from the period for specific song-maps. The best-known version appears in later retellings. They remain skeptical.',
            },
            {
              do: 'Keep what is solid',
              ask: 'Which statement does the evidence clearly support?',
              replies: ['Spirituals were secret codes', 'Spirituals carried faith, sorrow and hope, and were sung in worship', 'Spirituals were invented in 1900'],
              right: 1,
              why: 'Accounts from the period describe spirituals as worship songs and expressions of feeling. Their depth does not need an unsupported code story to be real.',
            },
          ],
          record: 'In your own words: why does it matter to separate documented history from a good story?',
          after: 'Respecting a tradition means getting its history right, not just telling stories that sound good.',
        },
      },
      {
        say: 'Now the wider picture: groups that began here or came here. At the sacred shelf, Imani keeps some of their books.',
      },
      {
        lab: {
          title: 'Books and movements that made a home here',
          at: 1,
          intro: 'Come to the sacred shelf. Each text here is a replica, and each belongs to a community that made a home in America. Imani will name them.',
          steps: [
            {
              do: 'Look at the Book of Mormon',
              see: 'First published in 1830, the same year the church was organized. Latter-day Saints hold it as scripture alongside the Bible. After conflict they moved west; in 1847 Brigham Young led pioneers to the Salt Lake Valley.',
            },
            {
              do: 'Look at the Guru Granth Sahib',
              ask: 'Sikhs settled in California, and a gurdwara opened in Stockton in 1912. How is the Guru Granth Sahib treated?',
              replies: ['Like a living guru, with a seat of honor', 'Like any other book', 'It is kept locked away'],
              right: 0,
              why: 'Sikhs honor the Guru Granth Sahib as the eternal guru. It is given a raised seat, covered with cloth, and read in the gurdwara.',
            },
            {
              do: 'Look at the Qur’an on its stand',
              see: 'Muslims in America include descendants of enslaved Africans, immigrants from many countries, and converts. Mosques here are rarely alike; each reflects its own community’s languages and customs.',
            },
            {
              do: 'Learn about a new movement',
              ask: 'The Azusa Street Revival (Los Angeles, 1906), led by the Black preacher William Seymour, helped launch which movement?',
              replies: ['Pentecostalism', 'Quakerism', 'Reform Judaism'],
              right: 0,
              why: 'Azusa Street is a founding story of modern Pentecostalism, which stresses the Holy Spirit, healing and speaking in tongues. It began interracially and has since spread across the world.',
            },
          ],
          record: 'In your own words: what do these communities share in how they came to the U.S.?',
          after: 'Each group built churches, temples and mosques of its own and then argued with its neighbors. That is the American pattern.',
        },
      },
      {
        say: 'The Nation of Islam began in Detroit in 1930. In 1975 Warith Deen Mohammed led most followers toward mainstream Sunni Islam.',
      },
      {
        explain: {
          ask: 'In your own words: why did the church become so central in Black American life?',
          look: ['free', 'control', 'school', 'civil rights'],
          model: 'After slavery, the church was one of the few institutions Black Americans fully controlled. It was a place for worship, schooling, mutual aid, leadership and political organizing, and it supplied the leaders and the meeting places for the civil rights movement.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Enslaved people built a secret faith, the invisible institution, reading the Exodus story as a promise of freedom.',
      'Free Black churches, such as the AME church of Richard Allen, grew into the center of Black education, mutual aid, politics and civil rights.',
      'Legends such as the spirituals-as-maps story need period evidence; the documented story is strong enough.',
      'New communities, like Latter-day Saints, Pentecostals, Sikhs and Muslims, built institutions of their own and changed the religious map.',
    ],
    words: [
      { term: 'invisible institution', means: 'the secret religious life of enslaved people, out of sight of owners' },
      { term: 'spiritual', means: 'a religious folk song of Black American worship, born in slavery' },
      { term: 'AME Church', means: 'African Methodist Episcopal Church, founded by Richard Allen' },
      { term: 'Pentecostalism', means: 'a Christian movement stressing the Holy Spirit; began at Azusa Street in 1906' },
      { term: 'Latter-day Saints', means: 'members of the church founded by Joseph Smith in 1830' },
      { term: 'gurdwara', means: 'a Sikh house of worship' },
    ],
    homework: {
      deed: 'Learn the history of one congregation near you',
      how: 'Pick one house of worship near you founded by an immigrant or Black community, such as a church, mosque, temple or synagogue. Read its history page or ask someone there. Write five sentences: who founded it, when, and why. About twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel301-4',
    title: 'Religion, politics and the nonreligious today',
    minutes: 14,
    goals: [
      'Describe how religion and politics intersect in the U.S. today',
      'Explain what the “nones” are and are not',
      'Read a religion survey correctly: percentage points, wording and margin of error',
    ],
    steps: [
      {
        say: 'Today we come to the present. How does religion show up in politics, courts and workplaces? Who counts as religious? And how do we read the numbers?',
        board: {
          title: 'REL 301 · Lesson 4: Today',
          lines: [
            'Civil religion and the religious right and left',
            'Courts, schools and workplaces',
            'The “nones”: who they are',
            'Reading survey data: points, wording, margin of error',
          ],
        },
      },
      { say: 'Start with symbols. “Under God” joined the Pledge in 1954; “In God We Trust” became the national motto in 1956.' },
      { say: 'The sociologist Robert Bellah called this “civil religion” in 1967: shared public talk of God and nation, not any one church’s faith.' },
      {
        check: {
          ask: 'Which is the best example of civil religion?',
          replies: ['A weekly Catholic Mass', 'A president ending a speech with “God bless America”', 'A Friday prayer at a mosque', 'A Sikh service in a gurdwara'],
          right: 1,
          why: 'Civil religion is shared public language about God and the nation, spoken to everyone. The others are services of particular faiths.',
        },
      },
      { say: 'Religion has fueled politics on every side: abolitionists, civil rights leaders, and the religious right, organized from the late 1970s.' },
      {
        say: 'Religion and party are linked, as tendencies. Large majorities of white evangelicals vote Republican; Black Protestants, Democratic.',
        board: {
          title: 'Religion and politics: tendencies',
          lines: [
            'White evangelical Protestants: lean Republican',
            'Black Protestants: lean strongly Democratic',
            'Catholics: split; the unaffiliated: lean Democratic',
            'Averages describe groups, never single people',
          ],
        },
      },
      {
        say: 'In schools, Engel v. Vitale (1962) ended state-written prayer and Abington v. Schempp (1963) school-led Bible reading. Private prayer stays free.',
        board: {
          title: 'Law today: schools and work',
          lines: [
            'Engel v. Vitale, 1962: no state-written prayer',
            'Schempp, 1963: no school-led Bible reading',
            'Kennedy v. Bremerton, 2022: a coach’s prayer on the field',
            'Title VII, 1964: no job bias; religion accommodated',
            'Groff v. DeJoy, 2023: hardship must be substantial',
          ],
        },
      },
      { say: 'In 2022 the Court sided with a public school coach who prayed on the field (Kennedy v. Bremerton). The line is still argued.' },
      { say: 'At work, Title VII of the 1964 Civil Rights Act bars religious bias and requires reasonable accommodation unless it is an undue hardship.' },
      { say: 'In Groff v. DeJoy (2023) the Court held that undue hardship means substantial costs, not minor inconvenience.' },
      {
        check: {
          ask: 'A Jewish employee asks for a day off for a holy day. Under Title VII, what must the employer do?',
          replies: ['Always grant it', 'Never grant it', 'Reasonably accommodate unless it causes substantial hardship', 'Ask the employee to change religions'],
          right: 2,
          why: 'Employers must try to accommodate religious practice unless doing so would impose substantial costs. Since Groff v. DeJoy (2023), minor inconvenience is not enough to refuse.',
        },
      },
      {
        say: 'Now the data. Pew’s Religious Landscape Study counts Americans every several years. Check Pew for the latest figures.',
        board: {
          title: 'Religious Landscape Study (Pew, about)',
          lines: [
            '2007: about 78% Christian · about 16% unaffiliated',
            '2023–24: about 62% Christian · about 29% unaffiliated',
            'Other religions: about 7% in 2023–24',
            'Christians down about 16 points; unaffiliated up about 13',
          ],
        },
      },
      { say: 'A percentage point is the gap between two percentages: 16% to 29% is 13 points. Relative growth differs: 29 ÷ 16 is about 1.8 times.' },
      {
        solve: {
          title: 'Change in points',
          prompt: 'Christians were about 78% of U.S. adults in 2007 and about 62% in 2023–24. By how many percentage points did the share fall?',
          answer: 16,
          unit: 'points',
          hints: ['Subtract the new percentage from the old one.', '78 − 62 = 16 percentage points.'],
          solution: '78 − 62 = 16 percentage points. Do not call this a 16% drop: a drop of 16 points on a base of 78 is about 21% relative.',
          after: 'Points for gaps between percentages, percent for relative change. Mixing them up is the commonest error.',
        },
      },
      { say: 'Next, the “nones,” people who answer “none” when asked their religion. They are not one group.' },
      { say: 'Roughly 5% of adults are atheists, 6% agnostics, and about 19% say “nothing in particular.” Many believe in some higher power.' },
      {
        lab: {
          title: 'Read the chart',
          at: 0,
          intro: 'Come to the demonstration table. Imani pinned up a chart and three claims. Test each: 16% unaffiliated in 2007, 29% in 2023–24.',
          steps: [
            {
              do: 'Check claim one',
              ask: '“The unaffiliated grew by 13%.” What is the mistake?',
              replies: ['It should be 13 percentage points', 'It should be 29%', 'There is no mistake'],
              right: 0,
              why: 'The change from 16% to 29% is 13 percentage points. Saying 13% suggests a relative change, which would be about 81%.',
            },
            {
              do: 'Check claim two',
              ask: '“Every unaffiliated person is an atheist.” What does the data say?',
              replies: ['True: none means no God', 'False: most are neither atheist nor agnostic; many say nothing in particular', 'Impossible to tell'],
              right: 1,
              why: 'Atheists are about 5% of adults while the unaffiliated are about 29%. Most “nones” describe themselves another way, and many hold some belief.',
            },
            {
              do: 'Check claim three',
              ask: 'Two polls ask differently: “What is your religion?” and “How important is religion in your life?” Why can they differ?',
              replies: ['They measure different things: affiliation versus importance', 'One poll must be lying', 'Religion cannot be measured'],
              right: 0,
              why: 'Affiliation, belief, practice and importance are different measures. Someone can be unaffiliated and still pray, or affiliated and seldom attend.',
            },
            {
              do: 'Read the margin of error',
              see: 'Every poll has a margin of error because it samples people. A result of 29% with plus or minus 3 points means the true figure is probably between 26% and 32%.',
            },
          ],
          record: 'In your own words: which of the three mistakes would you be most likely to make, and how would you avoid it?',
          after: 'Good readers of data ask: what was asked, of whom, and how big is the gap?',
        },
      },
      {
        solve: {
          title: 'The margin of error',
          prompt: 'A poll finds 29% of adults unaffiliated, with a margin of error of plus or minus 3 points. What is the lowest figure the true share probably reaches?',
          answer: 26,
          unit: 'percent',
          hints: ['The true figure is probably within 3 points of 29.', '29 − 3 = 26.'],
          solution: '29 − 3 = 26. The range is 26% to 32%. A shift smaller than the margin may be noise, not change.',
          after: 'That is why a one-point change between polls often means nothing.',
        },
      },
      {
        code: {
          title: 'Report a statistic fairly',
          kind: 'write',
          prompt: 'In two to four sentences, report how the unaffiliated share changed between 2007 and 2023–24. Use the words “percentage points,” and give both years.',
          starter: 'Religion is dying in America.',
          tests: [
            { name: 'Says percentage points', uses: 'percentage points?|points', flags: 'i' },
            { name: 'Gives 2007', uses: '2007' },
            { name: 'Gives 2023 or 2024', uses: '2023|2024' },
            { name: 'Gives the numbers 16 and 29', uses: '16.*29|29.*16', flags: 's' },
            { name: 'Avoids loaded words', lacks: 'dying|collapse|crash|crisis|death', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '20 to 80 words', words: [20, 80] },
          ],
          hints: [
            'Start with the figure: about 16% of U.S. adults were unaffiliated in 2007.',
            'Then give the later figure, about 29% in 2023–24, and say it rose by about 13 percentage points.',
          ],
          solution: 'According to Pew’s Religious Landscape Study, about 16% of U.S. adults were religiously unaffiliated in 2007 and about 29% in 2023–24. That is a rise of about 13 percentage points. Most unaffiliated adults do not call themselves atheists.',
          review: 'A good answer states both years and figures, uses points for the gap, names the source and avoids loaded words like “dying.” It stays with what the data say.',
          after: 'Plain and exact. That is what a careful reader of religion data sounds like.',
        },
      },
      { say: 'Next time, REL 302 takes up the tools themselves: classic theories, ritual, interviews and fair writing.' },
      { note: { prompt: 'Write the three data mistakes from the lab and how to avoid each one.', example: 'Points versus percent: say “13 percentage points” for the gap between two percentages.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Civil religion is shared public language about God and country; religion has driven movements on the left and the right.',
      'Courts keep drawing the line: no school-led prayer, but private prayer is protected; employers must reasonably accommodate religious practice.',
      'The “nones” are about three in ten adults, and mostly neither atheist nor agnostic; many hold some belief.',
      'Read a survey by asking what was asked, of whom, and how large the gap is: percentage points, wording and margin of error.',
    ],
    words: [
      { term: 'civil religion', means: 'shared public language and ritual about God and the nation' },
      { term: 'religious right', means: 'a conservative political movement of religious voters, organized from the late 1970s' },
      { term: 'the nones', means: 'people who say they have no religious affiliation' },
      { term: 'percentage point', means: 'the gap between two percentages (29% − 16% = 13 points)' },
      { term: 'margin of error', means: 'the range within which a poll’s true figure probably lies' },
      { term: 'undue hardship', means: 'the limit on an employer’s duty to accommodate religion: substantial cost' },
    ],
    homework: {
      deed: 'Read your state’s religion profile in the Pew study and write five sentences',
      how: 'Open Pew’s Religious Landscape Study and choose your state. Find the shares of Christians, unaffiliated and other religions. Write five sentences, using “percentage points” and noting the margin of error. About twenty minutes.',
      link: 'https://www.pewresearch.org/religious-landscape-study/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A scholar says “Native American religion was all the same.” What is the best correction?',
    replies: ['Native nations numbered in the hundreds, each with its own traditions', 'Native peoples had no religion', 'All had the same single creator story', 'Native religions were copied from Europe'],
    right: 0,
    why: 'Hundreds of nations meant hundreds of traditions. Themes such as sacred places recur, but they are patterns, not one religion.',
  },
  {
    ask: 'Which colony was founded on freedom of conscience by a minister Massachusetts had banished?',
    replies: ['Virginia', 'Maryland', 'Pennsylvania', 'Rhode Island'],
    right: 3,
    why: 'Roger Williams, banished from Massachusetts in 1635, founded Providence in 1636. Maryland and Pennsylvania were also more open, but they were not his.',
  },
  {
    ask: 'What is an established church?',
    replies: ['Any church older than 100 years', 'A church that has a building', 'A church officially backed by the government, often with taxes', 'A church with a bishop'],
    right: 2,
    why: 'An established church is state-supported. The Church of England was established in Virginia, and Congregational churches in Massachusetts and Connecticut.',
  },
  {
    ask: 'A town council opens each meeting with a prayer written by city officials. Which First Amendment clause is the strongest basis for a challenge?',
    replies: ['The Establishment Clause', 'The Free Exercise Clause', 'The Fourteenth Amendment’s rule on voting', 'The Third Amendment'],
    right: 0,
    why: 'Courts allow some legislative prayer, but officials composing the words is a classic Establishment concern. Free Exercise protects a person’s own practice.',
  },
  {
    ask: 'Which was a main effect of the Second Great Awakening?',
    replies: ['Catholic churches became the majority', 'Methodists and Baptists grew into the largest Protestant groups', 'Churches lost all members', 'Official churches were created in every state'],
    right: 1,
    why: 'With no official church, revival preachers and camp meetings reached ordinary families, and Methodists and Baptists grew fastest.',
  },
  {
    ask: 'In 1844 Philadelphia saw riots partly about the Bible in public schools. Which description is accurate?',
    replies: ['Catholics demanded that public schools teach Catholic doctrine', 'Catholics objected to the King James Bible being read in public school', 'Jews objected to Hebrew study', 'The riots were about taxes only'],
    right: 1,
    why: 'Public schools read from the Protestant King James Bible. Catholics objected, and many built their own parochial schools.',
  },
  {
    ask: 'What did historians find when they looked for evidence that spirituals contained escape maps?',
    replies: ['Many period records proved it', 'A single lost map', 'Little or no period evidence; the story comes mostly from later retellings', 'Proof it was done in every state'],
    right: 2,
    why: 'Historians trust sources from the time. The code claim rests mainly on later retelling, so they treat it skeptically, while the songs’ worship and meaning are well documented.',
  },
  {
    ask: 'After the Civil War, why did Black churches become central to community life?',
    replies: ['They were the only buildings allowed', 'They replaced all other schools', 'The government ran them', 'They were among the few institutions Black Americans controlled: school, aid society, meeting hall'],
    right: 3,
    why: 'Free to organize, Black Christians built churches that also housed schools, mutual aid and political life. That is why civil rights leaders so often came from them.',
  },
  {
    ask: 'A poll says unaffiliated adults went from 16% to 29%. Which statement is correct?',
    replies: ['It rose by 13%', 'It rose by 29%', 'It rose by 16 points', 'It rose by 13 percentage points'],
    right: 3,
    why: 'The gap between 16% and 29% is 13 percentage points. “13%” suggests a relative change, which here would be about 81%.',
  },
  {
    ask: 'A poll reports 40% with a margin of error of ±3 points. What range is the true figure probably in?',
    replies: ['37% to 43%', '40% to 43%', '30% to 50%', '39% to 41%'],
    right: 0,
    why: 'Subtract and add the margin: 40 − 3 = 37 and 40 + 3 = 43. Differences smaller than the margin may be noise.',
  },
];
