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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rel301-5',
    title: 'Reading a primary source closely',
    minutes: 13,
    goals: [
      'Ask who, when, to whom and why of any historical document',
      'Tell a primary source from a secondary source',
      'Write a short source note a reader can trust',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned the story. Now you practice what historians do with it: read the documents themselves. Slowly, and with questions.',
        board: {
          title: 'REL 301 · Lesson 5: Reading sources',
          lines: [
            'A primary source comes from the time and place studied',
            'A secondary source is written later, about the past',
            'Four questions for any document',
            'One worked case: a letter from 1790',
          ],
        },
      },
      { say: 'A primary source is a letter, law, sermon, diary or photograph made at the time. A secondary source is a later account, like a textbook.' },
      {
        say: 'Four questions open almost any document. I call them SOAP: speaker, occasion, audience, purpose.',
        board: {
          title: 'SOAP: four questions',
          lines: [
            'Speaker: who wrote it, and from what position?',
            'Occasion: what was happening, and when?',
            'Audience: who was it meant for?',
            'Purpose: what did the writer want to happen?',
          ],
        },
      },
      { say: 'Now the worked case. In August 1790 President Washington visited Newport, Rhode Island. The Hebrew Congregation there wrote to welcome him.' },
      { say: 'Washington wrote back. He thanked them and, echoing their own phrasing, said the government of the United States gives bigotry no sanction.' },
      {
        say: 'Here is the phrase from his reply. Notice it says rights are not a favor. They belong to citizens.',
        board: {
          title: 'Washington to Newport, 1790 (excerpt)',
          lines: [
            'The government “gives to bigotry no sanction,',
            'to persecution no assistance.”',
            'Speaker: the new President',
            'Audience: a small Jewish congregation, and the public',
          ],
        },
      },
      { say: 'Work through SOAP. Speaker: the President. Occasion: a visit in 1790, before the First Amendment was ratified. Audience: Newport’s Jews.' },
      { say: 'Purpose: to answer a welcome, and to say publicly that minorities were full citizens. Letters like this were often printed in newspapers.' },
      {
        check: {
          ask: 'A 2015 textbook chapter describes Washington’s 1790 letter. What kind of source is the textbook?',
          replies: ['A primary source, because it quotes Washington', 'A secondary source, because it was written long after', 'Neither; textbooks are not sources', 'A primary source, because it is about 1790'],
          right: 1,
          why: 'A primary source comes from the time studied. A later account that describes the letter is secondary, even when it quotes it.',
        },
      },
      { say: 'Primary does not mean true. A source shows what one person said, for one reason. You check it against others before you trust it.' },
      {
        say: 'Before you write about a source, record where you found it and the date you read it. A claim with no trail cannot be checked later.',
        board: {
          title: 'A source note has four parts',
          lines: [
            'What it is: a letter, a law, a sermon',
            'Who wrote it, to whom, and when',
            'Why it was written',
            'What it can and cannot show',
          ],
        },
      },
      { say: 'Keep your own opinion out of the note. A source note describes the document; the argument comes later, in your essay.' },
      {
        check: {
          ask: 'A diary entry from 1850 says a new church is “the best in the county.” What does a careful note say it shows?',
          replies: ['That it was the best church', 'What the diarist thought, and that a church was new', 'Nothing at all', 'That the diarist was a minister'],
          right: 1,
          why: 'A diary shows one person’s view at one moment. The note says what the writer thought and what plain facts she mentions, not that the opinion is true.',
        },
      },
      {
        lab: {
          title: 'Three documents, four questions',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out three document cards from the founding era. Read each and answer the question under it.',
          steps: [
            {
              do: 'Read the Remonstrance card',
              ask: 'James Madison, 1785, argued against a Virginia tax to support Christian teachers. What was the occasion?',
              replies: ['A proposal for a tax to support teachers of Christianity', 'The ratification of the First Amendment', 'A war with Spain'],
              right: 0,
              why: 'Madison wrote his Memorial and Remonstrance to oppose a bill to tax Virginians for Christian teachers. It helped defeat the bill.',
            },
            {
              do: 'Read the Statute card',
              see: 'Virginia’s Statute for Religious Freedom, passed in 1786, said no one could be forced to support any worship, and none should suffer for religious opinions.',
            },
            {
              do: 'Compare the audiences',
              ask: 'The Statute is a law; the Newport letter is a reply. Which one was written to bind everyone in a state?',
              replies: ['The Newport letter', 'The Statute', 'Both equally'],
              right: 1,
              why: 'A law binds the people under it. A letter states a view. Both are primary sources, but they do different jobs.',
            },
            {
              do: 'Check a claim',
              ask: 'A blog says “Madison wrote the Statute.” You know Jefferson drafted it. What do you do?',
              replies: ['Trust the blog because it is recent', 'Check a second source before repeating it', 'Delete the question'],
              right: 1,
              why: 'Jefferson drafted the Statute, and Madison led the fight to pass it. Checking a claim against a second source is the habit.',
            },
          ],
          record: 'In your own words: why is “primary” not the same as “true”?',
          after: 'Good. You read a document with questions, and you checked a claim. That is the whole craft.',
        },
      },
      { say: 'Your turn to write. A source note is a short paragraph that tells a reader what a document is and why it can be used.' },
      {
        code: {
          title: 'A source note on the Newport letter',
          kind: 'write',
          prompt: 'In three to five sentences, write a source note on Washington’s 1790 letter. Name the speaker, the audience, the year and its purpose.',
          starter: 'This is a letter about religion.',
          tests: [
            { name: 'Names Washington', uses: 'washington', flags: 'i' },
            { name: 'Names Newport or the Hebrew Congregation', uses: 'newport|hebrew|jewish', flags: 'i' },
            { name: 'Gives the year 1790', uses: '1790' },
            { name: 'Says what he wanted: reply, assure, welcome or rights', uses: 'repl|assur|welcome|rights|citizen|answer', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Begin with who wrote it and when: President Washington, in 1790.',
            'Then say to whom, the Hebrew Congregation of Newport, and why he wrote: to reply to their welcome and say they were full citizens.',
          ],
          solution: 'This is a letter written in 1790 by President George Washington to the Hebrew Congregation of Newport, Rhode Island. They had welcomed him on his visit. He replied that the government gives bigotry no sanction and treats Jewish citizens as citizens. It is a primary source for what a leader publicly said about religious freedom in that year.',
          review: 'A good source note names speaker, audience, year and purpose, and says what the source can show without claiming it proves everything.',
          after: 'A reader could trust that note. That is the standard.',
        },
      },
      { note: { prompt: 'Write the four SOAP questions from memory, then one document you could try them on this week.', example: 'Speaker, Occasion, Audience, Purpose. Try them on my town’s founding document.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A primary source comes from the time studied; a secondary source describes it later. Both are useful, in different ways.',
      'SOAP asks four questions of any document: speaker, occasion, audience, purpose.',
      'Primary is not the same as true: a source shows one person’s view, so check a claim against a second source.',
      'A source note tells a reader what a document is and what it can honestly show.',
    ],
    words: [
      { term: 'primary source', means: 'a document or object made at the time and place being studied' },
      { term: 'secondary source', means: 'a later account written about the past' },
      { term: 'SOAP', means: 'speaker, occasion, audience, purpose: four questions for any source' },
      { term: 'source note', means: 'a short paragraph saying what a document is and why it can be used' },
      { term: 'provenance', means: 'where a document came from and who has held it' },
    ],
    homework: {
      deed: 'Read one founding-era letter and write a five-sentence source note',
      how: '1) Open Founders Online and search “Hebrew Congregation Newport” to find Washington’s letter, or choose another letter on religion. 2) Read it twice. 3) Answer SOAP in a list. 4) Write a five-sentence source note. 5) Save it to show. About thirty minutes.',
      link: 'https://founders.archives.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rel301-6',
    title: 'Applying the two clauses to new cases',
    minutes: 14,
    goals: [
      'Decide which clause a fresh case mainly raises',
      'Recall four landmark cases and what each decided',
      'Write a careful, neutral case analysis',
    ],
    steps: [
      {
        say: 'You know the two clauses. Real skill is applying them to a case you have never seen. Today, cases, then a case of your own.',
        board: {
          title: 'REL 301 · Lesson 6: Clauses at work',
          lines: [
            'Establishment: is government backing religion?',
            'Free Exercise: is government burdening a believer?',
            'Four cases to anchor the habit',
            'Then a fresh case, on your own',
          ],
        },
      },
      { say: 'A first test. Ask two questions. Who is acting: the government, or a private person? And is it backing a religion, or burdening one?' },
      {
        say: 'Engel v. Vitale, 1962. New York wrote a short prayer for public schools to say each morning. Students could stay silent. The Court still said no.',
        board: {
          title: 'Engel v. Vitale (1962)',
          lines: [
            'Facts: officials wrote a school prayer',
            'Clause: Establishment',
            'Result: unconstitutional, even if voluntary',
            'Next year: Schempp ended school-led Bible reading',
          ],
        },
      },
      { say: 'The reasoning was that government officials should not write prayers for anyone. Notice what stayed legal: students may still pray on their own.' },
      {
        say: 'Now a Free Exercise case. In Wisconsin v. Yoder, 1972, Amish parents refused to send their children to school past eighth grade.',
        board: {
          title: 'Wisconsin v. Yoder (1972)',
          lines: [
            'Facts: Amish families and a state attendance law',
            'Clause: Free Exercise',
            'Result: the Amish won an exemption',
            'Reason: a long, genuine way of life was burdened',
          ],
        },
      },
      { say: 'Then the Court pulled back. In Employment Division v. Smith, 1990, two men fired for using peyote in a religious rite were denied unemployment pay.' },
      { say: 'The Court held that a neutral law that applies to everyone does not need a religious exemption. Congress answered with a law in 1993, RFRA.' },
      {
        board: {
          title: 'Smith (1990) and RFRA (1993)',
          lines: [
            'Smith: neutral laws need no religious exemption',
            'Congress passed RFRA in response',
            'RFRA: federal law may not substantially burden religion',
            'unless it serves a compelling interest, narrowly',
          ],
        },
        say: 'The two rules differ. Smith asks only whether the law is neutral. The 1993 statute asks the government to justify a burden on a believer.',
      },
      {
        check: {
          ask: 'A public school principal reads a Bible verse over the loudspeaker each morning. Which clause is mainly raised?',
          replies: ['Free Exercise, because the principal is religious', 'Establishment, because a government official is leading a religious act', 'Neither; it is only a verse', 'The Third Amendment'],
          right: 1,
          why: 'A government official leading a religious act in a public school raises an Establishment problem. The Court barred school-led Bible reading in 1963.',
        },
      },
      { say: 'Whichever clause you pick, state the facts first, in plain words. A reader should be able to decide for herself before you tell her what a court held.' },
      { say: 'Also keep the cases in order. Engel is 1962, Yoder 1972, Smith 1990, RFRA 1993, Kennedy 2022. A timeline stops you mixing up what came first.' },
      {
        check: {
          ask: 'Which event was Congress’s answer to the Smith decision?',
          replies: ['The Equal Access Act in 1984', 'The Religious Freedom Restoration Act in 1993', 'The First Amendment itself', 'A ruling in Engel v. Vitale'],
          right: 1,
          why: 'Smith (1990) required no exemption from neutral laws. Congress passed RFRA in 1993 to make the government justify serious burdens on religion.',
        },
      },
      {
        lab: {
          title: 'Sort the cases',
          at: 0,
          intro: 'Come to the table. Imani has set out four fresh case cards. For each, decide which clause is mainly raised, and what turns on the facts.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A public high school lets a student Muslim association meet at lunch, like its chess and art clubs. Is that allowed?',
              replies: ['No, any religious club breaks the Establishment Clause', 'Yes, equal access for student-led clubs is allowed', 'Only if the principal joins'],
              right: 1,
              why: 'A 1984 federal law, the Equal Access Act, lets student-led religious clubs meet on the same terms as other clubs.',
            },
            {
              do: 'Read card two',
              ask: 'A coach kneels in quiet prayer at midfield after a game, on his own. Which side does Kennedy v. Bremerton (2022) favor?',
              replies: ['The coach: private prayer was protected', 'The school: all prayer by staff is banned', 'Neither; the Court refused the case'],
              right: 0,
              why: 'In 2022 the Court protected a coach’s personal, quiet prayer. A coach pressuring students to pray would be a different case.',
            },
            {
              do: 'Read card three',
              ask: 'A state gives grants for playground resurfacing, but bars a church-run preschool for being a church. Which clause is raised?',
              replies: ['Free Exercise: excluded for religious status', 'Establishment only', 'Neither'],
              right: 0,
              why: 'In Trinity Lutheran v. Comer (2017) the Court held that excluding a church from a general program just for being a church burdens its free exercise.',
            },
            {
              do: 'Read card four',
              see: 'Cases rarely fit one clause. The two clauses can pull in opposite directions, and courts weigh them on the facts, which keep changing.',
            },
          ],
          record: 'In your own words: which question tells you whether to start with Establishment or Free Exercise?',
          after: 'Good sorting. The facts decide, and the facts are what you must always state first.',
        },
      },
      { say: 'Courts also ask how a rule is applied, not only what it says. The same policy can be fair in one school and a problem in another.' },
      { say: 'Now write one. Describe the facts neutrally, name the clause, and say why. Do not say who should win, only what the law has looked at.' },
      {
        code: {
          title: 'A short case analysis',
          kind: 'write',
          prompt: 'A public school principal reads a Bible verse over the loudspeaker each morning. In three to four sentences, name the clause raised and why, and mention one case.',
          starter: 'The principal should be allowed to do whatever he wants.',
          tests: [
            { name: 'Names the Establishment Clause', uses: 'establishment', flags: 'i' },
            { name: 'Says the principal is a government official or the school is public', uses: 'government|public school|official|state', flags: 'i' },
            { name: 'Names Engel or Schempp', uses: 'engel|schempp', flags: 'i' },
            { name: 'Three to four sentences', sentences: [3, 4] },
            { name: '35 to 95 words', words: [35, 95] },
          ],
          hints: [
            'Start by naming the clause: the Establishment Clause, because a government official is leading a religious act.',
            'Then mention one case, Engel v. Vitale or Abington v. Schempp, and note that students may still pray on their own.',
          ],
          solution: 'This case mainly raises the Establishment Clause, because a government official in a public school is leading a religious act. In Engel in 1962, the Court barred school-led prayer, and Schempp in 1963 barred school-led Bible reading. Students remain free to pray privately.',
          review: 'A good answer states the facts neutrally, names the Establishment Clause, cites one case accurately and notes what stays legal: students’ private prayer.',
          after: 'Neutral, exact and complete. A judge’s clerk would recognize that.',
        },
      },
      { explain: { ask: 'In your own words, why did the Court allow the Amish exemption in Yoder but not a drug exemption in Smith?', look: ['neutral', 'burden', 'way of life', 'exemption'], model: 'Yoder protected a long-established way of life from a law that burdened it, with a narrow exemption. Smith held that a neutral law applying to everyone needs no exemption; Congress later passed RFRA to require more from the government.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Ask who is acting and whether the government is backing religion (Establishment) or burdening a believer (Free Exercise).',
      'Engel (1962) barred school-written prayer; Yoder (1972) exempted the Amish; Smith (1990) required no exemption from neutral laws.',
      'Congress passed RFRA in 1993 to answer Smith; Kennedy (2022) protected a coach’s private prayer.',
      'A case analysis states the facts neutrally, names the clause and cites a case; it does not pick a winner.',
    ],
    words: [
      { term: 'Establishment Clause', means: 'the First Amendment ban on government backing a religion' },
      { term: 'Free Exercise Clause', means: 'the First Amendment protection of a person’s religious practice' },
      { term: 'exemption', means: 'permission to skip a rule that applies to others, for religious reasons' },
      { term: 'RFRA', means: 'the Religious Freedom Restoration Act (1993): burdens on religion must be justified' },
      { term: 'neutral law', means: 'a law that does not aim at religion but applies to everyone' },
    ],
    homework: {
      deed: 'Summarize one religion case from Oyez in six sentences',
      how: '1) Open Oyez and search a case from this lesson, or another religion case. 2) Read its summary. 3) Write six sentences: facts, question, decision, clause, one thing the decision left open, one real-life example. 4) Save it to show. About thirty minutes.',
      link: 'https://www.oyez.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rel301-7',
    title: 'Reading religion data without being fooled',
    minutes: 13,
    goals: [
      'Compute a gap in percentage points and a relative change',
      'Estimate a poll’s margin of error from its sample size',
      'Catch the common mistakes in a headline about numbers',
    ],
    steps: [
      {
        say: 'In Unit 1 you met percentage points and the margin of error. Now you put numbers through them, and catch a headline that gets them wrong.',
        board: {
          title: 'REL 301 · Lesson 7: Numbers, carefully',
          lines: [
            'Points: subtract the two percentages',
            'Relative change: gap divided by the old figure',
            'Margin of error: how much a poll can wobble',
            'Practice numbers below are invented for drill',
          ],
        },
      },
      { say: 'Let me be clear: the figures in today’s drills are invented practice numbers, not real survey results. The method is the real part.' },
      {
        say: 'Say a town survey finds 18% unaffiliated in 2010 and 27% in 2024. The gap in points is 27 minus 18, which is 9 points.',
        board: {
          title: 'Two ways to say a change',
          lines: [
            '18% → 27%',
            'Points: 27 − 18 = 9 percentage points',
            'Relative: 9 ÷ 18 = 0.50, so 50% more',
            'Both are true; they answer different questions',
          ],
        },
      },
      { say: 'Relative change compares the gap to where you started. Nine is half of eighteen, so the share grew by half. Both statements are true.' },
      { say: 'A headline can use the bigger-sounding one. “Nones up 50%!” is true here, but hides that it is 9 points. Always give both numbers.' },
      {
        check: {
          ask: 'A group’s share goes from 2% to 3%. Which headline is misleading?',
          replies: ['“Share up 1 percentage point”', '“Share up 50%” with no other numbers', '“Share rose from 2% to 3%”', '“Share still small, at 3%”'],
          right: 1,
          why: 'Relative change is 1 ÷ 2 = 50%, which is true, but alone it makes a tiny shift sound huge. Give the points and both figures too.',
        },
      },
      {
        solve: {
          title: 'Points and relative change',
          prompt: 'In a practice survey, 18% of adults were unaffiliated in 2010 and 27% in 2024. By how many percentage points did the share rise?',
          answer: 9,
          unit: 'points',
          hints: ['Subtract the older percentage from the newer one.', '27 − 18.'],
          solution: '27% − 18% = 9 percentage points.',
          after: 'Nine points. Now the relative change.',
        },
      },
      {
        solve: {
          title: 'Relative change',
          prompt: 'Same practice survey: 18% to 27%. By what percent did the share grow, relative to 2010? Use the gap divided by the starting figure.',
          answer: 50,
          unit: '%',
          hints: ['The gap is 9 points; the starting figure is 18.', '9 ÷ 18 = 0.5, which is 50%.'],
          solution: 'Gap = 9 points. Relative change = 9 ÷ 18 = 0.50, which is 50% growth.',
          after: 'A 50% rise, from a 9-point gap. Same facts, two honest ways to say them.',
        },
      },
      { say: 'A habit worth building: always write the older figure first and the newer second, so the direction of the change cannot be confused.' },
      {
        say: 'Check your arithmetic twice, once by hand. A relative change of 50% on 18 should give 27: 18 plus half of 18 is 27. It does.',
        board: {
          title: 'Check by working backward',
          lines: [
            'Start: 18%',
            'Half of 18 is 9',
            '18 + 9 = 27, matching the poll',
            'If it does not match, redo the sums',
          ],
        },
      },
      { say: 'Now the margin of error. For a simple random sample at the usual 95% confidence, a rough rule is 98 divided by the square root of the sample size.' },
      {
        say: 'So 1,000 people gives about 98 over 31.6, which is about 3 points. Four times the sample, 4,000 people, only halves it.',
        board: {
          title: 'Margin of error: a rough rule',
          lines: [
            'About 98 ÷ √n percentage points',
            'n = 1,000 → about ±3',
            'n = 400 → about ±5',
            'Four times the sample halves the margin',
          ],
        },
      },
      {
        solve: {
          title: 'Margin for a small poll',
          prompt: 'A congregation surveys 400 members by chance. Using about 98 ÷ √n, what is the margin of error, in percentage points?',
          answer: 4.9,
          tolerance: 0.3,
          unit: 'points',
          hints: ['The square root of 400 is 20.', '98 ÷ 20 = 4.9.'],
          solution: '√400 = 20. 98 ÷ 20 = 4.9, so about ±5 percentage points.',
          after: 'About five points: large for a small sample.',
        },
      },
      {
        check: {
          ask: 'A poll with a margin of ±4 finds Group A at 31% and Group B at 28%. What is the fair statement?',
          replies: ['A is clearly ahead of B', 'B is clearly ahead of A', 'The 3-point gap is within the margin, so no clear difference', 'The poll is useless'],
          right: 2,
          why: 'A gap smaller than the margin of error may be noise. The honest wording: “A and B are about even in this poll.”',
        },
      },
      { say: 'Margins of error are about the whole sample. For a small group inside it, say 40 of the 1,000, the margin is much wider.' },
      { say: 'So a headline about one small group in a national poll deserves a second look. Ask how many of that group were really asked.' },
      { say: 'One more trap: the denominator. “Forty of a hundred” and “forty of a thousand” are not the same. Always ask: percent of whom?' },
      {
        code: {
          title: 'Fix the headline',
          kind: 'write',
          prompt: 'A headline says “Atheists up 50%!” about a rise from 2% to 3% in a poll of 300 adults. In three to four sentences, restate it fairly.',
          starter: 'Atheists are soaring in numbers.',
          tests: [
            { name: 'Gives the points: 1 percentage point', uses: '1 (percentage )?point|one (percentage )?point', flags: 'i' },
            { name: 'Gives both figures, 2% and 3%', uses: '2%[\\s\\S]*3%|3%[\\s\\S]*2%' },
            { name: 'Mentions the margin of error or sample size', uses: 'margin|sample|300', flags: 'i' },
            { name: 'Three to four sentences', sentences: [3, 4] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Say the share went from 2% to 3%, a rise of 1 percentage point.',
            'Then note the poll had 300 adults, a margin near ±6 points, so the change may be noise.',
          ],
          solution: 'In this poll the share rose from 2% to 3%, a gain of 1 percentage point. “Up 50%” is true as a relative change but sounds far bigger than it is. With only 300 adults the margin of error is near six points, so the rise may be noise.',
          review: 'A good answer gives both figures, calls the gap one percentage point, explains why “50%” misleads and notes the sample size or margin.',
          after: 'That is a statement a reader can trust.',
        },
      },
      { note: { prompt: 'Write the four checks to run before repeating any number about religion.', example: 'Points or percent? Who was asked? How many? Is the gap bigger than the margin?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Give a change in percentage points, and its relative change too; one alone can mislead.',
      'A rough margin of error is 98 ÷ √n points, so a small sample wobbles a lot.',
      'A gap smaller than the margin may be noise: say “about even.”',
      'Always ask: percent of whom, and how many were asked?',
    ],
    words: [
      { term: 'relative change', means: 'the gap divided by the starting figure: how much it grew compared with where it began' },
      { term: 'sample size', means: 'how many people a survey actually asked' },
      { term: 'denominator', means: 'the total a percentage is taken of' },
      { term: 'confidence level', means: 'how sure a poll is that its range holds the truth, usually 95%' },
      { term: 'noise', means: 'a small difference that chance alone could explain' },
    ],
    homework: {
      deed: 'Pick two survey figures and write a fair, exact sentence about the change',
      how: '1) Open the Pew Religious Landscape Study and choose a topic with two years or two groups. 2) Write both figures. 3) Compute the gap in points and the relative change. 4) Find the margin of error. 5) Write two sentences a fair reporter could print. About twenty-five minutes.',
      link: 'https://www.pewresearch.org/religious-landscape-study/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rel301-8',
    title: 'Writing fairly about a faith',
    minutes: 13,
    goals: [
      'Describe a belief without endorsing or mocking it',
      'Use the names a community uses for itself',
      'Check your own draft with a short fairness list',
    ],
    steps: [
      {
        say: 'Everything in this class ends in words on a page. Today is the last of the practice lessons: how to write about a faith so its members could read it.',
        board: {
          title: 'REL 301 · Lesson 8: Fair description',
          lines: [
            'Describe; do not endorse or mock',
            'Use the names people use for themselves',
            'Attribute beliefs: “Catholics believe…”',
            'Check your draft with a short list',
          ],
        },
      },
      { say: 'The scholar’s rule is simple. You do not have to believe a claim to report it accurately, and you do not have to mock it to stay neutral.' },
      {
        say: 'First technique: attribute. Instead of “Jesus rose from the dead,” write “Christians believe Jesus rose from the dead.” Same facts, no endorsement.',
        board: {
          title: 'Attribute, do not assert',
          lines: [
            'Loaded: “Muslims worship a false god.”',
            'Loaded: “Christ really rose on Easter.”',
            'Fair: “Muslims worship the one God, Allah.”',
            'Fair: “Christians believe Christ rose on Easter.”',
          ],
        },
      },
      { say: 'Second: names. Use what a community calls itself: Muslims, not “Mohammedans.” Members prefer “Latter-day Saints” to a nickname.' },
      { say: 'For Native peoples, use the nation’s own name where you can: Diné, Lakota, Cherokee. Individuals differ on broader terms; follow the person.' },
      {
        say: 'Third: avoid loaded verbs. “Claims” and “admits” lean one way. “Says,” “states” and “teaches” stay level.',
        board: {
          title: 'Level words',
          lines: [
            'Lean: “claims,” “admits,” “so-called,” “cult”',
            'Level: “says,” “teaches,” “holds,” “calls itself”',
            'Say what happened; skip adjectives of judgment',
            'Cite the source of a harsh claim',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the fairest?',
          replies: ['“Hindus claim to worship millions of gods.”', '“Hindus worship many gods, and that is silly.”', '“Many Hindus worship one God in many forms; others honor several deities.”', '“Hindus are polytheists, so they are wrong.”'],
          right: 2,
          why: 'It describes a range of Hindu belief and judges none. “Claim to” leans skeptical, and the others mock or rank.',
        },
      },
      { say: 'Neutral does not mean empty. You can write that a practice is central to a community, and that critics object, and cite both.' },
      { say: 'Fourth: do not let one voice stand for a whole faith. Say “many,” “some” or “most,” and name who the evidence covers.' },
      {
        check: {
          ask: 'A reporter writes “Catholics all oppose this law.” What is the better wording?',
          replies: ['“Catholics hate this law.”', '“The bishops’ conference opposes this law, as do many Catholics; others disagree.”', '“Every Catholic agrees.”', '“Catholics, being old-fashioned, oppose it.”'],
          right: 1,
          why: 'It names who is speaking, says “many,” and leaves room for disagreement. No large faith holds one view on everything.',
        },
      },
      {
        lab: {
          title: 'Handling and describing respectfully',
          at: 2,
          intro: 'Come to the prayer case. These beads are used in several traditions. Read each label, and show how you would describe them in writing.',
          steps: [
            {
              do: 'Read the rosary label',
              ask: 'Which sentence about the rosary is fair?',
              replies: ['“Catholics mumble prayers on beads.”', '“Catholic practice includes praying on a rosary, a string of beads.”', '“Rosaries are a form of magic.”'],
              right: 1,
              why: 'It names the practice, uses the community’s word and passes no judgment. “Mumble” and “magic” both lean.',
            },
            {
              do: 'Read the mala label',
              ask: 'A mala is a bead string used in Hindu and Buddhist practice. How do you write that?',
              replies: ['“Some Hindus and Buddhists use a mala to count repetitions.”', '“Eastern people worship beads.”', '“Malas are Asian rosaries, only pagan.”'],
              right: 0,
              why: 'It says “some,” avoids a group label that lumps everyone and uses the practice’s own word.',
            },
            {
              do: 'Read the misbaha label',
              ask: 'Handling a prayer-bead exhibit, what is the first thing a curator asks?',
              replies: ['Whether it is worth money', 'Whether you may handle it, and how the tradition treats it', 'Whether it is old'],
              right: 1,
              why: 'Respect begins with how the community treats the object. Ask first, handle gently, never put a sacred text or beads on the floor.',
            },
            {
              do: 'Write it down',
              see: 'The curator’s card reads: “Counting repetitions lets the mind rest and the hands stay busy.” It says what the beads do, without ranking the practice.',
            },
          ],
          record: 'In your own words: what is one word you will no longer use when writing about a faith?',
          after: 'Good ear for tone. That is half the craft.',
        },
      },
      { say: 'Tone is also about order. Put the community’s own account first, and the critics’ account after, labeled as theirs.' },
      { say: 'And use plain words. If a sentence would embarrass you read aloud to a member of that faith, rewrite it before anyone else sees it.' },
      { say: 'Now check your own work. Here is a short list. Run it on every draft before you show it to anyone.' },
      {
        say: 'First: would a member of this faith recognize the description as theirs? Second: have I judged anything? Third: have I cited anything harsh?',
        board: {
          title: 'The fairness list',
          lines: [
            '1. Would a member recognize this description?',
            '2. Any loaded words? (claims, cult, so-called)',
            '3. Beliefs attributed, not asserted?',
            '4. Their names for themselves used?',
            '5. Every harsh claim cited?',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite the loaded passage',
          kind: 'write',
          prompt: 'Rewrite this fairly in two to four sentences: “Sikhs claim their turbans are holy, but they are just a strange custom from India.”',
          starter: 'Sikhs claim their turbans are holy, but they are just a strange custom from India.',
          tests: [
            { name: 'Names Sikhs or Sikhism', uses: 'sikh', flags: 'i' },
            { name: 'Mentions the turban', uses: 'turban', flags: 'i' },
            { name: 'Attributes belief: believe, practice, wear, or faith', uses: 'believe|practice|wear|faith|tradition|commitment', flags: 'i' },
            { name: 'Drops the loaded words', lacks: 'claim|strange|just a', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Say what Sikhs do: many Sikhs wear a turban as part of their faith and identity.',
            'Drop “claim,” “strange” and “just.” Describe, and do not rank.',
          ],
          solution: 'Many Sikhs wear a turban as an expression of their faith and identity. In Sikh teaching it is linked with commitments such as equality and service. Not every Sikh wears one, and practice varies by person and community.',
          review: 'A good rewrite drops the loaded words, names the practice in the community’s own terms and describes without ranking.',
          after: 'No mockery, no endorsement. Exactly the tone to aim for.',
        },
      },
      { note: { prompt: 'Write the fairness list in your own words and one habit you will use when writing about a faith.', example: 'Would a member recognize this? No loaded words. Attribute beliefs.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Attribute beliefs (“Christians believe…”) rather than asserting or mocking them.',
      'Use the names communities use for themselves, and a nation’s own name for Native peoples.',
      'Choose level verbs like “says” and “teaches”; avoid “claims,” “so-called” and “cult.”',
      'Run the fairness list on every draft before anyone else reads it.',
    ],
    words: [
      { term: 'attribute', means: 'to say whose belief or claim something is, instead of stating it as fact' },
      { term: 'loaded word', means: 'a word that carries a judgment along with its meaning' },
      { term: 'endonym', means: 'the name a group uses for itself' },
      { term: 'neutral description', means: 'an account that neither endorses nor mocks what it describes' },
    ],
    homework: {
      deed: 'Take one loaded paragraph about a faith and rewrite it fairly',
      how: '1) Find a short paragraph about a religion in a news story or comment section. 2) Mark loaded words and unattributed claims. 3) Rewrite it in plain, level words. 4) Run the five-point fairness list on your version. 5) Keep both versions to show. About twenty-five minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rel301-9',
    title: 'The newsroom: covering a house of worship story',
    minutes: 13,
    goals: [
      'Separate verified facts from claims in a local story',
      'Name the law that governs where a congregation may build',
      'Write a clear handoff note to an editor',
    ],
    steps: [
      {
        say: 'Unit 3 is about work. Today you are a reporter at a local paper, and the assignment desk hands you a story about a congregation and a zoning fight.',
        board: {
          title: 'REL 301 · Lesson 9: The newsroom',
          lines: [
            'The case: a congregation wants a bigger building',
            'Neighbors object to traffic and parking',
            'The law: RLUIPA (2000) and local zoning',
            'The deliverable: a note to your editor',
          ],
        },
      },
      { say: 'Here is the case. A congregation owns a small building on a quiet street. It applies to expand, with a second hall and more parking.' },
      { say: 'At a public hearing, neighbors say traffic will rise. Some members say they are being singled out. Your editor wants a fair story by five.' },
      {
        say: 'Start with the paper trail. Reporters work from public records first: the application, the hearing agenda and the meeting minutes.',
        board: {
          title: 'A reporter’s documents',
          lines: [
            'The application: what exactly was requested',
            'The agenda and minutes: what was decided and when',
            'The zoning code: the rule that applies',
            'Open-meetings rules vary: check your state',
          ],
        },
      },
      {
        say: 'Next, sort what you hear into facts and claims. A fact can be checked in a document. A claim is somebody’s statement of what it means.',
        board: {
          title: 'Fact or claim?',
          lines: [
            'Fact: checkable in a record or by a witness',
            'Claim: a view, a motive, a prediction',
            'Quote claims, and attribute them',
            'Verify facts against the document',
          ],
        },
      },
      { say: '“The expansion adds 40 parking spaces” is a fact in the application. “This will ruin the street” is a claim. You quote it, and attribute it.' },
      {
        say: 'Now the law. A federal statute, RLUIPA, passed in 2000, limits how local governments may apply land-use rules to houses of worship.',
        board: {
          title: 'RLUIPA (2000), in plain words',
          lines: [
            'Land-use rules may not impose a substantial burden',
            'on religious exercise without a compelling reason',
            'A town may not treat a church worse than a similar',
            'nonreligious gathering place, such as a banquet hall',
          ],
        },
      },
      { say: 'Notice what it does not say. It does not mean a congregation can build anything. Towns may still apply fair, neutral rules about traffic and safety.' },
      {
        check: {
          ask: 'A town lets a banquet hall open on a street but denies a congregation the same size on the same street. What does RLUIPA’s equal-terms rule ask?',
          replies: ['Whether the congregation was treated worse than a similar nonreligious gathering', 'Whether the congregation is large', 'Whether neighbors agree', 'Whether the building is old'],
          right: 0,
          why: 'The equal-terms rule compares how the town treated the congregation with how it treated a similar nonreligious assembly. Opinion polls of neighbors do not decide it.',
        },
      },
      { say: 'You are not a lawyer, and you do not decide whether the town broke the law. You report what each side says, and you name the law fairly.' },
      {
        lab: {
          title: 'Sort the facts from the claims',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out quotes from the hearing. Decide which are facts you can verify and which are claims.',
          steps: [
            {
              do: 'Read quote one',
              ask: '“The application asks for 40 new parking spaces.” Fact or claim?',
              replies: ['A fact, checkable in the application', 'A claim', 'A rumor'],
              right: 0,
              why: 'You can open the application and read the number. A checkable item in a public record is a fact; you still verify it against the document.',
            },
            {
              do: 'Read quote two',
              ask: '“The neighbors just do not like our faith.” Fact or claim?',
              replies: ['A fact', 'A claim about motive, to be attributed', 'A law'],
              right: 1,
              why: 'It states someone’s view of motive, which no document proves. Attribute it, “a member said,” and seek the neighbors’ side.',
            },
            {
              do: 'Read quote three',
              ask: 'A source tells you the vote was 4 to 3. What should you do before printing it?',
              replies: ['Print it, because the source is sure', 'Check it against the minutes or call the clerk', 'Round it to “close”'],
              right: 1,
              why: 'A reporter confirms a figure in a record or with the official. One source’s memory is not the minutes.',
            },
            {
              do: 'Read quote four',
              see: 'A neighbor says: “It will bring a thousand cars.” The application projects 60 extra cars on Sundays. The gap between the two is the story.',
            },
          ],
          record: 'In your own words: how will you write the neighbor’s claim and the application’s figure side by side?',
          after: 'Good. Put the document next to the claim and let the reader see the gap.',
        },
      },
      { say: 'Now language. Newsrooms keep a style guide, such as the AP Stylebook, with entries on how to write about religion and what to call things.' },
      { say: 'Label people by what they do, not what you guess. Say “a member of the congregation,” and name the person if she agrees to be quoted.' },
      {
        code: {
          title: 'The handoff note to your editor',
          kind: 'write',
          prompt: 'In four to six sentences, write a note to your editor on the zoning story: what the application asks, what each side says, the law, and what you still need.',
          starter: 'The neighbors are angry and the church wants a big building.',
          tests: [
            { name: 'Mentions the application or the request', uses: 'application|request|asks for|asked for', flags: 'i' },
            { name: 'Mentions neighbors and the congregation', uses: 'neighbor[\\s\\S]*(congregation|church|members)|(congregation|church|members)[\\s\\S]*neighbor', flags: 'i' },
            { name: 'Names RLUIPA or federal law', uses: 'rluipa|federal', flags: 'i' },
            { name: 'Says what is still needed', uses: 'still need|need to|waiting|confirm|check|verify|call', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Open with the facts from the application: the new hall and 40 parking spaces.',
            'Give both sides’ claims with attribution, name RLUIPA, then say what you still need to confirm, like the vote count.',
          ],
          solution: 'The application asks to add a second hall and 40 parking spaces. Neighbors told the hearing the expansion will bring heavy traffic, while members of the congregation say they are being singled out. A federal law, RLUIPA, bars towns from treating a house of worship worse than similar gathering places. I still need to confirm the vote count in the minutes and call the town planner. I can file a draft by five.',
          review: 'A good note leads with checkable facts, attributes each side’s claims, names the law correctly without deciding it and says what remains to verify.',
          after: 'An editor could use that note as it stands.',
        },
      },
      { say: 'One last professional habit: offer the congregation a chance to respond before you publish. Fairness is also a job requirement.' },
      {
        check: {
          ask: 'You have both sides but no comment from the town planner. What is the best step before you file?',
          replies: ['File anyway and say nothing', 'Call or email the planner, and note the attempt if she does not reply', 'Guess what she would say', 'Drop the planner from the story'],
          right: 1,
          why: 'A fair story gives every party a chance to respond. If she does not, you say that you tried to reach her.',
        },
      },
      { note: { prompt: 'List three documents you would collect first for a local religion story, and one question for each side.', example: 'The application, the minutes, the zoning code. To neighbors: what exactly worries you?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Start from public records, such as the application, agenda and minutes; then sort what you hear into verified facts and attributed claims.',
      'RLUIPA (2000) bars a substantial burden on worship and worse treatment than similar nonreligious gatherings; fair rules still apply.',
      'A reporter names the law and both sides’ claims, and does not decide the case.',
      'Always give every party a chance to respond, and tell your editor what is still unconfirmed.',
    ],
    words: [
      { term: 'RLUIPA', means: 'the Religious Land Use and Institutionalized Persons Act (2000)' },
      { term: 'zoning', means: 'local rules on what may be built where' },
      { term: 'public record', means: 'a document that a government must keep open to view' },
      { term: 'attribution', means: 'naming who said or claimed something' },
      { term: 'style guide', means: 'a newsroom’s rulebook for wording and names' },
    ],
    homework: {
      deed: 'Pick a local religion story and write a one-page handoff note',
      how: '1) Find a real local news story that involves a congregation or a religious event. 2) List every fact and every claim in it, in two columns. 3) Note which documents you would check. 4) Write a six-sentence note to an imaginary editor on what is verified and what is not. 5) Keep it to show. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rel301-10',
    title: 'The workplace: religious accommodation requests',
    minutes: 13,
    goals: [
      'Explain what an employer must do when a worker asks for an accommodation',
      'Apply the “undue hardship” limit to a fresh case',
      'Write a clear, respectful written reply',
    ],
    steps: [
      {
        say: 'Today you are a human resources specialist at a mid-size warehouse. Two requests land on your desk the same Monday. Both are about religion and work.',
        board: {
          title: 'REL 301 · Lesson 10: The workplace',
          lines: [
            'Request one: time to pray on a Friday afternoon',
            'Request two: a day off for a holy day',
            'The law: Title VII of the Civil Rights Act (1964)',
            'The deliverable: a written reply',
          ],
        },
      },
      { say: 'A reminder from Unit 1: an employer must reasonably accommodate a worker’s religious practice, unless that would cause an undue hardship.' },
      {
        say: 'Title VII, passed in 1964, covers employers with fifteen or more workers. The federal agency that enforces it is the EEOC.',
        board: {
          title: 'The basics of Title VII and religion',
          lines: [
            'Employers may not discriminate for religion',
            'They must reasonably accommodate sincere practice',
            'Unless it causes an undue hardship',
            'The EEOC enforces; state laws may add more',
          ],
        },
      },
      {
        say: 'What is an accommodation? A shift swap, a changed schedule, a place for a short prayer, or a dress or grooming exception.',
        board: {
          title: 'Common accommodations',
          lines: [
            'A voluntary shift swap',
            'A changed schedule or earlier start',
            'A quiet place and time for prayer',
            'A dress or grooming exception',
          ],
        },
      },
      { say: 'In 2023, in Groff v. DeJoy, the Supreme Court tightened the limit. An employer must show substantial increased costs, not merely a small burden.' },
      {
        say: 'Think of it as a short process, not a yes-or-no on first sight. You talk, you consider options, and you record what you decided and why.',
        board: {
          title: 'A fair process',
          lines: [
            '1. Hear the request; ask only what you need to know',
            '2. List possible accommodations',
            '3. Weigh real costs, with figures',
            '4. Answer in writing, within days',
          ],
        },
      },
      { say: 'Ask for facts about the practice and the schedule. You usually do not need to question whether the belief is correct. Sincerity is the test.' },
      { say: 'Neither request is a clear no. A good HR person looks for a way to say yes first, and says no only with reasons she can explain.' },
      {
        check: {
          ask: 'A worker swaps shifts with a willing coworker to attend Saturday worship, at almost no cost. What does the law lean toward?',
          replies: ['Denying it, to keep the schedule', 'Granting it, since there is no real hardship', 'Asking her to quit', 'Requiring a doctor’s note'],
          right: 1,
          why: 'A voluntary shift swap with little cost is a standard accommodation. Undue hardship requires substantial costs, which are absent here.',
        },
      },
      { say: 'Here is a harder one. A worker asks for every Friday afternoon off, on a team with two people in the building. Real cost, then.' },
      { say: 'You still look for options: trade time, work earlier on Fridays, or cross-train a coworker. The test is substantial cost, not inconvenience.' },
      {
        check: {
          ask: 'You must refuse an accommodation. What should the reply do?',
          replies: ['Say “no” in one line', 'Explain the specific cost or problem, and offer any alternative', 'Ignore it', 'Ask a coworker to deliver the news'],
          right: 1,
          why: 'A reasoned written reply records the real cost and any alternative you offered. That protects the worker’s dignity and the employer.',
        },
      },
      { say: 'A word about limits. You are not a judge and not a lawyer. For a hard case, you call the company’s employment lawyer before you decide.' },
      {
        code: {
          title: 'Reply to an accommodation request',
          kind: 'write',
          prompt: 'In four to six sentences, write a reply to a worker who asked to leave at 1 PM on Fridays for worship. Thank her, offer a plan and say what happens next.',
          starter: 'Request denied. We cannot make exceptions.',
          tests: [
            { name: 'Thanks her or acknowledges the request', uses: 'thank|appreciate|received your request', flags: 'i' },
            { name: 'Offers a concrete plan: schedule, swap or hours', uses: 'schedule|swap|hours|start earlier|shift|adjust', flags: 'i' },
            { name: 'Names a next step or a date', uses: 'meet|talk|by (monday|friday|tuesday|wednesday|thursday)|next week|follow up', flags: 'i' },
            { name: 'Does not demand proof of belief', lacks: 'prove your|proof of your faith', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Begin by thanking her for telling you, and say you want to find a way to make it work.',
            'Offer a plan, such as starting earlier on Fridays, and set a time to meet by Wednesday.',
          ],
          solution: 'Thank you for telling me about your Friday worship. I want to find a schedule that works for you and for the team. One option is to start your Friday shift two hours earlier so you can leave at 1 PM. Another is to swap shifts with a coworker. Let’s meet by Wednesday to choose one, and I will confirm the plan in writing.',
          review: 'A good reply is warm, offers real options, does not demand proof of belief and names a next step with a time.',
          after: 'Respectful, specific and actionable. That is the job.',
        },
      },
      { say: 'Keep a simple log for each request: date received, what was asked, options considered, decision, date answered. It protects everyone.' },
      { say: 'Records matter later. If a request is ever questioned, the log shows a fair process, with real reasons and real dates.' },
      { note: { prompt: 'List the four steps of a fair process for a religious accommodation request, in your own words.', example: 'Hear it, list options, weigh real costs, answer in writing.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Title VII (1964) bars religious discrimination and requires reasonable accommodation unless it causes undue hardship.',
      'Since Groff v. DeJoy (2023), undue hardship means substantial increased costs, not a small burden.',
      'A fair process hears the request, lists options, weighs real costs, and answers in writing with reasons.',
      'Keep a log, never demand proof of belief, and call a lawyer on a hard case.',
    ],
    words: [
      { term: 'Title VII', means: 'the federal law (1964) against job discrimination, including by religion' },
      { term: 'EEOC', means: 'the Equal Employment Opportunity Commission, which enforces it' },
      { term: 'reasonable accommodation', means: 'a workable change that lets someone practice their religion at work' },
      { term: 'undue hardship', means: 'substantial increased cost to the business, per Groff (2023)' },
      { term: 'sincerely held', means: 'truly held by the person, whether or not others share it' },
    ],
    homework: {
      deed: 'Draft a reply template for a religious accommodation request',
      how: '1) Read the EEOC’s page on religious discrimination. 2) Write a reply to an imaginary request for a day off for a holy day: thank, offer two options, set a meeting date. 3) Write a one-line log entry for it. 4) Add one sentence on when you would call a lawyer. 5) Keep it to show. About thirty minutes.',
      link: 'https://www.eeoc.gov/religious-discrimination',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rel301-11',
    title: 'The classroom: teaching about religion',
    minutes: 14,
    goals: [
      'Tell teaching about religion from teaching religion',
      'Plan a balanced, source-based lesson for a public school',
      'Handle a sacred text or object respectfully',
    ],
    steps: [
      {
        say: 'You teach social studies in a public school. You plan a lesson on religion in American history, and a parent calls to ask what you will teach.',
        board: {
          title: 'REL 301 · Lesson 11: The classroom',
          lines: [
            'Case: a lesson on religion in American history',
            'The rule: teach about religion, never practice it',
            'The tools: sources, a plan, a note home',
            'The deliverable: a one-page lesson plan',
          ],
        },
      },
      { say: 'The key distinction was drawn in Abington v. Schempp, 1963. The Court barred school-led Bible reading, and also said studying religion is allowed.' },
      {
        say: 'Keep this line all year. A public school may teach about religion, objectively, as part of a secular lesson.',
        board: {
          title: 'About, not of',
          lines: [
            'Teaching about: history, literature, art, law, culture',
            'Teaching religion: devotion, worship, persuading belief',
            'A public school does the first, never the second',
            'Students keep their own beliefs, free of pressure',
          ],
        },
      },
      {
        say: 'So a lesson on the Pilgrims, the Great Awakenings or Black churches is fine. A lesson that asks students to pray, or says one faith is true, is not.',
        board: {
          title: 'Fine, and not fine',
          lines: [
            'Fine: read a colonial sermon and ask what it argued',
            'Fine: compare how three religions mark a new year',
            'Not fine: start class with a prayer',
            'Not fine: tell students which faith is correct',
          ],
        },
      },
      { say: 'Three tests help. Is the aim educational? Is it balanced across traditions and views? Does it avoid asking anyone to practice or profess?' },
      {
        check: {
          ask: 'A teacher has students read the Bible as literature and history, and discuss its influence on American writers. Which describes this?',
          replies: ['Teaching religion, which is not allowed', 'Teaching about religion, which Schempp allows when objective', 'A violation of Free Exercise', 'Teaching atheism'],
          right: 1,
          why: 'Study of religious texts as history and literature, taught objectively as part of a secular program, is the kind of teaching Schempp said is allowed.',
        },
      },
      { say: 'Now the plan itself. A good lesson names a learning goal, uses real primary sources, and gives each tradition its own voice.' },
      { say: 'Use sources from inside each tradition, such as a hymn, a letter or a sermon, next to outside accounts. Then students hear both.' },
      { say: 'Check facts about each faith with a reliable reference or a member of that community before you teach them. A small error spreads fast.' },
      { say: 'Place your lesson in the school’s standards. Your department head will ask which standard it meets, so name it in the plan.' },
      {
        say: 'For standards, many states build on the C3 Framework, a national guide for social studies, which asks students to read sources and build arguments.',
        board: {
          title: 'A one-page lesson plan',
          lines: [
            'Goal: what students can do, in one sentence',
            'Sources: two or three primary documents',
            'Activity: a question to answer from the sources',
            'Check: how you will know they learned it',
          ],
        },
      },
      {
        lab: {
          title: 'Handling texts in an exhibit',
          at: 1,
          intro: 'Come to the sacred shelf. These study replicas are shown the way each tradition treats its text. A teacher’s display should follow them.',
          steps: [
            {
              do: 'Read the Torah card',
              ask: 'A Torah scroll is read with a pointer and not touched. What does that teach about a classroom display?',
              replies: ['Let students handle it freely', 'Show it as the community does, and explain why', 'Hide it'],
              right: 1,
              why: 'Showing an object as its tradition treats it models respect. It also teaches students what the object means to those who use it.',
            },
            {
              do: 'Read the Qur’an card',
              ask: 'A Qur’an is kept raised, never on the floor. How should a classroom copy be kept?',
              replies: ['On a stand or shelf, never on the floor', 'Under other books', 'In a cupboard of rubbish'],
              right: 0,
              why: 'Keeping a copy raised follows Muslim practice. Ask a local community member for advice, and treat the copy gently.',
            },
            {
              do: 'Read the Guru Granth Sahib card',
              ask: 'The Guru Granth Sahib is given a seat of honor. Why does a teacher tell students this?',
              replies: ['It explains how Sikhs treat the text', 'It proves the text is divine', 'It is a school rule'],
              right: 0,
              why: 'Teachers explain the community’s practice without endorsing it. Describing is teaching about religion.',
            },
            {
              do: 'Plan a note home',
              see: 'Imani drafts: “This unit studies how religion shaped American history, using primary sources. No student is asked to practice or profess anything.”',
            },
          ],
          record: 'In your own words: why is describing how a tradition treats its text a good way to teach respect?',
          after: 'Good. Respect in the room starts with how the objects are treated.',
        },
      },
      { say: 'Parents will ask. A short note home helps: say the unit’s goal, that it uses historical sources, and that no one is asked to practice or profess.' },
      { say: 'If a student shares her own faith in class, that is her right. You do not endorse it, and you do not shut it down either.' },
      {
        check: {
          ask: 'During a December unit, a teacher wants to include several winter holidays. What is the best approach?',
          replies: ['Teach only the most common holiday', 'Teach several, as history and culture, without devotion', 'Skip all of them', 'Hold a prayer assembly'],
          right: 1,
          why: 'Teaching about several traditions’ holidays, as history and culture, is educational and balanced. A devotional assembly is not.',
        },
      },
      {
        code: {
          title: 'A lesson goal and a note home',
          kind: 'write',
          prompt: 'In three to five sentences, write the goal for a lesson on religion in colonial America, and the line you would send home to parents.',
          starter: 'We will pray before the lesson.',
          tests: [
            { name: 'Says students will learn about or study religion', uses: 'learn about|study|examine|read|analyze', flags: 'i' },
            { name: 'Mentions sources or history', uses: 'source|history|document|colonial', flags: 'i' },
            { name: 'Says no one is asked to practice or profess belief', uses: 'no student|not asked|no one is|will not be asked|without asking', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Say the goal: students will analyze primary sources on how colonists practiced and argued about religion.',
            'Then write the note: no student is asked to practice or profess anything.',
          ],
          solution: 'Goal: students will read primary sources to explain how religion shaped life and law in colonial Virginia, Massachusetts and Rhode Island. They will compare how each colony answered who decides belief. Note home: this unit studies history and uses documents from the period. No student is asked to practice or profess any belief.',
          review: 'A good answer states an educational goal tied to sources, covers more than one tradition or colony and tells parents plainly that no practice or profession is asked.',
          after: 'A principal could sign off on that.',
        },
      },
      { note: { prompt: 'Write the three tests for a lesson about religion in a public school.', example: 'Educational aim, balanced, nobody asked to practice or profess.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Public schools teach about religion as history, literature and culture; they never lead worship or prefer a faith (Schempp, 1963).',
      'Three tests: an educational aim, balance across traditions and no one asked to practice or profess.',
      'A good lesson plan has a goal, primary sources, a question to answer and a check; a note home explains it.',
      'Display sacred objects as their traditions treat them, and describe without endorsing.',
    ],
    words: [
      { term: 'teaching about religion', means: 'objective study of religion as history, literature or culture' },
      { term: 'C3 Framework', means: 'a national guide to social studies teaching built on sources and arguments' },
      { term: 'objective', means: 'balanced, and not meant to promote any belief' },
      { term: 'lesson plan', means: 'a short document naming a lesson’s goal, sources and activity' },
      { term: 'profess', means: 'to declare a belief' },
    ],
    homework: {
      deed: 'Write a one-page lesson plan on religion in American history',
      how: '1) Pick one topic from this class, such as the colonies or the Great Awakenings. 2) Write a one-sentence goal. 3) Choose two primary sources and note where to find them. 4) Write one question students answer from the sources. 5) Add a two-line note home for parents. About forty minutes.',
      link: 'https://www.loc.gov/programs/teachers/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rel301-12',
    title: 'The community: planning around many calendars',
    minutes: 13,
    goals: [
      'Say how several religious calendars differ',
      'Check a schedule for conflicts before it is set',
      'Plan food and space with care for many communities',
    ],
    steps: [
      {
        say: 'You work for a hospital volunteer office, planning a spring volunteer day for four hundred people of many backgrounds. Choose the date carefully.',
        board: {
          title: 'REL 301 · Lesson 12: Many calendars',
          lines: [
            'Case: a volunteer day for 400 people',
            'The tools: a calendar, a checklist, a short survey',
            'The problems: dates, food and space',
            'The deliverable: a planning memo',
          ],
        },
      },
      { say: 'Start from a simple fact. Americans live by several calendars at once, and many observances move from year to year against the usual calendar.' },
      {
        say: 'The Islamic calendar is lunar, about eleven days shorter than a solar year, so Ramadan moves earlier each year. The Jewish one adds a leap month.',
        board: {
          title: 'Why dates move',
          lines: [
            'Islamic calendar: lunar, about 354 days a year',
            'So Ramadan comes about 11 days earlier each year',
            'Jewish calendar: lunar with a leap month some years',
            'Easter and Diwali move; Vaisakhi is usually April 13–14',
          ],
        },
      },
      {
        say: 'Two practical details. Jewish holy days begin at sundown the evening before, and the weekly Sabbath runs from Friday sunset to Saturday night.',
        board: {
          title: 'Details a planner needs',
          lines: [
            'Jewish days begin at sundown the evening before',
            'Sabbath: Friday sunset to Saturday night',
            'Ramadan: fasting from dawn to sunset',
            'Eid al-Fitr: may depend on a moon sighting',
          ],
        },
      },
      { say: 'Easter and Diwali move; Vaisakhi usually falls on April 13 or 14. Every community has its own dates.' },
      { say: 'And some dates are not fixed far ahead. The end of Ramadan, Eid al-Fitr, can depend on a moon sighting, so the day may shift by one.' },
      { say: 'The lesson for a planner: do not memorize dates. Check a reliable interfaith or school calendar for your year, and check it early.' },
      {
        solve: {
          title: 'How far Ramadan moves',
          prompt: 'In a practice year Ramadan begins March 2. The next year is not a leap year. About eleven days earlier on the solar calendar, on what day of February does it begin?',
          answer: 19,
          unit: 'February',
          hints: ['Count back eleven days from March 2.', 'March 2 is like February 30 when you count back; 30 minus 11 is 19.'],
          solution: 'March 2 minus 11 days: March 1 is 1 day back, Feb 28 is 2, and so on. Eleven days back lands on February 19.',
          after: 'February 19. That is why a date you learned last year may be wrong this year.',
        },
      },
      {
        check: {
          ask: 'Your event is on a Friday evening. What is the key question about the Jewish Sabbath?',
          replies: ['Does Shabbat begin at sundown that Friday?', 'Is it a holiday for everyone?', 'Is it Sunday?', 'Is it in March?'],
          right: 0,
          why: 'The Sabbath begins at Friday sundown, so a Friday evening event may conflict for observant Jews. Check sunset times and ask.',
        },
      },
      { say: 'Now food. Do not guess what people eat. Ask in the sign-up form, and label what you serve by its ingredients.' },
      {
        say: 'Halal and kosher are specific standards, set by authorities. Do not call food halal or kosher unless it is certified; say instead what it contains.',
        board: {
          title: 'Food, plainly',
          lines: [
            'Ask about needs on the sign-up form',
            'Label ingredients: pork, beef, alcohol, nuts, gelatin',
            'Offer a vegetarian choice that anyone can eat',
            'Never promise “halal” or “kosher” without certification',
          ],
        },
      },
      { say: 'Fasting needs a thought too. During Ramadan, many Muslims fast from dawn to sunset, so a lunchtime event excludes them and an evening one may suit.' },
      {
        check: {
          ask: 'The caterer says the sandwiches are “probably kosher.” What should the planner do?',
          replies: ['Label them kosher', 'Label the ingredients and not promise kosher without certification', 'Hide the ingredients', 'Cancel the sandwiches'],
          right: 1,
          why: 'Kosher is a certified standard. Honest ingredient labels let guests decide, and avoid a promise nobody can back up.',
        },
      },
      { say: 'Space matters as well. Some people need a quiet room for prayer or a break. A small empty room with a sign is often enough.' },
      {
        code: {
          title: 'A planning memo',
          kind: 'write',
          prompt: 'In four to six sentences, write a memo recommending a date for the volunteer day and the steps you will take on calendars, food and space.',
          starter: 'Let us hold it on whatever day is easiest.',
          tests: [
            { name: 'Mentions checking calendars or holy days', uses: 'calendar|holy day|holiday|observance', flags: 'i' },
            { name: 'Mentions food or ingredients', uses: 'food|meal|ingredient|vegetarian|label', flags: 'i' },
            { name: 'Mentions a quiet room or space', uses: 'quiet|room|space|prayer', flags: 'i' },
            { name: 'Says to ask people', uses: 'ask|survey|sign-up|form', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Begin with the date: say you checked an interfaith calendar for holy days and fasting.',
            'Then say you will ask guests about food needs on the sign-up form, label ingredients and set aside a quiet room.',
          ],
          solution: 'I recommend a Tuesday morning in April, after checking an interfaith calendar for holy days and fasting. The sign-up form will ask about food needs, and we will label ingredients on every dish. A vegetarian option will be on each table. A small quiet room will be open for prayer or rest. I will send a short survey two weeks ahead.',
          review: 'A good memo checks the calendar early, asks guests instead of guessing, labels food honestly and plans a quiet space.',
          after: 'Notice how little of that cost anything. It was care and early planning.',
        },
      },
      { say: 'One more habit: ask, do not assume. Two people from the same faith may observe differently, so a short question beats a guess.' },
      { note: { prompt: 'Write your own three-step checklist for scheduling any large event.', example: 'Check the calendar early, ask guests about needs, label food and open a quiet room.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Religious calendars differ: the Islamic year is about 354 days, so Ramadan moves about eleven days earlier each year.',
      'Jewish days begin at sundown; some dates, such as Eid al-Fitr, can depend on a moon sighting.',
      'Label food by its ingredients; never promise halal or kosher without certification.',
      'Check calendars early, ask guests instead of guessing, and offer a quiet room.',
    ],
    words: [
      { term: 'lunar calendar', means: 'a calendar built on the moon’s cycles' },
      { term: 'Sabbath', means: 'a weekly day of rest and worship; for Jews, Friday sunset to Saturday night' },
      { term: 'Ramadan', means: 'the Islamic month of fasting from dawn to sunset' },
      { term: 'certification', means: 'official approval by a recognized body, such as for kosher or halal food' },
      { term: 'observance', means: 'a holiday or practice kept by a community' },
    ],
    homework: {
      deed: 'Make a one-page calendar check for an event you could really plan',
      how: '1) Pick a real or pretend event for next season. 2) Find an interfaith or school calendar for the months around it. 3) List six observances that fall near it, with a note on which begin at sundown or may shift. 4) Write a short food and quiet-room plan. 5) Keep it to show. About thirty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rel301-13',
    title: 'Project: plan a profile of religion in your town',
    minutes: 13,
    goals: [
      'Choose a place and a question you can really answer',
      'List the sources you will use and what each can show',
      'Set rules for a respectful visit and a four-sitting schedule',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons: a two-page profile of religion in your own town. You will do it for real, and you will keep it.',
        board: {
          title: 'REL 301 · Lesson 13: Plan the project',
          lines: [
            'The product: a two-page local religion profile',
            'Lesson 13 plan · 14 gather · 15 check · 16 finish',
            'It uses what you practiced: sources, law, numbers, tone',
            'It is yours: for a portfolio or a résumé',
          ],
        },
      },
      { say: 'A profile answers one question about a place. Not “What is religion here?” That is too big. Pick something a month of evenings can answer.' },
      {
        say: 'Good questions are narrow and checkable. Here are three that work for a town or county, and one that does not.',
        board: {
          title: 'Choosing a question',
          lines: [
            'Works: “How has the number of congregations changed?”',
            'Works: “How did one congregation here begin?”',
            'Works: “What do public records say about worship sites?”',
            'Too big: “Is this town religious?”',
          ],
        },
      },
      {
        say: 'Choose your place first: your town, your county or your neighborhood. Choose a place you know, so you can recognize an error.',
        board: {
          title: 'Scope: what is in, what is out',
          lines: [
            'In: one place, one question, one range of years',
            'Out: other places, other questions',
            'Say the scope in the first sentence',
            'A small scope done well beats a big one half done',
          ],
        },
      },
      { say: 'Smaller is better than you think. A county and twenty years is a fine scope. The whole country is a research career.' },
      { say: 'Then decide the shape of the profile. Mine has four parts: a number, a timeline, a short history of one congregation, and a note on limits.' },
      {
        say: 'Next, sources. Every claim in the profile needs a source you can name. Plan which sources you will use before you start.',
        board: {
          title: 'Sources for a local profile',
          lines: [
            'Numbers: ARDA’s U.S. Religion Census, by county',
            'Population: the Census Bureau',
            'History: library, historical society, old newspapers',
            'Voices: a congregation’s own site, with permission',
          ],
        },
      },
      { say: 'One fact to keep in mind: the U.S. Census does not ask about religion. So counts of religious groups come from surveys and from the groups themselves.' },
      {
        check: {
          ask: 'You want to say how many people in your county belong to religious groups. Where should you look?',
          replies: ['The Census Bureau’s population count', 'A survey source such as ARDA’s religion census, with its notes', 'A guess from the number of steeples', 'A friend’s memory'],
          right: 1,
          why: 'The Census does not ask about religion. ARDA gathers counts from religious bodies; read its notes, because not every group reports.',
        },
      },
      {
        check: {
          ask: 'Which scope can you finish in four short sittings?',
          replies: ['Religion in the United States since 1600', 'One county’s congregations since 2000', 'Every faith in the world', 'The meaning of belief'],
          right: 1,
          why: 'One county and one range of years can be counted and checked. The others are books, not projects.',
        },
      },
      { say: 'Fieldwork is optional. If you choose it, keep it small and safe: a public event or a public service, with a friend, and permission before notes.' },
      {
        lab: {
          title: 'Plan the profile',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out a blank planning card and four sample plans. Pick what a good plan needs.',
          steps: [
            {
              do: 'Check the question',
              ask: 'Which question is narrow enough for four sittings?',
              replies: ['What is the meaning of religion?', 'How has the number of congregations in my county changed since 2000?', 'Why do people believe?'],
              right: 1,
              why: 'It names a place, a thing to count and a range of years. A reader can tell when it has been answered.',
            },
            {
              do: 'Check the source',
              ask: 'Which source will best tell you how one local congregation began?',
              replies: ['A local historical society or old newspapers, plus the congregation’s own account', 'A national poll', 'A social media rumor'],
              right: 0,
              why: 'Local history sits in local records. Use a document, and the congregation’s own account, not a rumor.',
            },
            {
              do: 'Check the visit',
              ask: 'You want to attend a service as a guest. What do you do first?',
              replies: ['Walk in and take photos', 'Check that it is open to visitors, and ask permission before taking notes or photos', 'Record it secretly'],
              right: 1,
              why: 'Visit only where visitors are welcome, ask before notes, and never photograph or record people at worship without permission.',
            },
            {
              do: 'Check the schedule',
              see: 'Imani’s card reads: Sitting 1 plan · Sitting 2 gather · Sitting 3 check · Sitting 4 finish. Each is thirty to forty-five minutes of homework.',
            },
          ],
          record: 'In your own words: what question will your profile answer?',
          after: 'Good plan. A narrow question, named sources and a safe visit.',
        },
      },
      { say: 'If a source you hoped for does not exist, change the question, not the facts. A plan should bend before the evidence does.' },
      { say: 'Write a plan of one page. A plan is a promise to yourself, and you can change it, but you should write it down first.' },
      { say: 'The plan should say what you will do each sitting, so on a busy week you know what is next, and a small step is easy to start.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In four to six sentences, write your project plan: your place, your question, your sources and what you will do in each of the four sittings.',
          starter: 'I will write about religion.',
          tests: [
            { name: 'Names a place or says “my town” or “my county”', uses: 'town|county|city|neighborhood|my ', flags: 'i' },
            { name: 'States a question', uses: 'question|how has|how did|what do', flags: 'i' },
            { name: 'Names at least one source', uses: 'ARDA|census|library|historical society|newspaper|pew|website', flags: 'i' },
            { name: 'Mentions the sittings or a schedule', uses: 'sitting|week|schedule|first|second|third|fourth', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Begin with your place and a narrow question, such as how the number of congregations in my county has changed.',
            'Then name your sources and what you will do in each of the four sittings: plan, gather, check, finish.',
          ],
          solution: 'My project is a two-page profile of religion in my county. My question is how the number of congregations has changed since 2000. I will use ARDA’s county data, the Census for population, and the library’s history shelf. In the first sitting I plan, in the second I gather numbers and history, in the third I check each fact, and in the fourth I finish and share it.',
          review: 'A good plan names a place, a narrow question, specific sources and what to do in each of four sittings.',
          after: 'That plan can be done. Now do it.',
        },
      },
      { note: { prompt: 'Write your question, your place and the three sources you will start with.', example: 'How have congregations in Smith County changed? ARDA, Census, library history shelf.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A good project question is narrow and checkable, about a place you know.',
      'Plan your sources first: ARDA for counts, the Census for population, local records for history; the Census does not ask about religion.',
      'Any visit is optional, public and polite: with a friend, with permission before notes or photos.',
      'Write the plan down with a task for each of the four sittings.',
    ],
    words: [
      { term: 'ARDA', means: 'the Association of Religion Data Archives, a free source of religion data' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'fieldwork', means: 'gathering information by visiting a place or talking with people' },
      { term: 'source log', means: 'a running list of every fact and where it came from' },
      { term: 'deliverable', means: 'the finished thing a project produces' },
    ],
    homework: {
      deed: 'Write your one-page project plan: place, question, sources, four sittings',
      how: '1) Choose a place you know. 2) Write one narrow question about religion there. 3) Open ARDA and find your county’s page to see what it offers. 4) List three sources and what each can show. 5) Write the plan for each of four sittings. 6) Save it as your project folder’s first page. About thirty minutes.',
      link: 'https://www.thearda.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rel301-14',
    title: 'Project: gather your numbers and your history',
    minutes: 13,
    goals: [
      'Collect figures and history with a source for each fact',
      'Turn raw counts into shares you can state',
      'Treat people and their words with care',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You have a plan. Now you gather the numbers, the history and, if you choose, one conversation.',
        board: {
          title: 'REL 301 · Lesson 14: Gather',
          lines: [
            'Numbers: counts, shares and the years they cover',
            'History: three dated facts from local records',
            'Voices: only with permission',
            'A source log, kept as you go',
          ],
        },
      },
      { say: 'Keep a source log from the first minute. For every fact write what it says, where you found it, the date and the page. It saves hours later.' },
      {
        say: 'Here is the shape of a log line. It is plain, and it lets anyone, including you, find the fact again.',
        board: {
          title: 'One line of a source log',
          lines: [
            'Fact: 41 congregations in the county in 2020',
            'Source: ARDA, county profile, U.S. Religion Census',
            'Found: March 3, page “Congregations”',
            'Note: not every group is counted',
          ],
        },
      },
      { say: 'Start with the numbers. ARDA’s county pages give counts of congregations and adherents, as reported by the groups themselves.' },
      { say: 'Read the notes on the page. Some bodies do not report, and methods differ between census years, so shares are estimates and comparisons need care.' },
      {
        solve: {
          title: 'From counts to a share',
          prompt: 'A practice county has 60,000 residents. Religious bodies reported 27,000 adherents. What share of residents is that, in percent?',
          answer: 45,
          unit: '%',
          hints: ['Divide the adherents by the residents.', '27,000 ÷ 60,000 = 0.45.'],
          solution: '27,000 ÷ 60,000 = 0.45, which is 45% of residents. Because not every group reports, call it “at least 45% of residents were counted as adherents.”',
          after: 'Forty-five percent, as an estimate. Say what was counted.',
        },
      },
      {
        check: {
          ask: 'ARDA reports 27,000 adherents in a county of 60,000. What is the careful sentence?',
          replies: ['“Exactly 45% of residents are religious.”', '“Reporting groups counted adherents equal to about 45% of residents.”', '“The other 55% have no religion.”', '“45% of people go to services each week.”'],
          right: 1,
          why: 'It says who counted and calls the figure approximate. The other claims treat adherents as attendance or assume everyone else is nonreligious.',
        },
      },
      { say: 'Keep your raw figures too, not only your shares. A reader can check 27,000 and 60,000 faster than they can check 45%.' },
      { say: 'Next, history. Ask at the library about a local history shelf, and the local historical society. Librarians love this question.' },
      {
        say: 'For old newspapers, the Library of Congress runs Chronicling America, a free searchable archive of U.S. papers from the 1700s to 1963.',
        board: {
          title: 'Where local history lives',
          lines: [
            'The library’s local history shelf and its librarian',
            'The county or town historical society',
            'Chronicling America (Library of Congress)',
            'A congregation’s own history page or booklet',
          ],
        },
      },
      {
        say: 'Find three dated facts about one congregation: when it began, where it met, and one change, such as a move, a new building or a merger.',
        board: {
          title: 'Three dated facts',
          lines: [
            'When it began, and who said so',
            'Where it met, and when it moved',
            'One change: a building, a merger, a new name',
            'Each with a date and a source in the log',
          ],
        },
      },
      { say: 'Write down the date and the source for each. If two sources disagree, record both. A disagreement is a finding, not an embarrassment.' },
      {
        check: {
          ask: 'A website says a church was founded in 1884. A newspaper from 1886 says the same church formed “last spring.” What do you do?',
          replies: ['Choose the website', 'Record both, note the conflict and look for a third source', 'Average them to 1885', 'Drop the church'],
          right: 1,
          why: 'Two sources conflict. Keep both in the log, flag the conflict and find a third source. Averaging invents a date nobody wrote.',
        },
      },
      { say: 'Voices are optional. If you ask a member to tell you about their community, tell them your project, ask permission to quote, and accept a no.' },
      { say: 'Do not ask anyone to speak for a whole faith. Ask what they do and remember, and quote only what they allow.' },
      {
        code: {
          title: 'Write a source-log entry and a finding',
          kind: 'write',
          prompt: 'In three to five sentences, write one source-log entry (fact, source, date found) and then one careful finding with a limit.',
          starter: 'Lots of people here are religious.',
          tests: [
            { name: 'States a fact', uses: 'fact|found|counted|reported|there (are|were)|in (19|20)\\d\\d', flags: 'i' },
            { name: 'Names a source', uses: 'source|ARDA|census|library|newspaper|society|website', flags: 'i' },
            { name: 'Gives a date or year', uses: '(19|20)\\d\\d|march|april|may|june|january|february', flags: 'i' },
            { name: 'States a limit', uses: 'limit|not every|estimate|approximate|only counts|does not count|at least', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Write the fact, the source and the date you found it, in that order.',
            'Then write a finding that uses “about” or “at least” and says what the source does not count.',
          ],
          solution: 'Fact: there were 41 congregations in the county in 2020. Source: ARDA’s county profile, found on March 3. Finding: reporting groups counted about 45% of residents as adherents. This is an estimate, because not every group reports.',
          review: 'A good entry gives fact, source and date found, and a finding that states what was counted and what the source leaves out.',
          after: 'That entry could be audited. That is a mark of good research.',
        },
      },
      { note: { prompt: 'Write the three history facts you will look for, and where you will look.', example: 'Founding date, a move or new building, a change. Library shelf and Chronicling America.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Keep a source log from the start: the fact, where you found it, the date and any caveat.',
      'Turn counts into shares by dividing, then describe them as estimates and say what was counted.',
      'Gather three dated facts about one congregation; where sources conflict, record both and find a third.',
      'Talk with people only with permission, never as the voice of a whole faith.',
    ],
    words: [
      { term: 'adherent', means: 'a person a religious group counts as belonging to it' },
      { term: 'caveat', means: 'a note on what a figure leaves out or cannot show' },
      { term: 'Chronicling America', means: 'the Library of Congress’s free archive of old U.S. newspapers' },
      { term: 'historical society', means: 'a local group that keeps records of an area’s past' },
      { term: 'audit', means: 'to check each claim back to its source' },
    ],
    homework: {
      deed: 'Gather your county’s figures and three dated facts, with a source log',
      how: '1) Open ARDA and find your county’s congregations and adherents. 2) Find the population from the Census Bureau. 3) Compute the share, as an estimate. 4) Search the library, historical society or Chronicling America for three dated facts about one congregation. 5) Write each as a source-log line. 6) Keep the log in your project folder. About forty-five minutes.',
      link: 'https://chroniclingamerica.loc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rel301-15',
    title: 'Project: check it, fix it and make it fair',
    minutes: 13,
    goals: [
      'Audit each claim in a draft against its source',
      'Catch number and tone mistakes with a checklist',
      'Gather and use one reader’s feedback',
    ],
    steps: [
      {
        say: 'Now you have a draft and a log. The next sitting is the one most people skip, and it is where a project becomes trustworthy: checking.',
        board: {
          title: 'REL 301 · Lesson 15: Check it',
          lines: [
            'Audit: every claim back to its source',
            'Numbers: points, percent, denominator, margin',
            'Tone: the fairness list',
            'One reader, and one change',
          ],
        },
      },
      { say: 'Write your draft first, quickly and ugly. Then check it as if someone else had written it and you had to catch the mistakes.' },
      {
        say: 'Pass one is the audit. Underline every fact in the draft. Next to each, find its line in the source log. No line, no claim.',
        board: {
          title: 'Pass one: the audit',
          lines: [
            'Underline every fact in the draft',
            'Find its line in the source log',
            'No source: cut it or find one',
            'Conflicting sources: say so in the text',
          ],
        },
      },
      { say: 'Pass two is numbers. Check each figure against the source, then recompute any share or change yourself. A slip here spreads.' },
      {
        solve: {
          title: 'Catch the numbers mistake',
          prompt: 'A draft says: “Congregations rose from 20 to 26, a 6% increase.” Compute the relative change, in percent, that the draft should have given.',
          answer: 30,
          unit: '%',
          hints: ['The gap is 26 minus 20, which is 6 congregations.', 'Relative change = 6 ÷ 20 = 0.30.'],
          solution: 'The gap is 6 congregations, not 6 percent. Relative change = 6 ÷ 20 = 0.30, which is 30%. The draft mixed a count with a percent.',
          after: 'Thirty percent. The draft confused a count with a percent.',
        },
      },
      { say: 'Pass three is tone. Run the fairness list from Unit 2. Would a member recognize this? Any loaded words? Beliefs attributed?' },
      {
        check: {
          ask: 'A draft sentence says “the cult-like group on Elm Street meets in secret.” What do you do first?',
          replies: ['Keep it, because it is vivid', 'Remove the loaded words and check what the group itself says and does', 'Add “allegedly”', 'Move it to the end'],
          right: 1,
          why: 'Words like “cult-like” and “secret” judge and may be false. Use the group’s own description and public facts, and cite any harsh claim.',
        },
      },
      {
        say: 'Keep a short list of your fixes as you go. Each line says what was wrong, what you changed and why. It shows your process.',
        board: {
          title: 'A fix list, one line each',
          lines: [
            'Wrong: “6% increase” (it was 6 congregations)',
            'Fixed: “6 more congregations, up 30%”',
            'Why: count and percent are different things',
            'Date: March 9',
          ],
        },
      },
      { say: 'Pass four is limits. A finding is only as wide as its source. Say what you did not count and what the sources could not show.' },
      {
        say: 'Limits make a profile stronger, not weaker. Readers trust a writer who says what she does not know.',
        board: {
          title: 'Saying a limit well',
          lines: [
            '“ARDA counts only groups that reported.”',
            '“I found no record before 1890.”',
            '“One member’s view, not the whole congregation’s.”',
            'Place limits near the claims they limit',
          ],
        },
      },
      { say: 'Fix the biggest problem first. One wrong number matters more than ten clumsy phrases, so sort what you found by how much it would mislead.' },
      { say: 'Then reread the whole draft once more from the top. Fixes made at the end often break a sentence you wrote at the start.' },
      { say: 'Now a reader. Ask one person who does not know the topic to read your draft and tell you where they got lost.' },
      { say: 'If you wrote about a congregation, offer a member the paragraph about them. Ask only for errors of fact; you decide the rest.' },
      {
        check: {
          ask: 'A congregation’s member says your paragraph misstates its founding year. What should you do?',
          replies: ['Ignore it, since you decide', 'Check the claim against your sources and fix or note the conflict', 'Delete the congregation', 'Argue with the member'],
          right: 1,
          why: 'Treat it as a lead. Check your sources and either correct the error or note that sources disagree. You still make the final call.',
        },
      },
      {
        code: {
          title: 'Fix the weak draft paragraph',
          kind: 'write',
          prompt: 'Rewrite this weak paragraph in three to five sentences, with a source, a figure stated correctly, and a limit: “Lots of churches opened here fast and it is probably mostly one religion.”',
          starter: 'Lots of churches opened here fast and it is probably mostly one religion.',
          tests: [
            { name: 'Gives a number or years', uses: '\\d', flags: 'i' },
            { name: 'Names a source', uses: 'ARDA|census|library|society|newspaper|source', flags: 'i' },
            { name: 'States a limit', uses: 'limit|not every|estimate|approximate|only counts|does not count|at least|cannot show', flags: 'i' },
            { name: 'Drops the guess words', lacks: 'probably|lots of|fast', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Replace “lots” and “fast” with a count and a range of years, and name where the numbers came from.',
            'End with a limit: what the source does not count.',
          ],
          solution: 'According to ARDA’s county profile, the number of congregations rose from 20 in 2000 to 26 in 2020, a rise of 6 congregations or 30%. ARDA only counts the groups that reported, so the true number may be higher. These figures show growth in congregations, not in attendance, and they cannot say why it happened.',
          review: 'A good rewrite replaces vague words with counted facts, names the source, states change correctly and notes a limit.',
          after: 'Now every claim can be traced. That is the point of this sitting.',
        },
      },
      { say: 'Last, make one improvement you would not have made without checking. Name it in your log. That sentence will matter in an interview.' },
      { note: { prompt: 'Write the four passes of your check in order, and one mistake you found in your own draft.', example: 'Audit, numbers, tone, limits. I wrote 6% when it was 30%.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Audit every claim: no source line, no claim; if sources conflict, say so.',
      'Recompute shares and changes yourself, and keep counts and percents straight.',
      'Run the fairness list for tone, and state limits near the claims they limit.',
      'Get one reader, check what they flag against your sources, and log one improvement you made.',
    ],
    words: [
      { term: 'audit', means: 'checking each claim in a draft back to its source' },
      { term: 'limitation', means: 'a plain statement of what a study could not show' },
      { term: 'member check', means: 'asking people you wrote about to check facts about them' },
      { term: 'revision', means: 'rewriting a draft after checking it' },
    ],
    homework: {
      deed: 'Check your draft in four passes and fix at least three problems',
      how: '1) Write your two-page draft from your log. 2) Pass one: tie each fact to a log line. 3) Pass two: recompute every share and change. 4) Pass three: run the fairness list. 5) Pass four: add limits. 6) Ask one reader for comments. 7) Write down three fixes you made. About forty-five minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rel301-16',
    title: 'Project: finish it, show it and name the skills',
    minutes: 13,
    goals: [
      'Assemble a clean two-page profile with a source list',
      'Describe the project truthfully on a résumé and in an interview',
      'Name what to study and do next',
    ],
    steps: [
      {
        say: 'This is the last sitting. You finish the profile, and you learn to say what you did, truthfully, to someone who might hire you or admit you.',
        board: {
          title: 'REL 301 · Lesson 16: Finish and show',
          lines: [
            'Assemble the two pages',
            'Give a sources page',
            'Name the skills on a résumé',
            'Say it in thirty seconds',
          ],
        },
      },
      {
        say: 'First, the product. A profile fits two pages: a question and answer up top, a figure or table, a short timeline, and a limits note.',
        board: {
          title: 'The two-page profile',
          lines: [
            'Top: your question and a two-sentence answer',
            'Middle: one table or chart, with its source',
            'Timeline: three or four dated facts',
            'Bottom: limits, and a numbered source list',
          ],
        },
      },
      { say: 'Lead with the answer. A reader should know in ten seconds what you found. The evidence follows, then the limits.' },
      { say: 'Make the table or chart plain. Label the units, the years and the source on the table itself. Do not trim the axis to exaggerate a change.' },
      { say: 'Finish with a sources list, numbered, in the order you cite them. Include the date you looked at each online page.' },
      {
        check: {
          ask: 'Which opening for a profile is best?',
          replies: ['“Religion has always been important to people.”', '“Smith County congregations rose from 20 to 26 in 2000–2020, per ARDA.”', '“This report is about churches.”', '“Many things have changed here.”'],
          right: 1,
          why: 'It states a specific, sourced finding in the first sentence. The others are vague and could open any report.',
        },
      },
      { say: 'Before you show it to anyone, read it aloud once. Your ear catches clumsy sentences and loaded words your eye skips.' },
      { say: 'Now naming the skills. A résumé line says what you did, with what, and the result. Keep it short and true.' },
      {
        say: 'Good lines use a verb and a specific result. Weak lines list a duty with no outcome.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Weak: “Studied religion in my town.”',
            'Better: “Researched congregation growth in Smith County',
            'using ARDA and Census data and local archives;',
            'wrote a sourced two-page profile.”',
          ],
        },
      },
      { say: 'Be exact about what you did and the tools. Do not claim a title or results you did not have. An employer will ask, and it must hold up.' },
      {
        check: {
          ask: 'Which résumé line is truthful and strong?',
          replies: ['“Expert on American religion”', '“Wrote a sourced two-page profile of county congregation change, using ARDA data”', '“Led a major research institute”', '“Studied things”'],
          right: 1,
          why: 'It says what you did, with which sources, in checkable detail. Claiming expertise or titles you did not hold would not survive a question.',
        },
      },
      { say: 'In an interview you will say it aloud. Use thirty seconds: the question, what you did, what you found, and what you would do next.' },
      {
        say: 'A simple shape helps: four beats, in order. Practice them until it sounds like you talking.',
        board: {
          title: 'Thirty seconds, in four beats',
          lines: [
            'The question you asked',
            'What you did, with which sources',
            'What you found, with one number',
            'What you would do next, or what you learned',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and your thirty seconds',
          kind: 'write',
          prompt: 'In four to six sentences, write a résumé line for your project and then what you would say in an interview.',
          starter: 'I did a project about religion.',
          tests: [
            { name: 'Names the sources or tools used', uses: 'ARDA|census|archives|library|newspaper|historical|interview', flags: 'i' },
            { name: 'States a finding with a number', uses: '\\d', flags: 'i' },
            { name: 'Says what you did, with a verb', uses: 'researched|wrote|compiled|analyzed|compared|gathered|checked', flags: 'i' },
            { name: 'Says what you would do next or what you learned', uses: 'next|learned|would|plan to|improve', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Start with a verb: “Researched congregation change in my county using ARDA and Census data.”',
            'Then say your key finding with a number and what you would do next or what you learned.',
          ],
          solution: 'Resume line: researched congregation change in Smith County using ARDA, Census data and local archives, and wrote a sourced two-page profile. In an interview I would say I asked how the number of congregations changed since 2000. I compared county data with local newspapers and found a rise from 20 to 26, with limits I stated. Next I would add a second county to compare.',
          review: 'A good answer uses a verb and real tools, states one finding with a number, stays truthful and says what comes next.',
          after: 'Accurate and specific. That line will stand up to a follow-up question.',
        },
      },
      { say: 'Where it lives: put the two pages in a portfolio folder, or a simple web page, with a short note on how you checked it.' },
      { say: 'What next? REL 302 goes deeper into theory and fieldwork, and the Agora’s sociology classes teach surveys. Or volunteer at a historical society.' },
      { note: { prompt: 'Write your final résumé line and your next step in studying religion or local history.', example: 'Researched congregation change… Next: take REL 302 and volunteer at the historical society.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A two-page profile leads with the answer, shows one clear table or chart, a short timeline, limits and a numbered source list.',
      'A résumé line names a verb, your tools and a checkable result, and claims only what you did.',
      'In an interview, give thirty seconds: the question, what you did, what you found, what comes next.',
      'Keep the finished profile in a portfolio, and plan a next step such as REL 302 or local volunteering.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work, shown to employers or schools' },
      { term: 'résumé line', means: 'one short statement of what you did and with what result' },
      { term: 'source list', means: 'a numbered list of every source a document cites' },
      { term: 'finding', means: 'the answer your evidence supports' },
    ],
    homework: {
      deed: 'Finish the profile, save it, and write your résumé line and 30-second answer',
      how: '1) Assemble the two pages: answer, one table or chart, timeline, limits and numbered sources. 2) Read it aloud once and fix what trips you. 3) Save it as a PDF in a portfolio folder. 4) Write one résumé line. 5) Practice your thirty-second answer twice. 6) Send the PDF to one reader you trust. About forty-five minutes.',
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
  {
    ask: 'A letter by a minister in 1740 describes a revival meeting to a friend. Which SOAP question asks who the letter was meant for?',
    replies: ['Speaker', 'Occasion', 'Audience', 'Purpose'],
    right: 2,
    why: 'Audience is the person or people a document was written for. Speaker is the writer, occasion the moment and purpose what the writer wanted.',
  },
  {
    ask: 'A survey shows a group’s share moving from 5% to 8%. Which pair of statements is correct?',
    replies: ['Up 3 percentage points; up 60% relative to the start', 'Up 3%; up 3 points', 'Up 8 points; up 5%', 'Up 60 points; up 3%'],
    right: 0,
    why: 'The gap is 8 − 5 = 3 points, and 3 ÷ 5 = 60% relative to where it began. Giving both stops a headline from misleading.',
  },
  {
    ask: 'A poll of 1,000 adults has a margin of about ±3 points and finds Group A at 45% and Group B at 43%. What is the fair statement?',
    replies: ['A is clearly ahead', 'B is clearly ahead', 'The poll is invalid', 'The 2-point gap is within the margin, so they are about even'],
    right: 3,
    why: 'A gap smaller than the margin of error may be noise, so the honest wording is “about even.”',
  },
  {
    ask: 'Which sentence about a faith is the most fairly worded?',
    replies: ['“Mormons claim to be Christians.”', '“Latter-day Saints consider themselves Christians, though some others disagree.”', '“The cult says it is Christian.”', '“They are not really Christians.”'],
    right: 1,
    why: 'It uses the community’s preferred name, states its view and notes disagreement without ranking. “Claim” and “cult” lean one way.',
  },
  {
    ask: 'A state school board writes a short morning prayer for public schools and says students may stay silent. Under Engel v. Vitale, what follows?',
    replies: ['It is allowed, because it is voluntary', 'It is allowed, if it names no religion', 'It is unconstitutional, because officials wrote it', 'It is allowed in high schools only'],
    right: 2,
    why: 'Engel (1962) held that government-written school prayer violates the Establishment Clause, even when voluntary or nondenominational.',
  },
  {
    ask: 'A worker asks for a schedule change for worship, and it would cost the employer almost nothing. After Groff v. DeJoy (2023), what is the likely result?',
    replies: ['The employer should grant it, because no substantial cost exists', 'The employer may refuse because it is inconvenient', 'The worker must prove her belief is correct', 'The request is void'],
    right: 0,
    why: 'Groff requires an employer to show substantial increased costs to refuse. Mere inconvenience does not meet that standard.',
  },
  {
    ask: 'A teacher in a public school has students read colonial sermons and discuss what each argued. Which describes this lesson?',
    replies: ['Teaching religion, which public schools may not do', 'A violation of Free Exercise', 'Teaching about religion as history, which is allowed when objective', 'Required prayer'],
    right: 2,
    why: 'Studying religious texts as history, taught objectively, is teaching about religion. Schempp (1963) allowed it, and barred school-led worship.',
  },
  {
    ask: 'Planning a catered event, a caterer says the dish is “probably halal.” What should the planner do?',
    replies: ['Label it halal', 'List the ingredients and not promise halal without certification', 'Remove all meat', 'Say nothing'],
    right: 1,
    why: 'Halal is a standard that needs certification or a trusted source. Honest ingredient labels let guests decide and avoid a promise nobody can back up.',
  },
  {
    ask: 'Why do you keep a source log while gathering facts for a project?',
    replies: ['So every fact can be traced back to where you found it', 'So the project looks longer', 'So you can skip the audit', 'So others cannot check your work'],
    right: 0,
    why: 'A source log ties each fact to a source and a date, so you can audit the draft and a reader can check it.',
  },
  {
    ask: 'Which résumé line about your local religion profile is truthful and strong?',
    replies: ['“Expert on American religion”', '“Studied religion”', '“Researched congregation change in my county using ARDA and Census data; wrote a sourced two-page profile”', '“Led a research team”'],
    right: 2,
    why: 'It names a verb, the real tools and a checkable product. The others claim titles or are too vague to survive a follow-up question.',
  },
];
