// AGBU 304 — Agricultural Law, Land & Leases. Professor Walter Dunmore, the
// Counting Loft in the Mill & Machine Shed (stations: the demonstration table,
// the price board; Nell the farm loan officer stands at the price board).
// Land ownership, easements and water rights; cash, share and flexible farm
// leases; business structures and liability; estate planning, zoning and the
// rules a farm meets. American law, as it is today; much of it is state law,
// and each lesson says so where it matters. Not legal advice. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agbu304-1',
    title: 'Land ownership, easements and water rights',
    minutes: 13,
    goals: [
      'Describe ownership of land as a bundle of rights',
      'Tell apart the main kinds of easement',
      'Explain riparian and prior appropriation water rights',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft. Last unit was money. This one is law, because land is a farm’s biggest asset and its most common fight.',
        board: {
          title: 'AGBU 304 · Lesson 1: Land, Easements, Water',
          lines: [
            'Ownership as a bundle of rights',
            'Easements: using land you do not own',
            'Water: riparian and prior appropriation',
            'Land law is mostly STATE law: check yours',
          ],
        },
      },
      { say: 'A word first. I teach how this works, not how to handle your own case. For that, hire a lawyer in your state. I help you ask better questions.' },
      {
        say: 'Owning land is not one thing. It is a bundle of rights, and different rights can belong to different people.',
        board: {
          title: 'The bundle of rights',
          lines: [
            'Surface: farm it, graze it, fence it',
            'Minerals: oil, gas, coal. May be owned by someone else',
            'Water: rules depend on your state',
            'Development: build or split it, within zoning',
            'Transfer: sell it, lease it, leave it in a will',
          ],
        },
      },
      { say: 'The fullest kind of ownership is called fee simple. You hold it through a deed, the document that moves land from one owner to the next.' },
      { say: 'Deeds are recorded at the county, in the recorder’s or register of deeds’ office. That public record is how anyone learns who owns what.' },
      { say: 'Before you buy, a title search reads that record: past owners, plus loans, liens and easements that run with the land.' },
      { say: 'Title insurance then covers hidden defects the search missed. A survey, done by a licensed surveyor, shows where the boundaries really are.' },
      {
        check: {
          ask: 'A title search finds an old unpaid contractor’s lien recorded against a farm you want to buy. Why does it matter to you?',
          replies: ['It does not; liens end when the land is sold', 'The lien can follow the land, so you could end up paying it', 'It only matters to the contractor', 'It means the land cannot be farmed'],
          right: 1,
          why: 'A recorded lien attaches to the land itself. Buyers usually insist it be paid off at closing. Without the search, you would find out after you owned it.',
        },
      },
      { say: 'Minerals can be split from the surface. Many farms in oil and gas country own the top but not what is under it. Read the deed for reservations.' },
      {
        say: 'Now easements. An easement is a right to use someone else’s land for a limited purpose. The owner keeps title.',
        board: {
          title: 'Kinds of easement',
          lines: [
            'Appurtenant: goes with a parcel (a shared farm lane)',
            'In gross: belongs to a person or company (a power line)',
            'By necessity: the way out for a landlocked parcel',
            'By prescription: long, open use without permission',
            'Conservation: the owner gives up some development',
          ],
        },
      },
      { say: 'Landlocked is a real case. If a parcel is sold with no road access, a court may imply an easement across the seller’s land.' },
      { say: 'Prescription surprises people. Open, continuous use without permission, for the years your state sets (often ten to twenty), can earn a right.' },
      { say: 'That is why careful owners give permission in writing. A neighbor using a lane with permission is not building a claim.' },
      {
        check: {
          ask: 'A neighbor has driven across the corner of your pasture daily for 25 years. You never knew, and never objected. In many states, what may result?',
          replies: ['Nothing, because he never asked', 'A prescriptive easement, if the use was open and without permission', 'You now own his farm', 'A conservation easement'],
          right: 1,
          why: 'Open use, without permission, long enough, can create a prescriptive easement. The exact years and rules vary by state, which is why you check yours.',
        },
      },
      { say: 'A conservation easement is chosen. The owner gives up the right to subdivide or build, and a land trust holds it. It binds future owners.' },
      {
        say: 'Water law has two big systems in the U.S. Which one you live under depends on where you farm.',
        board: {
          title: 'Two systems of water rights',
          lines: [
            'Riparian (mostly the East): land touching water; reasonable use',
            'Appropriation (mostly the West): first in time, first in right',
            'Senior right = earlier date; junior = later date',
            'In a shortage the JUNIOR rights are cut off first',
            'Beneficial use: stop using it long enough and you can lose it',
          ],
        },
      },
      { say: 'Groundwater is its own set of rules and varies a great deal by state. Many states now manage wells in districts. Never assume you can drill.' },
      {
        lab: {
          title: 'The water ledger',
          at: 0,
          intro: 'Come to the demonstration table. A western stream, a ledger of three water rights, and a dry summer. Work out who gets what.',
          steps: [
            {
              do: 'Read the ledger',
              see: 'Ana, right dated 1894, 30 units. Bo, right dated 1932, 25 units. Cal, right dated 1979, 20 units. All three are on one stream, under prior appropriation.',
            },
            {
              do: 'Check the stream',
              ask: 'In August the stream carries only 60 units. Who is served first?',
              replies: ['Ana, the senior right', 'Cal, whose field is closest to the river', 'All three share equally'],
              right: 0,
              why: 'Under prior appropriation the oldest right is filled first, in full, no matter where the land lies. First in time, first in right.',
            },
            {
              do: 'Count what is left',
              ask: 'Ana takes 30 and Bo takes 25. How many units can Cal take?',
              replies: ['20', '5', '0'],
              right: 1,
              why: '60 − 30 − 25 = 5 units. Cal’s right is for 20, but only 5 are left. The junior right takes the shortfall.',
            },
            {
              do: 'Read a note on Ana’s file',
              see: 'Ana has not used her water in years. Many states let a right lapse (“use it or lose it”) after a stretch of non-use. That could move every right below hers up one place.',
            },
          ],
          record: 'In your own words: why does the date of a right matter more than where the land sits?',
          after: 'In the West a water right is a piece of property, with a date on it, and it can be worth more than the dirt.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between owning land and having an easement across it.',
          look: ['title', 'use', 'purpose', 'owner'],
          model: 'The owner holds title to the land. An easement is only a right to use it for one purpose, like a road or line, and the owner keeps the title.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Land ownership is a bundle of rights: surface, minerals, water, development and transfer.',
      'A title search reads the county record; a recorded lien or easement can follow the land.',
      'Easements let one person use another’s land: appurtenant, in gross, by necessity, by prescription, or conservation.',
      'Riparian water rights go with land; prior appropriation is first in time, first in right, and juniors are cut first.',
    ],
    words: [
      { term: 'fee simple', means: 'the fullest form of land ownership, held by deed' },
      { term: 'title', means: 'the legal right of ownership of a piece of land' },
      { term: 'lien', means: 'a claim on property to secure a debt' },
      { term: 'easement', means: 'a right to use another person’s land for a limited purpose' },
      { term: 'riparian right', means: 'a right to reasonable use of water beside your land' },
      { term: 'prior appropriation', means: 'water rights ranked by the date of first use' },
      { term: 'senior right', means: 'a water right with an earlier date, served first' },
    ],
    homework: {
      deed: 'Look up one parcel in your county’s online records',
      how: 'Search “[your county] parcel viewer” or “GIS”. Pick a farm or any parcel and note its owner, acreage, neighbors and any roads or easements the map shows. Then find out where your county keeps recorded deeds.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agbu304-2',
    title: 'Farm leases: cash, share and flexible',
    minutes: 13,
    goals: [
      'Describe cash rent, crop share and flexible leases',
      'Work out a landlord’s return under a share lease',
      'Name the clauses a farm lease should settle',
    ],
    steps: [
      {
        say: 'A great many farmers work land they do not own. Whether that goes well often comes down to a few pages of agreement.',
        board: {
          title: 'AGBU 304 · Lesson 2: Farm Leases',
          lines: [
            'Cash rent, crop share and flexible leases',
            'Who carries the risk in a bad year',
            'The clauses a lease should settle',
          ],
        },
      },
      { say: 'A lease is a contract: the landlord gives the right to use land for a set time, and the tenant pays.' },
      { say: 'Put it in writing. In most states, a lease for more than a year must be written to be enforced. Check yours, and write the short ones too.' },
      {
        say: 'Farm leases mostly come in three kinds.',
        board: {
          title: 'Three kinds of farm lease',
          lines: [
            'Cash rent: a fixed price per acre, whatever the crop does',
            'Crop share: landlord takes a share of the crop and costs',
            'Flexible: base rent that moves with yield or price',
          ],
        },
      },
      { say: 'Cash rent is simple. A tenant farming 160 acres at $250 an acre owes $40,000, often in two payments. Good year or bad, it is owed.' },
      { say: 'In a share lease the landlord takes, say, a third of the crop and pays a third of seed, fertilizer and chemicals. They share the ups and downs.' },
      { say: 'A good rule for shares: each side’s share of the costs should roughly match its share of the crop. Otherwise one side is subsidizing the other.' },
      {
        check: {
          ask: 'A 50-50 crop-share lease: the landlord gets half the crop. By the fairness rule, what should he pay?',
          replies: ['Nothing; he already owns the land', 'About half of the major inputs like seed and fertilizer', 'All of the machinery costs', 'Only the property tax'],
          right: 1,
          why: 'Matching shares of costs to shares of income keeps it fair. Some leases also split other costs; the point is that the shares line up.',
        },
      },
      {
        say: 'Let’s watch the three kinds treat the landlord differently. Take an acre of corn with $300 of seed, fertilizer and chemicals. The cash rent is $250.',
        board: {
          title: 'Landlord’s net per acre · good year',
          lines: [
            'Yield 240 bu × $4.50 = $1,080 per acre',
            'One-third share of crop = $360',
            'Landlord’s third of the $300 inputs = $100',
            'Share lease net: $360 − $100 = $260',
            'Cash rent net: $250',
          ],
        },
      },
      { say: 'In a good year the share beats the cash rent by a little. Now a bad year.' },
      {
        solve: {
          title: 'The landlord’s net in a bad year',
          prompt: 'Same acre and the same lease. Yield falls to 150 bushels and corn sells for $4.00. The landlord takes one third of the crop and pays one third of $300 of inputs. What is the landlord’s net per acre?',
          answer: 100,
          tolerance: 0,
          unit: 'dollars per acre',
          hints: [
            'Revenue per acre is yield times price. Then take a third of that.',
            '150 × 4 = 600. One third is 200. Then subtract the landlord’s third of the inputs.',
            '200 − 100.',
          ],
          solution: 'Revenue = 150 × $4.00 = $600. Landlord’s third = $200. His third of inputs = $100. Net = $200 − $100 = $100 an acre, against $250 cash rent.',
          after: 'The landlord took $150 less than cash rent, and the tenant took $150 more than he would have. That is risk shifting.',
        },
      },
      { say: 'Cash rent puts the risk on the tenant. A share lease spreads it between the two of them.' },
      {
        say: 'A flexible lease sits between: a base rent that moves with yield or price. A great year pays the landlord more. A bad year eases the tenant.',
        board: {
          title: 'Who carries the risk',
          lines: [
            'Cash rent: the tenant carries it',
            'Crop share: landlord and tenant share it',
            'Flexible: the rent moves, so both share some',
            'Higher risk to bear should come with a better deal',
          ],
        },
      },
      {
        check: {
          ask: 'A young tenant with little savings fears a drought. Which lease protects him most in a bad year?',
          replies: ['A high fixed cash rent', 'A crop-share lease', 'A cash lease paid up front', 'No written lease'],
          right: 1,
          why: 'With a share lease the landlord takes a smaller payment when the crop is small. A fixed cash rent is due in full whatever happens.',
        },
      },
      {
        lab: {
          title: 'Reading a lease, clause by clause',
          at: 0,
          intro: 'Come to the demonstration table. A sample farm lease is spread out here. Let’s read the clauses that cause the fights.',
          steps: [
            {
              do: 'Read the term clause',
              see: '“This lease runs from year to year until ended by notice.” Nothing else about ending it. Many states set a notice date for ending a farm tenancy, often months before the crop year.',
            },
            {
              do: 'Check how it ends',
              ask: 'The lease says year to year and gives no notice date. What should the tenant do?',
              replies: ['Look up your state’s notice date and put it in the lease', 'Assume it ends in December', 'Wait for the landlord to call'],
              right: 0,
              why: 'Many states have a default notice date for farm leases, and missing it can renew the lease or end it. Writing a date in the lease removes the guess.',
            },
            {
              do: 'Read the improvements clause',
              ask: 'The tenant plans to pay for drainage tile. What belongs in the lease?',
              replies: ['Who owns it afterward, and whether the landlord repays him if the lease ends', 'Nothing; tile is the landlord’s by law', 'Only the color of the pipe'],
              right: 0,
              why: 'Without a clause, the tenant may lose a big investment when the lease ends. Settle ownership and repayment before the spade goes in.',
            },
            {
              do: 'Read the sale clause',
              see: 'A note on the margin: if the landlord sells, the buyer usually takes the land subject to the tenant’s lease. A good lease says so, and says how notice is given.',
            },
            {
              do: 'Read the rent clause',
              ask: 'Which detail must a cash-rent clause name?',
              replies: ['The dollars per acre, the due dates, and the late penalty', 'The landlord’s favorite crop', 'The tenant’s age'],
              right: 0,
              why: 'Rent, dates and what happens if it is late are the heart of the lease. Vague money terms are where most disputes begin.',
            },
          ],
          record: 'In your own words: what are three things you would want in writing before you farmed rented land?',
          after: 'Most lease fights come from things that were never written down. A page of clear terms is cheap protection.',
        },
      },
      {
        say: 'Whatever kind you choose, a good written lease settles these things.',
        board: {
          title: 'What a farm lease should settle',
          lines: [
            'Term and how it ends: dates and notice',
            'Rent: dollars per acre, due dates, late penalty',
            'Who pays taxes, inputs, repairs and insurance',
            'Improvements: who owns them, and who repays',
            'What happens if the land is sold',
          ],
        },
      },
      { note: { prompt: 'In your own words: which kind of lease would you want as a new tenant, and which as a landlord?', example: 'As a tenant I would want ... because ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'A farm lease should be in writing; in most states one over a year must be.',
      'Cash rent is a fixed price and the tenant takes the risk; a share lease spreads it; a flexible lease adjusts with yield or price.',
      'A fair share lease matches each side’s share of costs to its share of the crop.',
      'Settle the term, notice, rent and due dates, improvements and what happens on a sale.',
    ],
    words: [
      { term: 'tenant', means: 'the person who rents and farms the land' },
      { term: 'landlord', means: 'the owner who leases the land out' },
      { term: 'cash rent', means: 'a fixed rent per acre paid in money' },
      { term: 'crop share', means: 'a lease where the landlord receives part of the crop and costs' },
      { term: 'flexible lease', means: 'a lease with a base rent adjusted by yield or price' },
      { term: 'notice', means: 'the warning the lease or state law requires before ending a tenancy' },
    ],
    homework: {
      deed: 'Read a sample farm lease and list its five most important clauses',
      how: 'Search “[your state] university extension farm lease sample”. Read one lease. Write down the term, rent and due dates, who pays what, improvements and how it ends, with one line each.',
      link: 'https://farmdoc.illinois.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agbu304-3',
    title: 'Business structures and liability',
    minutes: 13,
    goals: [
      'Name the main business structures a farm can use',
      'Explain who is personally on the hook in each',
      'Say what can break a liability shield',
    ],
    steps: [
      {
        say: 'Farming is a risky business in a literal sense: trucks crash, animals get out, someone is hurt. The question is whose house is at stake.',
        board: {
          title: 'AGBU 304 · Lesson 3: Business Structures',
          lines: [
            'Sole proprietorship, partnership, LLC, corporation',
            'Personal liability: who can be sued for what',
            'What can undo the shield',
          ],
        },
      },
      {
        say: 'A farm picks a legal structure the way a person picks a coat. The right one depends on the weather you expect.',
        board: {
          title: 'The main structures',
          lines: [
            'Sole proprietorship: one owner; the default if you just start',
            'General partnership: two or more owners share everything',
            'LLC: owners (members) are shielded from business debts',
            'Corporation: a separate legal person owned by shareholders',
          ],
        },
      },
      { say: 'The default is the sole proprietorship. You start farming alone and file nothing special. Business and owner are legally the same person.' },
      { say: 'That means a debt or lawsuit against the farm can reach what you own personally: your house, your savings, your truck.' },
      { say: 'A general partnership is the same, with partners. Each is personally liable for its debts, even one a partner took on alone.' },
      {
        check: {
          ask: 'Two brothers farm as a general partnership. One signs a $100,000 equipment note without telling the other. Who can the lender pursue?',
          replies: ['Only the brother who signed', 'Only the partnership’s equipment', 'Either brother, and the partnership', 'Neither, because one did not agree'],
          right: 2,
          why: 'In a general partnership each partner can bind the business, and each is personally liable for its debts. That is the main reason many farms choose something else.',
        },
      },
      { say: 'An LLC, a limited liability company, is formed by filing with the state. Its owners are called members.' },
      {
        say: 'In general, the LLC’s debts and lawsuits reach the LLC’s assets, not the members’ personal ones. That is the shield.',
        board: {
          title: 'Who is on the hook?',
          lines: [
            'Sole proprietor: owner’s own assets',
            'General partner: each partner’s own assets',
            'LLC member: the LLC’s assets, not his own (generally)',
            'Shareholder: the corporation’s assets, not his own (generally)',
          ],
        },
      },
      { say: 'A corporation works much the same way. It is its own legal person with shareholders, and has more formal rules: a board, meetings, records.' },
      { say: 'Some states restrict corporations that own farmland. Check yours before you form one.' },
      { say: 'Tax is a separate question. An LLC is usually a pass-through: profit lands on the owners’ own returns. Ask a tax professional.' },
      {
        lab: {
          title: 'The hay truck',
          at: 0,
          intro: 'Come to the demonstration table. A scenario is laid out here. Same accident, two different farm structures. See who pays.',
          steps: [
            {
              do: 'Read the scenario',
              see: 'An employee of Jordan’s farm backs a loaded hay truck into a visitor’s car and a shed. A court awards $400,000. For today, assume there is no insurance (real farms carry it).',
            },
            {
              do: 'Count Jordan’s assets',
              see: 'The farm’s equipment and crop are worth $150,000. Jordan’s own house and savings are worth $300,000.',
            },
            {
              do: 'Run it as a sole proprietorship',
              ask: 'Jordan farms as a sole proprietor. What can the visitor’s lawyer reach?',
              replies: ['Only the $150,000 of farm assets', 'The farm assets and, past that, Jordan’s own savings and house', 'Nothing, because an employee drove'],
              right: 1,
              why: 'A sole proprietor is the business. An employer is generally responsible for what an employee does at work, so the judgment can reach his personal assets too.',
            },
            {
              do: 'Run it as a properly run LLC',
              ask: 'Now the farm is an LLC with Jordan as the member. What can the lawyer reach?',
              replies: ['The LLC’s assets, but not Jordan’s house', 'Jordan’s house, and not the LLC', 'Both, in every case'],
              right: 0,
              why: 'The LLC is liable, so its $150,000 is at risk. The shield generally keeps Jordan’s personal assets out of it, unless he did something to lose the protection.',
            },
            {
              do: 'Read the bank note',
              see: 'The LLC’s bank loan reads: “personally guaranteed by Jordan.” The bank can pursue him personally for that loan, shield or not. Lenders often ask for it.',
            },
            {
              do: 'Ask what could break the shield',
              ask: 'What most often lets a court reach an owner’s own assets in an LLC?',
              replies: ['Having employees', 'Mixing personal and business money and ignoring the LLC’s formalities', 'Paying the annual state fee on time'],
              right: 1,
              why: 'Courts can “pierce the veil” when the owner treats the LLC as his own pocket: no separate bank account, no records. Also, you are always liable for your own negligence.',
            },
          ],
          record: 'In your own words: what keeps an LLC’s shield strong?',
          after: 'The shield is real, but it is earned: a separate account, clean records, and insurance on top.',
        },
      },
      { say: 'The shield has limits. You are always liable for your own wrongs, and a lender may ask you to guarantee its loan yourself.' },
      {
        say: 'Keep a short list in your head for any structure you pick.',
        board: {
          title: 'Keeping a liability shield strong',
          lines: [
            'A separate bank account and records for the business',
            'Sign contracts in the business’s name',
            'Follow the state’s annual filing and fees',
            'Carry liability insurance anyway',
            'Remember: you are liable for your OWN negligence',
          ],
        },
      },
      {
        check: {
          ask: 'Jordan forms an LLC for the farm. Does he still need liability insurance?',
          replies: ['No, the LLC replaces insurance', 'Yes. Insurance pays claims, and covers situations the shield does not', 'Only if he has employees', 'Only for the house'],
          right: 1,
          why: 'An LLC limits who is liable, not whether a claim is made. Insurance pays the claim, and covers cases where the shield may not apply, like your own negligence.',
        },
      },
      {
        solve: {
          title: 'How much would Jordan lose personally?',
          prompt: 'A $400,000 judgment lands on a sole proprietor whose farm assets are worth $150,000 and whose personal assets are worth $300,000. There is no insurance. After the farm’s assets are used up, how much of his personal assets is needed?',
          answer: 250000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The farm’s assets pay first. The rest comes from personal assets.',
            '400,000 − 150,000.',
          ],
          solution: 'Judgment 400,000 − farm assets 150,000 = $250,000 still owed. It comes out of his personal assets, leaving about $50,000 of the $300,000. As a properly run LLC, his personal assets would generally stay out of it.',
          after: 'Two structures, one accident, and $250,000 of difference. That is why this choice matters.',
        },
      },
      { note: { prompt: 'In your own words: two siblings will farm together. Which structure would you suggest, and why?', example: 'I would suggest ... because ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'A sole proprietorship and a general partnership put the owners’ personal assets at risk.',
      'An LLC or corporation generally limits liability to the business’s assets.',
      'A shield weakens if money is mixed, records are ignored, or you guarantee a debt; you are always liable for your own negligence.',
      'Liability insurance is still needed, and tax treatment is a separate question for a tax professional.',
    ],
    words: [
      { term: 'sole proprietorship', means: 'a business owned by one person, legally the same as the owner' },
      { term: 'general partnership', means: 'a business of two or more owners who share its debts personally' },
      { term: 'LLC', means: 'limited liability company: a business whose owners are shielded from its debts' },
      { term: 'liability', means: 'legal responsibility for a debt or harm' },
      { term: 'personal guarantee', means: 'a promise by an owner to pay the business’s loan' },
      { term: 'pass-through', means: 'taxed on the owners’ returns, not as a separate business' },
    ],
    homework: {
      deed: 'Look up what it takes to form an LLC in your state',
      how: 'Find your state’s secretary of state website. Look up the LLC filing fee and the annual report or fee. Write down both and one thing you would still need, such as a separate bank account.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agbu304-4',
    title: 'Estate planning, zoning and regulations',
    minutes: 14,
    goals: [
      'List the main parts of an estate plan for a farm',
      'Explain probate, a trust and how land is split without a plan',
      'Say what zoning, right-to-farm laws and key farm rules do',
    ],
    steps: [
      {
        say: 'Last lesson. These are the things people leave for later. A farm without a plan can be lost to the very people it was meant to go to.',
        board: {
          title: 'AGBU 304 · Lesson 4: Estates, Zoning, Rules',
          lines: [
            'The estate planning toolkit',
            'What happens without a plan, and taxes',
            'Zoning, right-to-farm, and the rules a farm meets',
          ],
        },
      },
      { say: 'Estate planning answers three questions: who gets what, who decides for you if you cannot, and how to keep a farm in one piece and in business.' },
      {
        say: 'Here is the toolkit. A good plan uses several of these together.',
        board: {
          title: 'The estate toolkit',
          lines: [
            'Will: says who gets what; goes through probate',
            'Trust: holds property; can pass it without probate',
            'Power of attorney: someone to handle money if you cannot',
            'Health care directive: your medical wishes',
            'Beneficiary forms: insurance and retirement accounts',
          ],
        },
      },
      { say: 'With no will, state law decides, in a formula for spouse and children. That is called intestacy. The farm is not matched to who farms it.' },
      { say: 'Probate is the court process that proves a will and settles an estate. It can be slow, and it is public.' },
      { say: 'A living trust, set up while you are alive, can hold the farm and pass it on without probate.' },
      { say: 'A trust only works if land is actually put into it by a new deed. A trust never funded is a nice document that does nothing.' },
      {
        check: {
          ask: 'A farmer dies with no will. She has four children, and only one farms. What usually happens?',
          replies: ['The farming child gets the farm automatically', 'State law splits it, and all four may co-own the land', 'The county takes the land', 'The farm passes to the oldest child'],
          right: 1,
          why: 'Without a plan, state law divides the estate by formula. Co-owners can disagree, and in many states any one of them can ask a court to force a sale.',
        },
      },
      { say: 'That forced sale, called partition, is a known way family farms vanish. The fix is a plan that says who gets the land, and on what terms.' },
      { say: 'In AGBU 301 you saw that fair is not always equal. The legal point: that happens only if a will or trust says so. State law will not.' },
      {
        solve: {
          title: 'What a forced sale costs',
          prompt: 'A widowed farmer dies with no will. State law splits her estate equally among her four children, so they co-own the $1,200,000 farm. One child asks a court to force a sale. Costs of sale and legal fees take 10 percent of the price. If it sells for $1,200,000, how much does each child receive?',
          answer: 270000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Take the costs out first: 10 percent of 1,200,000.',
            '1,200,000 − 120,000 = 1,080,000 is left to split.',
            'Divide 1,080,000 by the four children.',
          ],
          solution: 'Costs = 10% × 1,200,000 = 120,000. Left to split = 1,200,000 − 120,000 = 1,080,000. Each of four children gets 1,080,000 ÷ 4 = $270,000.',
          after: 'Each co-owner lost $30,000, and the farm is gone. A plan made while she lived could have prevented both.',
        },
      },
      {
        say: 'Two words on tax, and both are for a professional to confirm for your year.',
        board: {
          title: 'Tax notes (check current law)',
          lines: [
            'Federal estate tax: only above a large exemption per person',
            'The exemption is millions of dollars and Congress changes it',
            'Some states add their own estate or inheritance tax',
            'Inherited land: basis usually resets to value at death',
            'Land given in life keeps the giver’s basis',
          ],
        },
      },
      { say: 'Basis is roughly what you paid, used to figure gain on a sale. A reset at death can save heirs tax. A gift in life may not. Ask an advisor first.' },
      {
        say: 'Now what the neighbors and counties say about your land.',
        board: {
          title: 'Zoning and right-to-farm',
          lines: [
            'Zoning: the county decides what land may be used for',
            'Agricultural zones, setbacks, rules for livestock buildings',
            'Right-to-farm laws: every state has one',
            'They shield a farm run properly from nuisance suits',
            'They do not protect careless operation',
          ],
        },
      },
      {
        check: {
          ask: 'A new subdivision goes up beside a 30-year-old dairy. A new neighbor sues over the smell of normal operations. Which law might help the dairy?',
          replies: ['A zoning variance', 'The state’s right-to-farm law', 'A water right', 'A conservation easement'],
          right: 1,
          why: 'Right-to-farm laws protect existing, properly run farms from nuisance claims by people who moved in later. They do not cover violations or careless operation.',
        },
      },
      { say: 'Farms meet rules from many sides: water permits, pesticide labels, labor rules for hired workers, and seasonal foreign worker programs.' },
      {
        lab: {
          title: 'The farm’s paper trail',
          at: 0,
          intro: 'Come to the demonstration table. Four folders are open here, one per question. Let’s see which paper answers which.',
          steps: [
            {
              do: 'Open the folder marked “hospital”',
              ask: 'The farmer is in the hospital and cannot sign anything. Which document lets someone else pay the bills?',
              replies: ['A will', 'A power of attorney', 'A deed'],
              right: 1,
              why: 'A power of attorney names someone to act for you while you are living. A will only matters after death.',
            },
            {
              do: 'Open the folder marked “passing it on”',
              ask: 'Which tool can move the farm to heirs without going through probate?',
              replies: ['A properly funded living trust', 'A verbal promise', 'A lease'],
              right: 0,
              why: 'Property held in a trust passes under its terms, not through the probate court. The land must actually be deeded into the trust.',
            },
            {
              do: 'Open the folder marked “new barn”',
              ask: 'A farmer wants to build a large livestock barn near a road. Who should he ask first?',
              replies: ['The county zoning office', 'His seed dealer', 'The neighbors’ lawyers'],
              right: 0,
              why: 'Zoning decides what may be built where, and large livestock barns also have setbacks and sometimes state permits. Ask before you pour concrete.',
            },
            {
              do: 'Read a pesticide label',
              see: 'Near the top: “It is a violation of Federal law to use this product in a manner inconsistent with its labeling.” The label is the law, and some products need a license.',
            },
          ],
          record: 'In your own words: which of these four folders would your family farm, or a farm you know, be least ready for?',
          after: 'None of this is exciting, and all of it is cheaper before there is a problem than after.',
        },
      },
      {
        code: {
          title: 'A first-steps note',
          kind: 'write',
          prompt: 'A farmer says, “I’m 62 and have done no planning. Where do I start?” Write 3 to 5 sentences of advice that name at least a will or trust, a power of attorney, and a lawyer.',
          starter: 'Start by thinking about it.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'About 35 to 130 words', words: [35, 130] },
            { name: 'Mentions a will or a trust', uses: '\\b(a|your|the|last|his|her|their|my) will\\b|\\b(wills|a trust|the trust|living trust|revocable trust)\\b', flags: 'i' },
            { name: 'Mentions a power of attorney', uses: 'power of attorney', flags: 'i' },
            { name: 'Mentions a lawyer or an attorney', uses: '\\b(lawyers?|(?<!of )attorneys?)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a lawyer who knows farm and estate law in your state.',
            'Name the documents: a will or living trust, and a power of attorney for money if you cannot act.',
            'End with one more step, such as checking the beneficiary forms or talking to the family.',
          ],
          solution: 'Start by hiring a lawyer who knows farm and estate law in your state. Ask for a will or a living trust that says who gets the land, and a power of attorney so someone can handle your money if you cannot. Then check the beneficiary forms on your insurance and accounts. Finally, talk with your family about the plan before anything happens.',
          review: 'The answer should be practical: a lawyer first, then the main documents (will or trust, power of attorney), and one more step. It should not give tax or legal conclusions as certain.',
          after: 'That is a real first conversation. A farmer who gets this far is ahead of most.',
        },
      },
      {
        explain: {
          ask: 'Explain why a farm family should plan before something happens, not after.',
          look: ['plan', 'split', 'probate', 'family'],
          model: 'Without a plan, state law divides the land, heirs may co-own it and fight, and probate takes time. A plan says who decides and who gets what.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An estate plan uses a will or trust, a power of attorney, a health care directive and correct beneficiary forms.',
      'Without a plan, state law splits the land among heirs, who may co-own it and can force a sale.',
      'Estate and inheritance taxes and basis rules change; confirm them with a professional.',
      'Zoning limits land use, right-to-farm laws protect properly run farms, and farms follow water, pesticide and labor rules.',
    ],
    words: [
      { term: 'probate', means: 'the court process that proves a will and settles an estate' },
      { term: 'living trust', means: 'a trust made in life that holds property and can avoid probate' },
      { term: 'power of attorney', means: 'a paper naming someone to act for you while you live' },
      { term: 'intestacy', means: 'dying without a will, so state law divides the estate' },
      { term: 'partition', means: 'a court-ordered sale or split of jointly owned land' },
      { term: 'zoning', means: 'local rules on what land may be used for' },
      { term: 'right-to-farm law', means: 'a state law shielding properly run farms from nuisance suits' },
    ],
    homework: {
      deed: 'Check who is named beneficiary on your own accounts',
      how: 'Log in to any bank, retirement or insurance account you have and find the beneficiary. Write down who it is on a page titled “if something happens,” with where your important papers are.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A farmer owns the surface of a field, but another company holds the oil and gas beneath it. What does this show?',
    replies: ['Land ownership is a bundle of rights that can be split', 'The farmer’s deed is invalid', 'The company owns the whole farm', 'Minerals always belong to the county'],
    right: 0,
    why: 'Surface and mineral rights can be owned separately. That is why a buyer reads the deed for reservations.',
  },
  {
    ask: 'A neighbor’s land has no road access. Her only way out crosses your property, and was used for decades with your knowledge. What might a court recognize?',
    replies: ['A conservation easement', 'An easement by necessity or by long use', 'A new fee simple title', 'A lien on your land'],
    right: 1,
    why: 'Courts can recognize an easement by necessity for a landlocked parcel, or one by long open use. Exact rules vary by state.',
  },
  {
    ask: 'Three water rights share a western stream, dated 1900, 1950 and 1990. The stream runs short. Under prior appropriation, which is cut off first?',
    replies: ['The 1900 right', 'The 1950 right', 'All equally', 'The 1990 right'],
    right: 3,
    why: 'First in time, first in right. The newest, or junior, right is cut off first, and the oldest is served first.',
  },
  {
    ask: 'A landlord takes one third of a crop and pays one third of $300 of inputs. Yield is 180 bushels and the price is $5.00. What is his net per acre?',
    replies: ['$200', '$300', '$100', '$400'],
    right: 0,
    why: 'Revenue = 180 × 5 = $900. His third is $300. His third of the inputs is $100. Net = $300 − $100 = $200.',
  },
  {
    ask: 'Which lease puts the most price and yield risk on the tenant?',
    replies: ['Crop share', 'Flexible lease', 'Fixed cash rent', 'They are all equal'],
    right: 2,
    why: 'A fixed cash rent is owed in full regardless of the crop. Share and flexible leases move with the crop or the price.',
  },
  {
    ask: 'A farm lease says it runs from year to year but says nothing about ending it. What is the sensible step?',
    replies: ['Do nothing', 'Look up the state’s notice rules and write a date into the lease', 'Assume the lease ends at harvest', 'Stop paying rent'],
    right: 1,
    why: 'Many states set a default notice date for farm tenancies. Missing it can renew the lease. Writing the date in removes the guesswork.',
  },
  {
    ask: 'A sole proprietor farm loses a lawsuit for more than the farm is worth. Who can be reached for the shortfall?',
    replies: ['No one', 'The proprietor’s personal assets', 'The state', 'Only the farm’s insurer, never the owner'],
    right: 1,
    why: 'A sole proprietor and the farm are legally the same, so the judgment can reach the owner’s personal assets, such as a house or savings.',
  },
  {
    ask: 'Which action most threatens the liability shield of a farm LLC?',
    replies: ['Buying liability insurance', 'Filing the annual state report', 'Paying personal bills from the LLC’s account', 'Having a written operating agreement'],
    right: 2,
    why: 'Mixing personal and business money lets a court treat them as one. The other three actions are the kind that keep the shield strong.',
  },
  {
    ask: 'A widow dies with a living trust that holds the farm, funded by a deed. How does the farm pass to her heirs?',
    replies: ['Only through probate', 'By state formula', 'Under the trust’s terms, generally without probate', 'It is sold at auction'],
    right: 2,
    why: 'Property in a funded trust passes by the trust’s terms. That is why the land must actually be deeded into it.',
  },
  {
    ask: 'A county has a growing town beside a long-running hog farm that is operated properly. A new neighbor sues over odor. What law may protect the farm?',
    replies: ['The state’s right-to-farm law', 'Prior appropriation', 'A prescriptive easement', 'A power of attorney'],
    right: 0,
    why: 'Right-to-farm laws protect existing, properly run operations from nuisance suits by later neighbors. They do not shield careless or illegal operation.',
  },
];
