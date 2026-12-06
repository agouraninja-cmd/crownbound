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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agbu304-5',
    title: 'Reading a deed and its legal description',
    minutes: 13,
    goals: [
      'Read a Public Land Survey description and work out its acres',
      'Find the exceptions, reservations and easements in a deed',
      'Catch the mistakes buyers really make before closing',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft. Unit one gave you the ideas. This unit puts real papers in your hands until you can read them alone.',
        board: {
          title: 'AGBU 304 · Lesson 5: Deeds and Descriptions',
          lines: [
            'The legal description: where the land really is',
            'Sections, quarters and acres',
            'Exceptions, reservations and “subject to”',
            'The mistakes buyers really make',
          ],
        },
      },
      { say: 'Every deed carries a legal description. The street address and the fence line are not the boundary. The description is.' },
      {
        say: 'In most of the Midwest and West, land is described by the Public Land Survey System, laid out in square miles.',
        board: {
          title: 'The Public Land Survey System',
          lines: [
            'Township: 6 miles by 6 miles = 36 sections',
            'Section: 1 mile square = 640 acres',
            'Quarter section = 160 acres',
            'Quarter of a quarter = 40 acres',
            'Read a description from the END backward',
          ],
        },
      },
      { say: 'Read “the NE¼ of the SW¼ of Section 12” from the end: find section 12, then its southwest quarter, then that quarter’s northeast quarter. 40 acres.' },
      { say: 'In the original colonies and some other states, Texas among them, deeds often use metes and bounds: a walk round the edge by bearing and distance.' },
      { say: 'Metes and bounds needs care. One wrong bearing and the walk does not close. A surveyor checks that it ends where it began.' },
      {
        check: {
          ask: 'A description reads “the S½ of the NW¼ of Section 8.” How many acres is that, by the survey’s standard numbers?',
          replies: ['40', '80', '160', '320'],
          right: 1,
          why: 'The NW quarter is 160 acres and its south half is 80. Real sections are not always perfect, so a deed or survey may give a slightly different figure.',
        },
      },
      {
        solve: {
          title: 'Acres in a description',
          prompt: 'A deed conveys “the N½ of the NE¼ and the SE¼ of the NE¼ of Section 21.” By the standard survey numbers (a section is 640 acres), how many acres is that?',
          answer: 120,
          tolerance: 0,
          unit: 'acres',
          hints: [
            'The NE¼ of a section is 160 acres.',
            'The north half of it is 80 acres; its SE quarter is 40.',
            'Add the two pieces: 80 + 40.',
          ],
          solution: 'NE¼ = 640 ÷ 4 = 160 acres. N½ of it = 80. SE¼ of it = 40. Total = 80 + 40 = 120 acres.',
          after: 'Three quarters of a quarter section. Draw it in a square and you will never mix them up.',
        },
      },
      {
        say: 'Now read the rest of the deed. Beyond the description, look for what the seller kept back or what comes with the land.',
        board: {
          title: 'What else a deed can carry',
          lines: [
            'Grantor (seller) and grantee (buyer)',
            'Warranty deed or quitclaim deed',
            'Exceptions and reservations: land or minerals kept back',
            '“Subject to” easements, leases and covenants',
            'Recording stamp: book and page, or document number',
          ],
        },
      },
      { say: 'A warranty deed promises good title. A quitclaim passes only whatever the seller had, which may be nothing.' },
      { say: 'Families often use quitclaims among themselves, say to move land from a parent to a child. With a stranger, they are a warning sign.' },
      {
        check: {
          ask: 'A stranger selling you a farm offers only a quitclaim deed. What is the main risk?',
          replies: ['None; all deeds are the same', 'The seller makes no promise the title is good', 'It cannot be recorded', 'The land must be resurveyed'],
          right: 1,
          why: 'A quitclaim gives no warranty at all. Buying from a stranger, buyers usually insist on a warranty deed and title insurance.',
        },
      },
      {
        lab: {
          title: 'The deed on the table',
          at: 0,
          intro: 'Come to the demonstration table. Here is a copy of a recorded farm deed with a plat beside it. Read it the way a title examiner would.',
          steps: [
            {
              do: 'Read the description',
              see: '“The SW¼ of Section 22, Township 84 North, Range 25 West, EXCEPT a tract of 2.5 acres in the NW corner thereof.” The plat shows a farmhouse in that corner.',
            },
            {
              do: 'Work out the acres',
              ask: 'Leaving aside small survey errors, how many acres does the buyer get?',
              replies: ['160', '157.5', '162.5'],
              right: 1,
              why: 'The SW¼ is 160 acres, but the exception keeps back 2.5 acres, so 157.5 acres pass. Exceptions are easy to miss and they shrink what you bought.',
            },
            {
              do: 'Read the reservation',
              see: '“Grantor reserves one-half of all oil, gas and other minerals.” Half the mineral rights stay with the seller and, later, the seller’s heirs.',
            },
            {
              do: 'Read the last paragraph',
              ask: 'It says “subject to an easement of record to Midland Power.” What should the buyer do?',
              replies: ['Ignore it; it is old', 'Pull the recorded easement and read its width and terms', 'Take down the power line'],
              right: 1,
              why: 'An easement of record binds the buyer. Read it: how wide it is, what the company may do there, and whether it may add more lines.',
            },
          ],
          record: 'In your own words: which line of this deed would most change what you would pay for the farm, and why?',
          after: 'Title examiners do this all day. The words after “EXCEPT” and “subject to” are where the surprises live.',
        },
      },
      {
        say: 'Now the mistakes people really make. I collected these from farm sales that went wrong.',
        board: {
          title: 'Mistakes on the way to closing',
          lines: [
            'Trusting the fence line instead of the survey',
            'Missing an exception or a mineral reservation',
            'Not reading a recorded easement’s actual terms',
            'Assuming an unrecorded use (a lane, a well) is nothing',
            'Forgetting a tenant’s lease on the land',
          ],
        },
      },
      { say: 'An old fence can sit yards off the true line. In some states long acceptance of a fence can even move the legal line. A survey settles it.' },
      { say: 'Check your own work as a pro does: sketch the description on graph paper, add the acres, and compare the deed, the tax record and the survey.' },
      {
        explain: {
          ask: 'Explain why the legal description, not the fence or the address, decides what land a deed passes.',
          look: ['description', 'survey', 'boundary', 'deed'],
          model: 'A deed passes exactly the land its legal description names. Fences and addresses can be wrong or move; a survey tied to the description shows the true boundary.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A section is 640 acres; read a survey description from the end backward, quarter by quarter.',
      'Metes and bounds walks the edge by bearing and distance, and must close where it began.',
      'Exceptions, reservations and “subject to” lines can shrink or burden what you buy.',
      'Check acres three ways: the deed, the tax record and the survey.',
    ],
    words: [
      { term: 'legal description', means: 'the exact words in a deed that say which land it covers' },
      { term: 'Public Land Survey System', means: 'the U.S. grid of townships and one-mile sections' },
      { term: 'section', means: 'one square mile of land, 640 acres' },
      { term: 'metes and bounds', means: 'a description that walks the boundary by bearing and distance' },
      { term: 'warranty deed', means: 'a deed in which the seller promises good title' },
      { term: 'quitclaim deed', means: 'a deed passing whatever the seller has, with no promise' },
      { term: 'reservation', means: 'a right the seller keeps back in a deed, such as minerals' },
    ],
    homework: {
      deed: 'Read and sketch the legal description of one real parcel',
      how: '1. Open your county’s parcel viewer or recorder site; many show deeds free or for a small fee. 2. Copy one parcel’s legal description exactly. 3. Sketch it on graph paper and work out the acres. 4. Compare with the acres on the tax record and note any exception, reservation or easement.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agbu304-6',
    title: 'Lease math and the clauses that cause fights',
    minutes: 14,
    goals: [
      'Work out a flexible cash rent from yield and price',
      'Explain why notice to end a lease must be on time and in writing',
      'Write a lease clause that heads off a common fight',
    ],
    steps: [
      {
        say: 'In lesson two you met the three kinds of lease. Today you work the numbers and write a clause yourself.',
        board: {
          title: 'AGBU 304 · Lesson 6: Lease Practice',
          lines: [
            'Flexible cash rent, worked through',
            'Notice to end a lease: dates matter',
            'Clauses that start fights, and how to write them',
          ],
        },
      },
      {
        say: 'A flexible lease starts with a base rent, then adds a bonus when the year goes well. Here is a common kind.',
        board: {
          title: 'A flexible cash rent',
          lines: [
            'Base rent: $220 per acre',
            'Bonus: 25% of gross revenue above $900 per acre',
            'Gross revenue = actual yield × harvest price',
            'Paid: base in March, bonus after harvest',
          ],
        },
      },
      { say: 'Worked example. Yield 220 bushels, price $4.60. Gross is $1,012. That is $112 above $900, and 25 percent of $112 is $28.' },
      { say: 'So the rent is $220 plus $28, which is $248 an acre. In a bad year the tenant pays only the $220 base.' },
      {
        solve: {
          title: 'Your turn: the flexible rent',
          prompt: 'Same lease: base $220 an acre plus 25% of gross revenue above $900 an acre. This year the field yields 205 bushels and corn sells for $5.00. What is the rent per acre?',
          answer: 246.25,
          tolerance: 0.01,
          unit: 'dollars per acre',
          hints: [
            'Gross revenue is 205 × $5.00.',
            'Gross is $1,025, which is $125 above $900.',
            '25% of $125 is $31.25; add it to the base.',
          ],
          solution: 'Gross = 205 × 5.00 = $1,025. Above $900: $125. Bonus = 0.25 × 125 = $31.25. Rent = 220 + 31.25 = $246.25 per acre.',
          after: 'Right. The tenant shares a good year without being crushed by a bad one.',
        },
      },
      {
        solve: {
          title: 'One more on your own',
          prompt: 'Another lease: base $200 an acre plus 30% of gross revenue above $850 an acre, on 120 acres. Yield is 190 bushels at $4.50. What is the total rent for the whole farm?',
          answer: 24180,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Gross per acre is 190 × $4.50 = $855.',
            'Only $5 is above $850, so the bonus is 30% of $5 = $1.50 an acre.',
            'Rent is $201.50 an acre; multiply by 120 acres.',
          ],
          solution: 'Gross = 190 × 4.50 = $855. Above $850: $5. Bonus = 0.30 × 5 = $1.50. Rent = $201.50 an acre × 120 acres = $24,180.',
          after: 'A thin bonus in an ordinary year. Always run the per-acre figure first, then the whole farm.',
        },
      },
      {
        check: {
          ask: 'Under a flexible lease, what must both sides agree on in writing before the season?',
          replies: ['Which price and which yield count, and how each is proved', 'The tenant’s favorite seed brand', 'The landlord’s income tax rate', 'Nothing; it works itself out'],
          right: 0,
          why: 'Which price (a date and an elevator, or the tenant’s sales) and which yield (scale tickets, insurance records) must be set in advance, or every bonus turns into an argument.',
        },
      },
      { say: 'Check your math the way the tenant’s banker will: redo the bonus from the scale tickets and the price source the lease names.' },
      {
        say: 'Now ending a lease. Many farm leases roll over year to year. Ending one takes notice, on time and in the form the law wants.',
        board: {
          title: 'Ending a year-to-year farm lease',
          lines: [
            'Many states set a notice deadline by statute',
            'Example: Iowa — written notice by September 1',
            'The lease then ends the following March 1',
            'Miss the date and it usually runs another year',
            'Check your state, and keep proof of delivery',
          ],
        },
      },
      { say: 'Why so strict? A tenant has to plan fertilizer, seed and machinery for next year. A late surprise could ruin him, so the law protects that planning.' },
      { say: 'The usual mistake is a text or a handshake in October. In a state with a September deadline, that tenant may farm the land another year.' },
      {
        check: {
          ask: 'In a state with a September 1 notice rule, a landlord mails notice on September 20 to end a year-to-year lease. What usually happens?',
          replies: ['The lease ends next March 1 anyway', 'The lease likely continues another full year', 'The tenant must leave at once', 'The lease turns into a share lease'],
          right: 1,
          why: 'Late notice usually fails, so the lease rolls over for another year. Courts tend to read these deadlines strictly.',
        },
      },
      {
        say: 'Last, the clauses that cause the most fights. Each is cheap to write and expensive to leave out.',
        board: {
          title: 'Clauses that prevent fights',
          lines: [
            'Improvements: lime, tile, fences — credit if the lease ends',
            'Conservation: keep waterways, limit tillage on slopes',
            'Government payments: who signs up, who gets what',
            'Hunting and access: who may enter, and when',
            'Default: what happens if rent is late',
          ],
        },
      },
      { say: 'Lime is the classic case. A tenant spreads lime that pays back over years, then loses the lease. A clause can repay the unused part.' },
      { say: 'A good lease also says how a dispute is settled first: talk, then mediation. Many states run agricultural mediation programs for exactly this.' },
      { say: 'Pros keep a one-page summary at the front of every lease: dates, rent, payment days, the notice date. Most fights start with a forgotten date.' },
      {
        code: {
          title: 'Write a lime-credit clause',
          kind: 'write',
          prompt: 'Rewrite the starter as a lease clause of 40–90 words saying how the tenant is repaid for lime if the lease ends early: who pays, over how many years the lime is spread, and how the unused part is figured.',
          starter: 'If the tenant puts lime on, the landlord will maybe pay some back.',
          tests: [
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Names the landlord and the tenant', uses: 'landlord[\\s\\S]*tenant|tenant[\\s\\S]*landlord', flags: 'i' },
            { name: 'Says over how many years', uses: '\\b(\\d+|two|three|four|five|six)\\s+years?\\b', flags: 'i' },
            { name: 'Ties it to the cost or receipts', uses: 'cost|receipt|invoice', flags: 'i' },
            { name: 'Firm words, not “maybe”', lacks: '\\bmaybe\\b', flags: 'i' },
          ],
          hints: [
            'Start with what is counted: the cost of lime, shown by receipts.',
            'Say how many years it is spread over, and that the landlord repays the years still unused if the lease ends early.',
          ],
          solution: 'Lime credit. The cost of agricultural lime applied by the Tenant, shown by receipts, shall be spread evenly over four years starting with the year it is applied. If this lease ends before the four years are complete, for any reason other than the Tenant’s default, the Landlord shall repay the Tenant the unused part, figured as the cost times the full years remaining, divided by four, within 60 days of the lease ending.',
          review: 'Look for a clause a stranger could apply: who pays whom, what cost is counted, over how many years, and by when the money is paid.',
          after: 'That clause has saved more friendships than any handshake. Write it once, and both sides know where they stand.',
        },
      },
      { note: { prompt: 'In your own words: which clause would you most want as the tenant, and which as the landlord?', example: 'As the tenant I would want ... because ... As the landlord I would want ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'A flexible rent is base plus a share of gross revenue above a trigger; settle the price and yield sources in writing.',
      'Many states set a written notice deadline to end a year-to-year lease; miss it and the lease usually runs another year.',
      'Improvements, conservation, government payments, access and default are the clauses that prevent most fights.',
      'Keep a one-page summary of every lease with all its dates.',
    ],
    words: [
      { term: 'flexible cash rent', means: 'a base rent plus a bonus tied to yield, price or revenue' },
      { term: 'gross revenue', means: 'yield times price, before any costs are taken out' },
      { term: 'year-to-year lease', means: 'a lease that renews each year until properly ended' },
      { term: 'notice of termination', means: 'the written notice that ends a lease, by a set date' },
      { term: 'improvement credit', means: 'repayment to a tenant for the unused value of an improvement' },
      { term: 'mediation', means: 'a neutral person helping two sides settle a dispute' },
    ],
    homework: {
      deed: 'Find your state’s rule for ending a farm lease and write a lease summary',
      how: '1. Search “[your state] farm lease termination notice” on an extension or ag law site. 2. Write the rule in one sentence: the deadline, the form, the end date. 3. On one page, make a lease summary sheet for a sample lease: parties, acres, rent, payment dates, notice date. Keep it in your notes.',
      link: 'https://nationalaglawcenter.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agbu304-7',
    title: 'Choosing a structure: cases and common traps',
    minutes: 13,
    goals: [
      'Suggest a structure for four different farms',
      'Explain how a personal guarantee gets around an LLC',
      'List the yearly habits that keep a liability shield strong',
    ],
    steps: [
      {
        say: 'Lesson three named the structures. Today you choose for real farms, and catch the traps that hollow out the protection.',
        board: {
          title: 'AGBU 304 · Lesson 7: Structures in Practice',
          lines: [
            'Four farms, four choices',
            'The personal guarantee trap',
            'Keeping the shield strong, year after year',
          ],
        },
      },
      {
        say: 'Here are the four farms. Read each one and think who could be hurt, and what each owner has outside the farm.',
        board: {
          title: 'The four farms',
          lines: [
            'Rosa: alone, 40 acres of vegetables, sells at markets',
            'Two brothers: share machinery and grain, no papers',
            'The Lanes: family land, three heirs, one farms it',
            'Kai: a pick-your-own orchard, many visitors a year',
          ],
        },
      },
      { say: 'Rosa can start as a sole proprietor, but she sells food to the public. Insurance comes first; an LLC is a common next step.' },
      { say: 'The brothers are already a general partnership, whether they meant to be or not. Each can be personally liable for all the partnership’s debts.' },
      {
        check: {
          ask: 'Two brothers farm together and split the profits but never signed anything. What does the law usually call them?',
          replies: ['Nothing, until they file papers', 'A general partnership', 'An LLC', 'A corporation'],
          right: 1,
          why: 'Two people running a business for profit together form a general partnership by default, papers or not. That brings personal liability for each partner.',
        },
      },
      { say: 'A common plan for the Lanes is two entities: one LLC owns the land, another runs the farm and rents from it. Trouble in one does not reach the other.' },
      { say: 'Kai brings strangers onto the land, so liability insurance matters most.' },
      { say: 'Many states also have agritourism laws that limit a farm’s liability to visitors when the required warning signs are posted.' },
      {
        say: 'Now the trap lenders see most often.',
        board: {
          title: 'The personal guarantee trap',
          lines: [
            'Banks often lend to an LLC only if the owners sign too',
            'That signature is a personal guarantee',
            'For that loan, the LLC shields nothing',
            'Read every loan paper for the word “guarantee”',
          ],
        },
      },
      { say: 'People formed an LLC, then signed a guarantee, and thought their house was safe from the bank. For that debt, it was not.' },
      {
        solve: {
          title: 'What is really at risk',
          prompt: 'Mara’s farm LLC owes a bank $180,000 on a loan she personally guaranteed, and owes a seed dealer $25,000 she did not guarantee. The LLC closes with $60,000 of assets, all paid to the bank. How much could the bank still seek from Mara personally?',
          answer: 120000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The LLC’s $60,000 goes to the bank.',
            'The bank is still owed $180,000 − $60,000.',
            'The guarantee makes Mara answer for what is left; the seed dealer has no guarantee.',
          ],
          solution: 'Unpaid on the bank loan: 180,000 − 60,000 = $120,000. Her guarantee makes her personally liable for it. The seed dealer’s $25,000 stays a debt of the LLC alone, unless a court pierces the shield.',
          after: 'The LLC still kept the seed dealer off her house. It just could not do anything about the guarantee.',
        },
      },
      {
        say: 'So how do you keep the shield you do have? Do these every year.',
        board: {
          title: 'Shield check, once a year',
          lines: [
            'Separate bank account; no personal bills paid from it',
            'Contracts, leases and titles in the LLC’s name',
            'State annual report filed; registered agent current',
            'Written operating agreement, kept up to date',
            'Enough insurance for the farm’s real risks',
          ],
        },
      },
      {
        check: {
          ask: 'Which habit does the most to keep a farm LLC’s shield strong?',
          replies: ['Paying feed bills from a personal card', 'Keeping the LLC’s money in its own account and signing as the LLC', 'Letting the operating agreement lapse', 'Calling it a partnership on invoices'],
          right: 1,
          why: 'Courts look for a real separate business. Its own account, and contracts signed in its name, show that. Mixing money is how shields get pierced.',
        },
      },
      { say: 'Insurance still comes first. A structure protects your other assets; insurance pays the claim. Farm liability and umbrella policies do that work.' },
      { say: 'Taxes are a separate question. An LLC is taxed by default like a sole proprietorship or partnership, but may elect otherwise. Ask a tax pro.' },
      { say: 'Check your own choice with three questions: who could sue this farm, what do I own outside it, and what papers keep the two apart?' },
      { note: { prompt: 'Pick one of the four farms. In your own words, what structure would you suggest, and what one habit would keep it working?', example: 'For ... I would suggest ... because ... The habit that matters most is ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'People who farm together for profit without papers are usually a general partnership, with personal liability.',
      'A personal guarantee makes the owner answer for that loan, LLC or not.',
      'A shield stays strong with its own account, contracts in its name, current filings and an operating agreement.',
      'Insurance pays claims; structure protects what lies outside the business. Most farms need both.',
    ],
    words: [
      { term: 'general partnership', means: 'two or more people in business together, each personally liable' },
      { term: 'personal guarantee', means: 'an owner’s promise to repay a business’s debt personally' },
      { term: 'operating agreement', means: 'the written rules for how an LLC is run and owned' },
      { term: 'registered agent', means: 'the person or firm named to receive legal papers for a business' },
      { term: 'umbrella policy', means: 'extra liability insurance above other policies' },
      { term: 'agritourism law', means: 'a state law limiting a farm’s liability to visitors, often with posted signs' },
    ],
    homework: {
      deed: 'Write a structure memo for one of the four farms',
      how: '1. Choose Rosa, the brothers, the Lanes or Kai. 2. In half a page, say what structure you would suggest and why. 3. List the three biggest liability risks and what covers each (structure, insurance, or a habit). 4. Add one question you would ask an attorney and one you would ask an insurance agent.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agbu304-8',
    title: 'Heirs, co-owners and zoning: practice cases',
    minutes: 13,
    goals: [
      'Follow a farm’s shares through two generations without a plan',
      'Spot the estate paperwork families forget',
      'Choose between a variance, a permit and a rezoning',
    ],
    steps: [
      {
        say: 'Lesson four gave you the toolkit. Today you follow land through two generations with no plan, and then fix it.',
        board: {
          title: 'AGBU 304 · Lesson 8: Estates and Zoning in Practice',
          lines: [
            'How land splits when there is no plan',
            'Fixing the paperwork people forget',
            'Variance, permit or rezoning: which to ask for',
          ],
        },
      },
      {
        say: 'First, what heirs usually get.',
        board: {
          title: 'Heirs’ property',
          lines: [
            'Heirs usually inherit as tenants in common',
            'Each owns a share of the whole, not a piece of ground',
            'Any co-owner can usually ask a court for partition',
            'Shares split again each generation',
            'Many states have a law that slows forced sales',
          ],
        },
      },
      { say: 'Here is a 240-acre farm. A widower dies with no will, and in this example the state’s law gives it equally to his three children.' },
      { say: 'Each child holds one third of the whole 240 acres. None owns a particular field. That is the part families most often misunderstand.' },
      {
        solve: {
          title: 'Two generations later',
          prompt: 'One of those three children later dies without a will, and her share passes equally to her four children. As tenants in common, what fraction of the whole farm does each of those grandchildren own? A fraction or a decimal is fine.',
          answer: 0.083333,
          tolerance: 0.0005,
          accept: ['1/12'],
          hints: [
            'She owned one third of the whole farm.',
            'Her third is split four ways.',
            '1/3 ÷ 4 = 1/12.',
          ],
          solution: 'Her share was 1/3. Split among four children: 1/3 ÷ 4 = 1/12, about 0.083. That is worth 20 acres of value, but it is not 20 particular acres.',
          after: 'Now picture three more generations. That is how a farm ends up with forty owners who have never met.',
        },
      },
      {
        check: {
          ask: 'One grandchild wants cash and asks a court to partition the farm. Why can that hurt the family?',
          replies: ['Courts always split land evenly', 'A forced sale often brings less than market value, and the family may lose the land', 'Partition only applies to houses', 'It raises everyone’s share'],
          right: 1,
          why: 'Farmland is often hard to divide fairly, so courts may order a sale, and forced sales tend to bring low prices. The Uniform Partition of Heirs Property Act, adopted in many states, adds protections.',
        },
      },
      { say: 'The family member who farms may be renting from a dozen cousins, any of whom can force a sale. That is a poor base for a farm loan.' },
      { say: 'The fix is a plan made while everyone is alive: a trust, or an LLC that holds the land with buy-sell rules, drafted by a lawyer.' },
      {
        say: 'Even families with a plan trip over the paperwork. These are the ones I have seen.',
        board: {
          title: 'Paperwork people forget',
          lines: [
            'The trust exists, but the land was never deeded into it',
            'Beneficiary forms that still name an ex-spouse',
            'A will naming an executor who has since died',
            'No power of attorney when a parent can no longer sign',
            'Joint tenancy that skips the heirs the will named',
          ],
        },
      },
      { say: 'Joint tenancy with right of survivorship passes land to the surviving owner outside the will. That can be useful, or it can undo the whole plan.' },
      {
        check: {
          ask: 'A will leaves the farm to three children, but the land is titled in joint tenancy with survivorship with only the eldest. Usually, who gets it?',
          replies: ['All three, as the will says', 'The eldest, as the surviving joint tenant', 'The county', 'Whoever the executor picks'],
          right: 1,
          why: 'Survivorship passes the land automatically to the surviving joint owner, outside the will. Title beats the will here, which is why title must match the plan.',
        },
      },
      {
        say: 'Now zoning. When the county’s rules stand in your way, there are three different requests, and asking for the wrong one wastes months.',
        board: {
          title: 'Asking the county for a change',
          lines: [
            'Variance: relief from a rule, like a setback, for a hardship',
            'Conditional use permit: a listed use that needs approval',
            'Rezoning: changing the district itself',
            'Each usually needs notice and a public hearing',
          ],
        },
      },
      { say: 'Say you want a farm store in an agricultural district that lists it as a conditional use. You ask for a permit, not a rezoning.' },
      { say: 'A shed that must sit 20 feet closer to the road than the setback allows is a variance request. Bring a site plan and the reason.' },
      {
        check: {
          ask: 'A farmer wants to subdivide 40 acres into house lots in a district that allows only agriculture. Which request fits?',
          replies: ['A variance', 'A rezoning', 'A building permit only', 'A prescriptive easement'],
          right: 1,
          why: 'House lots are not allowed in that district at all, so the district itself would have to change. A variance only bends a rule like a setback.',
        },
      },
      { say: 'Check your own work: name the rule, the request and the board that decides. The county planning office will tell you which form fits.' },
      {
        explain: {
          ask: 'Explain why heirs’ property owned as tenants in common can lead a family to lose its land.',
          look: ['share', 'partition', 'sale', 'heirs'],
          model: 'Each heir owns a share of the whole, and shares split each generation. Any one owner can ask a court for partition, and a forced sale can sell the whole farm cheaply.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Heirs usually inherit as tenants in common: shares of the whole, not fields, splitting every generation.',
      'Any co-owner can usually seek partition, and a forced sale can cost the family the land.',
      'Check that title, trust deeds and beneficiary forms match the plan; title can override a will.',
      'A variance bends a rule, a conditional use permit allows a listed use, and a rezoning changes the district.',
    ],
    words: [
      { term: 'tenants in common', means: 'co-owners who each hold a share of the whole, passed by their own will' },
      { term: 'joint tenancy with survivorship', means: 'co-ownership where a survivor takes a deceased owner’s share' },
      { term: 'heirs’ property', means: 'land passed down without a plan, owned by many heirs' },
      { term: 'variance', means: 'permission to depart from a zoning rule because of hardship' },
      { term: 'conditional use permit', means: 'approval for a use the zoning lists as allowed with conditions' },
      { term: 'rezoning', means: 'changing the zoning district of a piece of land' },
    ],
    homework: {
      deed: 'Map how one family farm would split with no plan',
      how: '1. Use a real family you know (with their OK) or an invented one. 2. Draw a family tree for three generations. 3. Show the fraction each person would own if land passed equally with no plan. 4. Then find your county’s zoning map and write which district a farm near you is in and one use it allows only by permit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agbu304-9',
    title: 'On the job: setting a fair cash rent',
    minutes: 14,
    goals: [
      'Check a cash rent three ways: market, land value and tenant budget',
      'Use the real sources farm managers use for rents',
      'Recommend a rent to a landowner in a clear email',
    ],
    steps: [
      {
        say: 'This unit is the work as it is done today, by people who are paid for it. First case: a professional farm manager.',
        board: {
          title: 'AGBU 304 · Lesson 9: Setting a Fair Rent',
          lines: [
            'The case: a landowner asks her farm manager',
            'Three ways to check a rent',
            'The tools: NASS rents, extension surveys, a lease form',
            'Telling the client: a clear email',
          ],
        },
      },
      { say: 'Mrs. Dahl inherited 160 acres in corn country. She lives two states away and asks you, her farm manager, what rent she should charge.' },
      {
        say: 'Never trust one number. A good manager checks the rent three different ways.',
        board: {
          title: 'Three ways to check a cash rent',
          lines: [
            'Market: county average rent from surveys',
            'Value: land value × a typical local rent rate',
            'Budget: what a tenant can pay and still profit',
            'Then weigh the land’s own soil, drainage and size',
          ],
        },
      },
      { say: 'The market check starts with USDA’s National Agricultural Statistics Service. NASS publishes average cash rents by state, and by county.' },
      { say: 'Many land-grant universities publish rent surveys too, often split into high, average and low quality land. Your state extension service has them.' },
      { say: 'The value check: rent is often a few percent of land value. In recent years Corn Belt rents have often run about 2 to 3 percent. Check your area.' },
      {
        solve: {
          title: 'Rent from land value',
          prompt: 'Mrs. Dahl’s land is appraised at $11,000 an acre. Local rents have run about 2.4% of land value. What rent per acre does the value check suggest?',
          answer: 264,
          tolerance: 0,
          unit: 'dollars per acre',
          hints: [
            '2.4% is 0.024.',
            'Multiply the value per acre by 0.024.',
            '11,000 × 0.024 = ?',
          ],
          solution: '11,000 × 0.024 = $264 per acre.',
          after: 'Good. That is the landowner’s view: what her money in land should earn.',
        },
      },
      {
        solve: {
          title: 'The budget check',
          prompt: 'A tenant expects 215 bushels an acre at $4.40. His costs other than rent (seed, fertilizer, chemicals, machinery, labor, insurance) are $690 an acre, and he needs $40 an acre for his risk and management. What is the most rent he can pay per acre?',
          answer: 216,
          tolerance: 0,
          unit: 'dollars per acre',
          hints: [
            'Revenue is 215 × $4.40.',
            'Revenue is $946. Take away the costs and the $40 he needs.',
            '946 − 690 − 40 = ?',
          ],
          solution: 'Revenue = 215 × 4.40 = $946. 946 − 690 − 40 = $216 per acre.',
          after: 'That is the tenant’s view. A fair rent has to live with both views.',
        },
      },
      {
        say: 'Now set the three side by side. A spread like this is normal.',
        board: {
          title: 'Mrs. Dahl’s three checks',
          lines: [
            'County survey, good land: $255',
            'Land value: $11,000 × 2.4% = $264',
            'Tenant budget at average yields: $216',
            'Suggested: $245–255 base, plus a flexible bonus',
          ],
        },
      },
      { say: 'A fair offer here might be $245 to $255, with a flexible bonus to share a good year. That is judgment, and you explain it to her.' },
      {
        check: {
          ask: 'The three checks give $255, $264 and $216. Why might a manager not simply charge the highest?',
          replies: ['The highest is always illegal', 'A rent the tenant cannot pay in an average year risks late rent and poor care of the land', 'NASS figures are secret', 'The lowest is required by law'],
          right: 1,
          why: 'A good tenant who can pay and still profit keeps the land in good shape and stays. Squeezing the last dollar often costs more in the end.',
        },
      },
      {
        say: 'Here are the tools you would actually use.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'A spreadsheet with the three checks side by side',
            'A state extension lease form, not a blank page',
            'A lease summary sheet with every date',
            'Soil maps and productivity ratings; yield history',
          ],
        },
      },
      { say: 'Ethics matter. You work for the owner. Keep a tenant’s financial numbers private, disclose any conflict, and put every agreement in writing.' },
      { say: 'In the U.S., the ASFMRA grants the Accredited Farm Manager title, and its members follow a written code of ethics.' },
      {
        check: {
          ask: 'You manage Mrs. Dahl’s farm and your cousin wants to rent it. What should you do?',
          replies: ['Rent it to him quietly at a discount', 'Tell Mrs. Dahl about the relationship and let her decide', 'Refuse to tell her who the tenant is', 'Raise the rent to prove you are fair'],
          right: 1,
          why: 'A conflict of interest must be disclosed to the client. She may still choose him, but it is her decision to make with the facts.',
        },
      },
      { say: 'Last, tell the client. Most landowners want the answer, the reasons in a few lines, and what happens next.' },
      {
        code: {
          title: 'Email the landowner',
          kind: 'write',
          prompt: 'Write an email of 80–150 words, in at least two paragraphs, to Mrs. Dahl recommending a cash rent. Give a dollar figure, the three checks behind it, and one next step.',
          starter: 'Hi, rent should be about 250. Let me know.',
          tests: [
            { name: '80 to 150 words', words: [80, 150] },
            { name: 'At least two paragraphs', paragraphs: [2, null] },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Names the market check', uses: 'survey|NASS|county', flags: 'i' },
            { name: 'Names the land-value check', uses: 'value|apprais', flags: 'i' },
            { name: 'Names the tenant budget', uses: 'budget', flags: 'i' },
            { name: 'Gives a next step', uses: 'next step|I will|we will', flags: 'i' },
          ],
          hints: [
            'Open with the recommendation itself: the rent per acre.',
            'Then one sentence for each check, and a closing paragraph with what you will do next.',
          ],
          solution: 'Dear Mrs. Dahl,\n\nI recommend a cash rent of $250 an acre for next year, with a bonus if the crop does well. I checked it three ways. The county survey shows about $255 for good land like yours. At 2.4 percent of your $11,000 appraisal, the land-value check gives $264. A tenant budget at average yields leaves about $216, so a higher rent could strain a good tenant.\n\nAs a next step, I will draft a written lease on the state extension form and send it to you and your attorney well before the notice date.\n\nBest regards,\nJordan Reyes, Farm Manager',
          review: 'Look for the number up front, one reason per check in plain words, and a concrete next step with no jargon.',
          after: 'That is the email clients remember: the answer first, the reasons short, and a plan.',
        },
      },
      { note: { prompt: 'In your own words: what would you tell a landowner who wants the highest possible rent, whatever it does to the tenant?', example: 'I would say ... because a tenant who ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check a rent three ways: the market (NASS and extension surveys), land value times a local rate, and a tenant budget.',
      'The three will differ; a fair rent weighs them and the land’s own quality.',
      'A manager works for the owner but keeps tenants’ numbers private and discloses conflicts.',
      'Tell the client the answer first, the reasons briefly, and the next step.',
    ],
    words: [
      { term: 'farm manager', means: 'a professional who runs farmland for an owner, often for a fee' },
      { term: 'NASS', means: 'USDA’s National Agricultural Statistics Service, which publishes rents' },
      { term: 'rent-to-value', means: 'cash rent as a percent of the land’s market value' },
      { term: 'tenant budget', means: 'the most rent a tenant can pay after costs and a fair profit' },
      { term: 'conflict of interest', means: 'a personal stake that could sway a professional’s advice' },
      { term: 'Accredited Farm Manager', means: 'a professional title granted by the ASFMRA' },
    ],
    homework: {
      deed: 'Find your state or county cash rent in NASS Quick Stats',
      how: '1. Open NASS Quick Stats. 2. Choose Economics, then Expenses, then Rent, and pick your state (and county if shown). 3. Write down the latest cash rent for cropland and its year. 4. Find your state extension’s rent survey if it has one and note its figure. 5. In two lines, say why the two might differ.',
      link: 'https://quickstats.nass.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agbu304-10',
    title: 'On the job: a solar or wind lease offer',
    minutes: 14,
    goals: [
      'Name the main parts of a solar or wind lease',
      'Work out how a rent escalator grows over the years',
      'Spot the red flags and know who represents whom',
    ],
    steps: [
      {
        say: 'Today’s case comes up all over farm country now. A company wants to put solar panels on 80 acres of Ray Hollis’s cropland.',
        board: {
          title: 'AGBU 304 · Lesson 10: Energy Leases',
          lines: [
            'The case: a developer offers a solar lease',
            'The clauses that protect the farm',
            'Escalators over long terms, worked out',
            'Who represents whom',
          ],
        },
      },
      { say: 'The offer often comes as an option agreement. The company pays a small fee for a few years while it studies the site, then may lease, or walk away.' },
      {
        say: 'If the company goes ahead, the lease itself will run for decades. Here is what it usually covers.',
        board: {
          title: 'What a solar lease usually covers',
          lines: [
            'Option period and fee, then a long term (often 25+ years)',
            'Rent per acre, with an escalator each year',
            'Decommissioning: removal, and a bond to pay for it',
            'Drainage tile, fences, crop damage and roads',
            'Taxes, insurance, and the right to assign the lease',
          ],
        },
      },
      { say: 'The person who brings the offer, a land agent or landman, works for the company. Be polite, and get your own attorney before signing.' },
      {
        say: 'An escalator raises rent each year by a set percent. Over decades that compounds, so small differences matter.',
        board: {
          title: 'Escalators compound',
          lines: [
            'Year 1: $1,200 an acre',
            'Each later year: last year’s rent × 1.02',
            'Year n rent = 1,200 × 1.02^(n − 1)',
            'At 3% a year, rent about doubles in 24 years',
          ],
        },
      },
      {
        solve: {
          title: 'The escalator',
          prompt: 'The lease pays $1,200 an acre in year 1 and rises 2% each year. What is the rent per acre in year 6? Round to the nearest dollar.',
          answer: 1325,
          tolerance: 1,
          unit: 'dollars per acre',
          hints: [
            'Year 6 is five raises after year 1.',
            'Rent = 1,200 × 1.02⁵.',
            '1.02⁵ is about 1.1041; multiply by 1,200.',
          ],
          solution: 'Year 6 = 1,200 × 1.02⁵ = 1,200 × 1.10408 ≈ $1,325 per acre.',
          after: 'Right. Five small raises added about $125 an acre. Now imagine year 30.',
        },
      },
      { say: 'Decommissioning is the part farmers forget. Panels last about 25 to 30 years. Someone must pull the posts, haul it away and restore the soil.' },
      {
        check: {
          ask: 'Why does a decommissioning bond matter to the landowner?',
          replies: ['It raises the rent', 'It sets money aside so the equipment is removed even if the company fails', 'It lets the company leave early', 'It pays the property tax'],
          right: 1,
          why: 'Companies are sold, merged or go broke over 30 years. A bond, updated over time, means the money to clean up the land is there either way.',
        },
      },
      { say: 'Taxes can change. Many states tax farmland at a lower use value. Land in solar may lose that, and some states charge back past savings.' },
      { say: 'Drainage tile is the worry I hear most. A good lease makes the company map, repair and pay for any tile it damages, on and off the site.' },
      {
        say: 'Here is what made Ray uneasy about the first offer he was shown.',
        board: {
          title: 'Ray’s red flags',
          lines: [
            'No decommissioning bond, or one that never grows',
            'The company may assign the lease without notice',
            'No duty to repair tile or restore topsoil',
            'A secrecy clause so he cannot ask his neighbors',
            '“Sign by Friday” pressure',
          ],
        },
      },
      {
        check: {
          ask: 'Ray is told the offer ends Friday and he must not show it to anyone. What is his best response?',
          replies: ['Sign at once to keep the deal', 'Ask for time and have his own attorney review it', 'Refuse every energy lease forever', 'Ask the land agent to act as his lawyer'],
          right: 1,
          why: 'A 30-year contract deserves a careful read. Real offers wait for an attorney; the land agent represents the company, not Ray.',
        },
      },
      {
        lab: {
          title: 'Nell compares two offers',
          at: 1,
          intro: 'Walk over to the price board. Nell has helped borrowers with energy leases, and she has pinned up two offers for Ray side by side.',
          steps: [
            {
              do: 'Read offer A',
              see: 'Offer A: $1,000 an acre, a 3% yearly escalator, 30 years, a decommissioning bond posted by year 10 and updated every 5 years.',
            },
            {
              do: 'Read offer B',
              see: 'Offer B: $1,250 an acre, flat for 30 years, a bond only “if required by law,” and the right to assign the lease without notice.',
            },
            {
              do: 'Compare year 10',
              ask: 'In year 10, offer A pays $1,000 × 1.03⁹. Which offer pays more that year?',
              replies: ['Offer A, about $1,305', 'Offer B, $1,250', 'They are the same'],
              right: 0,
              why: '1.03 to the ninth power is about 1.305, so offer A pays about $1,305 in year 10, and the gap grows every year after that.',
            },
            {
              do: 'Ask Nell what she looks at',
              see: 'Nell: “Year-one rent is what people see. I look at the bond and the assignment clause. A lender cares who will be there in year 25.”',
            },
          ],
          record: 'In your own words: which offer would you take to an attorney first, and what would you ask about it?',
          after: 'Real offers run many pages, but the questions are these. The money catches the eye; the bond and the fine print protect the land.',
        },
      },
      { say: 'Wind leases share most of these clauses, plus turbine setbacks, access roads and payments per turbine or per megawatt.' },
      { say: 'Many state extension services publish free landowner guides to energy leases. The National Agricultural Law Center gathers many.' },
      { say: 'Tell the result in writing: a short memo to Ray with the offer’s terms, your questions, and the clauses to ask for. He takes it to his attorney.' },
      {
        explain: {
          ask: 'Explain to Ray, in plain words, why he should have his own attorney read the lease before he signs.',
          look: ['company', 'represents', 'years', 'attorney'],
          model: 'The land agent works for the company, not you. The lease binds your land for decades, so your own attorney should check the bond, tile, taxes and assignment.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Energy leases start with an option, then run for decades with rent, an escalator and many protective clauses.',
      'An escalator compounds: year n rent = year 1 rent × (1 + rate)^(n − 1).',
      'A decommissioning bond, tile repair and limits on assignment protect the land after the company is gone.',
      'The land agent represents the company; the landowner needs an attorney of his own.',
    ],
    words: [
      { term: 'option agreement', means: 'a paid right for a company to sign a lease later if it chooses' },
      { term: 'escalator', means: 'a clause raising rent by a set percent each year' },
      { term: 'decommissioning', means: 'removing equipment and restoring the land at a project’s end' },
      { term: 'bond', means: 'money or a guarantee set aside to cover a duty if a company fails' },
      { term: 'assignment', means: 'passing a lease to another company' },
      { term: 'land agent', means: 'a company’s representative who negotiates leases with landowners' },
    ],
    homework: {
      deed: 'Read a landowner guide to solar or wind leases and list ten questions',
      how: '1. Search “[your state] landowner guide solar lease” or “wind lease” from extension or the National Agricultural Law Center. 2. Skim it. 3. Write ten questions a landowner should ask before signing, each one line. 4. Mark the three you think matter most.',
      link: 'https://nationalaglawcenter.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agbu304-11',
    title: 'On the job: buying land with care',
    minutes: 14,
    goals: [
      'Work through a land purchase due diligence checklist',
      'Find what an ag lender’s loan file still lacks',
      'Hand off open items in a clear closing memo',
    ],
    steps: [
      {
        say: 'Today you sit in an ag lender’s office beside Nell. A young farmer wants to buy land, and you help make sure the purchase is sound.',
        board: {
          title: 'AGBU 304 · Lesson 11: Buying Land Carefully',
          lines: [
            'The case: a young farmer buys 80 acres with a loan',
            'The due diligence checklist',
            'What the lender’s file needs',
            'The handoff to closing',
          ],
        },
      },
      { say: 'Tess Moreno wants to buy 80 acres beside the ground she rents. She has a signed purchase agreement and asks the bank for a loan.' },
      { say: 'Between signing and closing there is a window for due diligence. Every question answered now is cheaper than a lawsuit later.' },
      {
        say: 'Here is the checklist a careful buyer and lender work through.',
        board: {
          title: 'The land due diligence checklist',
          lines: [
            'Title commitment and title insurance',
            'Survey: boundaries, access, encroachments',
            'Leases: is a tenant on it, and until when?',
            'FSA and NRCS: farm records, wetlands, programs',
            'Environment, zoning and water rights',
          ],
        },
      },
      { say: 'The title commitment lists what the insurer will not cover: easements, liens, reservations. Each must be paid off, accepted or fixed by closing.' },
      { say: 'Leases often survive a sale. In most states the buyer takes the land subject to a valid tenant’s lease. Check your state.' },
      {
        check: {
          ask: 'The seller’s tenant has a written lease through next year. Tess assumed she would farm the land this spring. What is likely true?',
          replies: ['The lease ends at closing', 'The lease likely binds her as the new owner', 'The tenant must pay her double rent', 'Farm leases cannot be in writing'],
          right: 1,
          why: 'A valid lease usually binds a buyer, so Tess would become the landlord and collect the rent. She should know before closing, not after.',
        },
      },
      { say: 'The Farm Service Agency keeps the farm’s records: farm number, base acres and program contracts. Ask what moves with the land.' },
      { say: 'A Conservation Reserve Program contract has its own rules on a sale. A new owner may take it over, or payments may have to be refunded. Ask FSA.' },
      { say: 'Under the farm bill’s Swampbuster rules, draining a wetland can cost a farmer USDA program benefits. NRCS makes wetland determinations.' },
      {
        say: 'Now the lender’s side of it.',
        board: {
          title: 'Tess’s purchase, by the numbers',
          lines: [
            '80 acres × $9,500 = $760,000',
            'The lender will lend up to 65% of the price',
            'Tess brings the rest, plus closing costs',
          ],
        },
      },
      {
        solve: {
          title: 'The down payment',
          prompt: 'The 80 acres cost $9,500 an acre. The lender will lend at most 65% of the purchase price. Leaving out closing costs, how much cash must Tess bring as her down payment?',
          answer: 266000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The price is 80 × $9,500 = $760,000.',
            'The loan is 65% of that; Tess brings the other 35%.',
            '0.35 × 760,000 = ?',
          ],
          solution: 'Price = 80 × 9,500 = $760,000. Loan = 0.65 × 760,000 = $494,000. Down payment = 760,000 − 494,000 = $266,000.',
          after: 'Right. That is why beginning farmers often look at USDA’s FSA loan programs, which can lend with less down.',
        },
      },
      {
        lab: {
          title: 'Nell’s loan file',
          at: 1,
          intro: 'Come to the price board. Nell has Tess’s loan file open. Help her find what is still missing before the loan can close.',
          steps: [
            {
              do: 'Open the file',
              see: 'In the file: the purchase agreement, an appraisal, Tess’s balance sheet and a title commitment. Missing: a survey, the FSA records and a copy of any lease.',
            },
            {
              do: 'Read the title commitment',
              ask: 'It lists “mortgage to First County Bank, $140,000.” What should happen to it?',
              replies: ['It is paid off from the sale money at closing', 'Tess takes it over automatically', 'It can be ignored'],
              right: 0,
              why: 'The seller’s mortgage is paid from the sale at closing and released, so Tess gets clear title and her own lender’s mortgage comes first.',
            },
            {
              do: 'Read the new survey',
              see: 'The survey arrives: a neighbor’s machine shed sits 12 feet over the line, onto the 80 acres.',
            },
            {
              do: 'Decide the next step',
              ask: 'What should Tess do about the shed?',
              replies: ['Ignore it and close', 'Raise it before closing: a boundary agreement, a price change, or a fix by the seller', 'Tear the shed down herself'],
              right: 1,
              why: 'An encroachment found before closing can be settled on paper or in the price. After closing it is her fight, and in some states long use can move a line.',
            },
          ],
          record: 'In your own words: which missing item in Tess’s file would worry you most, and why?',
          after: 'That is why lenders want a survey. Nell says a loan file is the story of the land, and it has to be complete.',
        },
      },
      {
        say: 'Then tell the result. The handoff is a short memo to the title company or closing attorney.',
        board: {
          title: 'The handoff memo',
          lines: [
            'Done: appraisal, title commitment, survey',
            'Open: FSA records, lease copy, the shed on the line',
            'Who owns each open item, and by what date',
            'The closing date, and what must be signed',
          ],
        },
      },
      { say: 'Ethics: never smooth over a problem to get a loan closed. A missing survey or an unknown lease will surface later, with Tess holding it.' },
      {
        check: {
          ask: 'Which item on the checklist would show a neighbor’s building sitting over the boundary?',
          replies: ['The appraisal', 'The survey', 'The FSA farm number', 'The balance sheet'],
          right: 1,
          why: 'A survey measures the real boundary and shows encroachments, like a building or fence over the line. The other papers do not measure the ground.',
        },
      },
      { note: { prompt: 'Write the three checklist items you would chase first on a land purchase, and why each one comes first.', example: '1. ... because ... 2. ... 3. ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Due diligence happens between signing and closing: title, survey, leases, FSA and NRCS, environment, zoning and water.',
      'Liens are paid off at closing; easements and reservations are accepted or fixed; a tenant’s lease usually survives a sale.',
      'Ask FSA how program contracts move, and NRCS about wetlands, before you buy.',
      'Hand off open items in writing, with an owner and a date for each.',
    ],
    words: [
      { term: 'due diligence', means: 'checking a property carefully before you are bound to buy it' },
      { term: 'title commitment', means: 'the insurer’s list of what it will insure and what it will not' },
      { term: 'encroachment', means: 'a building or fence that crosses onto a neighbor’s land' },
      { term: 'closing', means: 'the meeting or day when the sale is completed and the deed passes' },
      { term: 'FSA', means: 'USDA’s Farm Service Agency, which keeps farm records and runs programs' },
      { term: 'Swampbuster', means: 'farm bill rules that cost program benefits for draining wetlands' },
    ],
    homework: {
      deed: 'Make a land purchase due diligence checklist you could hand a buyer',
      how: '1. On one page, list each item from today’s checklist. 2. For each, write where it comes from (county, FSA, surveyor, title company) and who usually orders it. 3. Add a column for “done / open / owner / date”. 4. Below it, write a five-line handoff email to an imaginary closing attorney: two open items, who owns each, and by what date. Keep both; you will use them in your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agbu304-12',
    title: 'On the job: the rules a farm must follow',
    minutes: 13,
    goals: [
      'Explain pesticide labels, restricted-entry intervals and worker training',
      'Name the main water, manure and labor rules a farm meets',
      'Write a compliance memo with owners and dates',
    ],
    steps: [
      {
        say: 'Last case of this unit. You have just been hired to manage a 900-acre grain and livestock farm. The owner asks what rules it must keep.',
        board: {
          title: 'AGBU 304 · Lesson 12: Farm Compliance',
          lines: [
            'The case: a new manager’s first season',
            'Pesticides: the label is the law',
            'Water, manure and workers',
            'A compliance calendar and a memo',
          ],
        },
      },
      { say: 'Start with pesticides. In the U.S. a pesticide’s label is a legal document. Using a product against its label breaks federal law.' },
      {
        say: 'Here is what that means on the job.',
        board: {
          title: 'Pesticides on the job',
          lines: [
            'Restricted-use products: certified applicators, or under one',
            'EPA’s Worker Protection Standard covers farm workers',
            'Pesticide safety training for workers every year',
            'Restricted-entry interval (REI): stay out after spraying',
            'Keep application records; check your state’s rules',
          ],
        },
      },
      { say: 'The REI is printed on the label. It is how long workers must stay out of a treated field, apart from narrow exceptions with protective gear.' },
      {
        solve: {
          title: 'When may the crew go back in?',
          prompt: 'A field is sprayed with a product, finishing at 7:30 AM. The label’s restricted-entry interval is 12 hours. At what time may the crew next enter without protective gear? Answer as a 24-hour time, like 13:45.',
          answer: '19:30',
          accept: ['7:30 PM', '7:30pm', '1930'],
          hints: [
            'The clock starts when the application ends.',
            '7:30 AM plus 12 hours.',
            '7:30 AM + 12 hours = 7:30 PM, which is 19:30.',
          ],
          solution: 'The REI runs from the end of the application. 7:30 AM + 12 hours = 7:30 PM, or 19:30.',
          after: 'Right. Post it where the crew will see it, and say it out loud at the morning meeting too.',
        },
      },
      {
        check: {
          ask: 'A worker asks to finish weeding a field sprayed two hours ago. The label’s REI is 24 hours. What is right?',
          replies: ['Let her in if she hurries', 'Keep her out until the REI ends, unless a label exception with the right gear applies', 'REIs apply only to children', 'Let her in with sunglasses on'],
          right: 1,
          why: 'Hand weeding is the kind of contact the REI exists to prevent. The label is the law, and the farm is responsible for keeping workers out.',
        },
      },
      {
        say: 'Next, water and manure, the rules for the livestock side.',
        board: {
          title: 'Water and manure',
          lines: [
            'Large livestock farms that discharge need a CWA permit',
            'States add manure and nutrient management plans',
            'Spreading on frozen ground is limited in many states',
            'Keep spreading records: where, when, how much',
          ],
        },
      },
      { say: 'Concentrated animal feeding operations that discharge to waters need a Clean Water Act permit. Your state agency usually runs that program.' },
      { say: 'Then workers. Farm labor law has its own rules and exemptions, on overtime, child labor and housing. Federal and state rules both apply.' },
      { say: 'Hired youth under 16 are kept from listed hazardous farm jobs under federal rules, with narrow exceptions. Know the list before you hire.' },
      { say: 'Farms that hire seasonal workers on H-2A visas must also meet that program’s rules on wages, housing and transport.' },
      {
        check: {
          ask: 'Who sets the restricted-entry interval for a given pesticide?',
          replies: ['The farm manager, by feel', 'The product’s label, which carries legal force', 'The tenant', 'The nearest neighbor'],
          right: 1,
          why: 'The label, approved by EPA, sets the REI and the gear. Managers follow it; they do not shorten it.',
        },
      },
      {
        say: 'A manager keeps all this straight with a calendar. Here is an example; your state’s dates may differ.',
        board: {
          title: 'A compliance calendar (example)',
          lines: [
            'Winter: worker safety training; applicator recertification',
            'Spring: REIs posted and records kept at each spraying',
            'Summer: FSA acreage report (July 15 for many crops)',
            'Fall: manure rates and timing; harvest safety talk',
            'Every month: the owner checks the binder',
          ],
        },
      },
      { say: 'The tools are plain: a binder or shared folder, a spreadsheet of deadlines, the product labels, and your state agriculture department’s website.' },
      { say: 'Ethics are simple here. If something goes wrong, a spill or an injury, you report it as the law requires. Hiding it makes everything worse.' },
      {
        code: {
          title: 'A compliance memo to the owner',
          kind: 'write',
          prompt: 'Write a short memo of 70–140 words to the farm owner listing three compliance tasks for next month as a numbered list, each with who does it and by when.',
          starter: 'We need to do some safety stuff soon.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Three or more numbered tasks', count: '^\\s*\\d+\\.', min: 3, flags: 'm' },
            { name: 'Gives deadlines (by a date)', count: '\\bby\\s+(\\w+\\s+)?\\d', min: 3, flags: 'i' },
            { name: 'Names a real compliance task', uses: 'REI|label|training|permit|record', flags: 'i' },
            { name: 'No vague “stuff”', lacks: '\\bstuff\\b', flags: 'i' },
          ],
          hints: [
            'Start with “To:”, “From:” and “Subject:” lines, then one sentence saying what follows.',
            'Write each task as “1. What, who, by March 10.” Three of them, then one closing line.',
          ],
          solution: 'To: Ellen Varga, owner\nFrom: Farm manager\nSubject: Compliance tasks for March\n\nHere are three tasks for next month, with who does each and the date.\n\n1. Pesticide safety training for all four hired workers, led by me, by March 10.\n2. Luis updates the application records binder and posts each product’s REI at the shop, by March 15.\n3. Our agronomist and I review the manure plan rates before spring spreading, by March 25.\n\nI will report back as each one is done.',
          review: 'Look for tasks a stranger could act on: what, who and by when, with no vague words.',
          after: 'Owners read memos like that in a minute and know exactly where the farm stands.',
        },
      },
      {
        explain: {
          ask: 'Explain what “the label is the law” means for a farm manager, in plain words.',
          look: ['label', 'legal', 'REI', 'workers'],
          model: 'A pesticide label is a legal document. The manager must follow its rates, gear and restricted-entry interval, and keep workers out until the REI ends.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A pesticide label carries legal force: follow its rates, gear and restricted-entry interval.',
      'EPA’s Worker Protection Standard requires yearly safety training for farm workers.',
      'Livestock farms meet Clean Water Act and state manure rules; farm labor has its own federal and state rules.',
      'A compliance calendar and a short memo with who and by when keep the farm out of trouble.',
    ],
    words: [
      { term: 'restricted-entry interval', means: 'the time after spraying when workers must stay out of a field' },
      { term: 'Worker Protection Standard', means: 'EPA’s rules protecting farm workers from pesticide exposure' },
      { term: 'restricted-use pesticide', means: 'a product only a certified applicator, or someone under one’s supervision, may apply' },
      { term: 'CAFO', means: 'a concentrated animal feeding operation, a large confined livestock farm' },
      { term: 'nutrient management plan', means: 'a plan for how much manure or fertilizer goes where, and when' },
      { term: 'compliance calendar', means: 'a schedule of legal deadlines and recurring duties' },
    ],
    homework: {
      deed: 'Read one pesticide label and write its REI and safety rules',
      how: '1. Find any pesticide label online (manufacturers post them as PDFs), or read one at a farm store without opening it. 2. Write down its REI, the protective gear it lists and any restricted-use statement. 3. Skim EPA’s Worker Protection Standard page and list two duties an employer has.',
      link: 'https://www.epa.gov/pesticide-worker-safety',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agbu304-13',
    title: 'Your project: plan a land file',
    minutes: 13,
    goals: [
      'Choose one real parcel for your land file',
      'List the five parts of the file and where each fact will come from',
      'Write a plan with a schedule and a clear meaning of done',
    ],
    steps: [
      {
        say: 'This last unit is yours. Over four lessons you build one real thing: a land file for one parcel, the kind a farm manager keeps for a client.',
        board: {
          title: 'AGBU 304 · Lesson 13: Plan Your Project',
          lines: [
            'One real project over four lessons',
            'Your land file: one parcel, start to finish',
            'Plan, do, check, then finish and show',
          ],
        },
      },
      {
        say: 'Here is what goes in it. Each part uses something you already learned in this class.',
        board: {
          title: 'What goes in the land file',
          lines: [
            '1. Parcel facts: description, acres, owner, easements',
            '2. Rent: three checks and a recommendation',
            '3. A lease term sheet: key clauses in plain words',
            '4. Structure and estate checklist for the owner',
            '5. Questions to bring to an attorney',
          ],
        },
      },
      { say: 'Pick a parcel on your county’s public map. It need not be yours. Farmland works best; a rural lot or pasture is fine.' },
      { say: 'If you use family land, ask first, and keep private papers private. Public records are public; a family’s will is not.' },
      { say: 'A word on law and safety: this is a learning file, marked DRAFT. You are not giving legal advice or signing anything. A real lease goes to a lawyer.' },
      {
        check: {
          ask: 'What is the right way to use the finished land file?',
          replies: ['Sign it as a lease with the owner', 'As a draft to understand the land and prepare questions for a professional', 'Sell it as legal advice', 'File it at the courthouse'],
          right: 1,
          why: 'It is a student’s analysis built from public records. Its job is to make you understand the land and ask a professional good questions.',
        },
      },
      {
        say: 'Now a plan small enough to finish.',
        board: {
          title: 'A plan that will actually happen',
          lines: [
            'Scope: one parcel, five parts, about two pages',
            'Sources: county map and records, NASS, extension',
            'Tools: a document or spreadsheet; graph paper',
            'Time: four sittings of 30 to 45 minutes',
            'Done means: all five parts and a one-page summary',
          ],
        },
      },
      { say: 'Think of it as the folder a farm manager opens when a new client calls: everything about the land in one place, each fact traceable.' },
      { say: 'Most projects fail by growing. One parcel. Two pages. If a second farm catches your eye, write it on a list for later.' },
      {
        say: 'Write down your sources as you go. A land file is only as good as where its facts came from, so every number gets a source.',
        board: {
          title: 'Where to find the numbers',
          lines: [
            'County parcel viewer (GIS): acres, owner, map',
            'County recorder: deeds and recorded easements',
            'NASS Quick Stats: cash rent by state or county',
            'State extension: rent surveys and lease forms',
          ],
        },
      },
      {
        check: {
          ask: 'Which source should the rent part of your file NOT rely on alone?',
          replies: ['A NASS county or state average', 'An extension rent survey', 'A neighbor’s guess at the coffee shop', 'A land-value rent check'],
          right: 2,
          why: 'A guess may be a useful hint, but it has no source you can cite. The other three are the checks a professional would show.',
        },
      },
      {
        solve: {
          title: 'Size your parcel',
          prompt: 'Practice first. A parcel’s description reads “the S½ of the NE¼, the NE¼ of the NE¼, and the SW¼ of the SE¼ of Section 14.” Using standard survey numbers, how many acres should your file show?',
          answer: 160,
          tolerance: 0,
          unit: 'acres',
          hints: [
            'Each quarter section is 160 acres; a half of one is 80; a quarter of one is 40.',
            'S½ of the NE¼ = 80. NE¼ of the NE¼ = 40. SW¼ of the SE¼ = 40.',
            '80 + 40 + 40 = ?',
          ],
          solution: 'S½ of the NE¼ = 80 acres. NE¼ of the NE¼ = 40. SW¼ of the SE¼ = 40. Total = 160 acres, though not one square quarter.',
          after: 'Right. Do the same for your own parcel and check it against the tax record.',
        },
      },
      { say: 'Projects you finish look good on a résumé and in an interview. By lesson sixteen you will be able to say exactly what you made and how.' },
      { say: 'Use graph paper or a simple drawing for the parcel’s shape. A sketch catches description errors that words hide.' },
      { say: 'Tonight you start with part one, the parcel facts. Next lesson you build the rent and the term sheet.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 60–120 words: the parcel you chose, your sources, when you will work on it, and what “done” means.',
          starter: '',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Names the parcel’s county or map', uses: 'county|GIS|parcel', flags: 'i' },
            { name: 'Names a rent source', uses: 'NASS|extension|survey', flags: 'i' },
            { name: 'Says when you will work', uses: '\\b(mon|tues|wednes|thurs|fri|satur|sun)days?\\b|\\bweeks?\\b|\\bevenings?\\b|\\bmornings?\\b', flags: 'i' },
            { name: 'Says what done means', uses: '\\bdone\\b', flags: 'i' },
          ],
          hints: [
            'Write four short parts: Parcel, Sources, When, Done means.',
            'Under Sources name the county parcel viewer, NASS Quick Stats and your extension service; under When, name days and minutes.',
          ],
          solution: 'Parcel: an 80-acre crop field on the county GIS map, east of town, held by a family trust. Sources: the county parcel viewer and recorder site for the legal description and easements, NASS Quick Stats and the state extension rent survey for rent, and a free extension lease form. When: Monday, Wednesday and Saturday evenings for two weeks, 40 minutes each. Done means all five parts of the land file are written, every number has a source, and a one-page summary is ready to show.',
          review: 'Look for a plan small enough to finish: one parcel, named sources, real times, and a test for done.',
          after: 'That plan fits on an index card, and that is why it will happen.',
        },
      },
      { note: { prompt: 'In your own words: why did you pick this parcel, and what do you most want to learn from it?', example: 'I picked ... because ... I most want to find out ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Your project is a land file for one parcel: facts, rent, a term sheet, a structure and estate checklist, and attorney questions.',
      'It is a DRAFT built from public records, not legal advice and not a signed lease.',
      'Keep the scope small, give every number a source, and plan real times to work.',
    ],
    words: [
      { term: 'land file', means: 'a folder of facts and analysis about one parcel of land' },
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'source', means: 'where a fact or number came from, written so others can check it' },
      { term: 'parcel viewer', means: 'a county’s online map of land parcels and owners (often called GIS)' },
    ],
    homework: {
      deed: 'Write your land file plan and record your parcel’s facts',
      how: '1. Pick your parcel on the county map and save a screenshot. 2. Write your plan (parcel, sources, times, done means). 3. Start part 1: the legal description copied exactly, the acres from the description and the tax record, the owner as listed, and any easement or road you can see. Write a source under each.',
      link: 'https://quickstats.nass.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agbu304-14',
    title: 'Your project: build the land file',
    minutes: 14,
    goals: [
      'Finish the parcel facts and note any disagreement in acres',
      'Set a rent for your parcel from three checks',
      'Write the lease term sheet in plain words',
    ],
    steps: [
      {
        say: 'Today you build. Bring your parcel facts from last time. We will finish part one and write parts two and three.',
        board: {
          title: 'AGBU 304 · Lesson 14: Build It',
          lines: [
            'Part 1: the parcel facts, checked',
            'Part 2: the rent, three ways',
            'Part 3: the lease term sheet',
          ],
        },
      },
      {
        say: 'Part one first. Here is what it should hold when it is done.',
        board: {
          title: 'Part 1 · Parcel facts',
          lines: [
            'Legal description, copied exactly',
            'Acres: description, tax record, map — do they agree?',
            'Owner, and how title is held (person, trust, LLC)',
            'Easements, rights-of-way and roads you can see',
            'Zoning district, from the county map',
          ],
        },
      },
      { say: 'If the acres disagree, note it; do not fix it. Tax records often list taxable acres, which leave out the road right-of-way.' },
      {
        say: 'Part two uses lesson nine: three checks, each with its source and its math written out.',
        board: {
          title: 'Part 2 · Rent, three ways',
          lines: [
            'Market: county or state average, with its year',
            'Value: land value × local rent rate',
            'Budget: revenue − tenant costs − a fair profit',
            'Then weigh by soil, drainage, size and access',
          ],
        },
      },
      {
        solve: {
          title: 'Practice on a sample parcel',
          prompt: 'A sample parcel: county average rent $238 an acre; land value $10,000 an acre at a 2.4% rent rate; a tenant budget that leaves $221. What is the average of the three checks, in dollars per acre?',
          answer: 233,
          tolerance: 0,
          unit: 'dollars per acre',
          hints: [
            'The value check is 10,000 × 0.024 = $240.',
            'Add the three: 238 + 240 + 221.',
            '699 ÷ 3 = ?',
          ],
          solution: 'Value check = 10,000 × 0.024 = $240. Average = (238 + 240 + 221) ÷ 3 = 699 ÷ 3 = $233 per acre.',
          after: 'Good. Now the judgment: is this land better or worse than the average?',
        },
      },
      { say: 'An average is a starting point, not the answer. Better soil and drainage than the county’s, go up; worse, go down, and say why.' },
      {
        check: {
          ask: 'Your parcel drains poorly and has a lower soil rating than most of the county. Where should your recommended rent sit?',
          replies: ['Above the county average', 'Below the county average, with the reason written down', 'Exactly at the highest check', 'At zero'],
          right: 1,
          why: 'Poorer land yields less, so a tenant can pay less. Writing the reason lets the owner, and a lender, follow your thinking.',
        },
      },
      {
        say: 'Part three is the lease term sheet: one page that says the deal in plain words.',
        board: {
          title: 'Part 3 · Lease term sheet',
          lines: [
            'Parties, parcel and acres; the term and start date',
            'Rent, payment dates, and any flexible bonus',
            'Notice to end: your state’s rule and date',
            'Conservation, improvements, hunting, government payments',
            'Insurance, default, and how disputes are settled',
          ],
        },
      },
      { say: 'A term sheet is not a lease. It lists the deal in plain words, and a lawyer turns it into a lease.' },
      { say: 'Use a free state extension lease form as your guide to the clauses. Do not copy the whole form; pick the clauses and say each one simply.' },
      { say: 'Look up your state’s rule for ending a farm lease. Extension services and the National Agricultural Law Center explain it state by state.' },
      { say: 'Check each number as you write it. A wrong acre count throws off the rent total and every figure after it.' },
      { say: 'Keep a source line under each part. “County GIS, viewed December 5” is enough.' },
      { say: 'Mark the top of every page DRAFT. It is honest, and it reminds every reader that a lawyer writes the real lease.' },
      {
        check: {
          ask: 'Your term sheet’s rent is $235 an acre on 120 acres. What total should it show?',
          replies: ['$2,820', '$28,200', '$282,000', '$23,500'],
          right: 1,
          why: '235 × 120 = 28,200. Always show the per-acre figure, the acres, and the total, so anyone can check the multiplication.',
        },
      },
      {
        code: {
          title: 'Write your rent line',
          kind: 'write',
          prompt: 'Write the rent line of your term sheet in 30–80 words: the rent per acre, the acres and the yearly total, when it is paid, and any flexible bonus.',
          starter: 'Rent: some money per acre.',
          tests: [
            { name: '30 to 80 words', words: [30, 80] },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Says per acre', uses: 'acre', flags: 'i' },
            { name: 'Gives a total', uses: 'total', flags: 'i' },
            { name: 'Names when it is paid', uses: 'January|February|March|April|May|June|July|August|September|October|November|December', flags: 'i' },
          ],
          hints: [
            'Say the rent per acre, the acres, and the total in one sentence.',
            'Then say the payment dates by month, and the bonus rule if there is one.',
          ],
          solution: 'Rent: $235 per acre on 120 tillable acres, a total of $28,200 a year. Half is due March 1 and half by November 1. Bonus: if gross revenue (yield times the harvest price at the named elevator) passes $900 an acre, the tenant pays 25 percent of the amount above $900.',
          review: 'Look for numbers that multiply out, payment dates by month, and a bonus rule someone else could compute.',
          after: 'Clear enough for a tenant, a landowner and a lawyer to read it the same way.',
        },
      },
      {
        explain: {
          ask: 'Explain why a term sheet comes before the lease, and who turns it into the lease.',
          look: ['plain', 'agree', 'lawyer', 'lease'],
          model: 'A term sheet lets both sides agree on the deal in plain words first. Then a lawyer writes the actual lease from it, in the form the state’s law needs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Part 1 copies the description exactly and notes any disagreement in acres instead of hiding it.',
      'Part 2 sets rent from three sourced checks, then weighs the land’s own quality.',
      'Part 3 is a one-page term sheet in plain words, built from an extension lease form.',
      'Write a source under every part, and check every total.',
    ],
    words: [
      { term: 'term sheet', means: 'a short list of a deal’s key terms, before the full contract' },
      { term: 'taxable acres', means: 'the acres the county taxes, often leaving out roads' },
      { term: 'right-of-way', means: 'a strip of land used for a road or utility' },
      { term: 'tillable acres', means: 'the acres that can actually be cropped' },
    ],
    homework: {
      deed: 'Write parts 1–3 of your land file: facts, rent and term sheet',
      how: '1. Finish part 1 with a source under each fact. 2. Do the three rent checks for your parcel with real numbers and sources, then recommend a rent with one reason. 3. Using a free extension lease form as a guide, write a one-page term sheet. 4. Look up your state’s lease-ending rule and put it on the sheet.',
      link: 'https://nationalaglawcenter.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agbu304-15',
    title: 'Your project: check and improve the file',
    minutes: 13,
    goals: [
      'Write the structure and estate checklist and the attorney questions',
      'Check every part against a list and catch the errors',
      'Turn vague terms into ones a stranger could act on',
    ],
    steps: [
      {
        say: 'Today you write the last two parts, then check the whole file as a manager’s supervisor would before it reaches a client.',
        board: {
          title: 'AGBU 304 · Lesson 15: Check and Improve',
          lines: [
            'Parts 4 and 5: structure, estate, questions',
            'Check every part against a list',
            'Get a second pair of eyes',
          ],
        },
      },
      {
        say: 'Part four uses lessons three, four, seven and eight.',
        board: {
          title: 'Part 4 · Structure and estate checklist',
          lines: [
            'How is title held: a person, joint, a trust, an LLC?',
            'Is there a will or trust; is the land deeded into it?',
            'Beneficiary forms, power of attorney, health directive',
            'Liability: insurance, and the right structure',
          ],
        },
      },
      { say: 'You will not know the owner’s private plans. Write these as questions, using only what public records show, like a trust named on the deed.' },
      {
        say: 'Part five is the most useful page in the file.',
        board: {
          title: 'Part 5 · Questions for an attorney',
          lines: [
            'Is our legal description and acreage right?',
            'Which notice rule applies to this lease?',
            'Which structure fits, and what keeps it strong?',
            'How should the land pass, and what taxes apply?',
            'What does any energy or easement offer really mean?',
          ],
        },
      },
      { say: 'Good questions are specific. “Is this lease okay?” wastes an hour you pay for. “Does our lime clause survive a sale?” gets an answer.' },
      {
        check: {
          ask: 'Which is the best question to bring to an attorney?',
          replies: ['Is farming legal?', 'Under our state’s law, when must notice be given to end this year-to-year lease?', 'Can you just do everything for me?', 'Is land a good thing to own?'],
          right: 1,
          why: 'It is specific, it names the law and the lease, and it has a clear answer. Specific questions save time and money.',
        },
      },
      {
        say: 'Now check the whole file with this list.',
        board: {
          title: 'Check the file',
          lines: [
            'Every number has a source and a date',
            'Acres agree, or the difference is explained',
            'Math redone by hand or in a second spreadsheet',
            'No private information that is not yours to share',
            'Marked DRAFT — not legal advice',
          ],
        },
      },
      { say: 'Redo your rent math from scratch, without looking at your first answer. If the two disagree, find out why before moving on.' },
      {
        solve: {
          title: 'Catch the error',
          prompt: 'A draft term sheet says “Rent $240 an acre on 118 acres, total $29,320.” What should the total be?',
          answer: 28320,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Multiply the rent per acre by the acres.',
            '240 × 100 = 24,000 and 240 × 18 = 4,320.',
            '24,000 + 4,320 = ?',
          ],
          solution: '240 × 118 = 24,000 + 4,320 = $28,320. The draft was $1,000 too high.',
          after: 'A thousand-dollar slip in one line. Totals are where errors hide.',
        },
      },
      { say: 'Fix the big things first: wrong acres, a wrong notice date, missing sources. Polish the wording last.' },
      { say: 'Then ask someone to read it: a classmate, a family member, or someone who rents land. Ask “What is unclear?” not “Is it good?”' },
      { say: 'A real expert can help here. A county extension educator will often answer a question about local rents or lease customs by phone or email.' },
      { say: 'Read it once as the owner, once as the tenant and once as a lender. Each will look for something different, and each finds different gaps.' },
      { say: 'Keep a short change log at the end: what you changed after checking, and why. Reviewers love to see one.' },
      {
        check: {
          ask: 'Your acres from the deed and the tax record differ by 3 acres. What should the file do?',
          replies: ['Use whichever number is higher', 'Note both, explain the likely reason, and list it as a question', 'Delete the tax record', 'Average them silently'],
          right: 1,
          why: 'Differences are information. A road right-of-way or an old survey may explain it; if not, it belongs on the attorney or surveyor question list.',
        },
      },
      {
        code: {
          title: 'Improve a muddy term',
          kind: 'write',
          prompt: 'Rewrite this vague term sheet line in 25–70 words so a stranger could act on it: who does what, by when, and what happens if it is not done.',
          starter: 'Tenant will take care of the land and keep it nice and fix things when needed.',
          tests: [
            { name: '25 to 70 words', words: [25, 70] },
            { name: 'Names the tenant', uses: 'tenant', flags: 'i' },
            { name: 'Names the landlord or owner', uses: 'landlord|owner', flags: 'i' },
            { name: 'Gives a number or a date', uses: '\\d' },
            { name: 'Says what happens if not done', uses: '\\bif\\b', flags: 'i' },
            { name: 'No vague “nice”', lacks: '\\bnice\\b', flags: 'i' },
          ],
          hints: [
            'Replace “take care of the land” with two or three specific duties, each with a date or a number.',
            'End with what the landlord may do if a duty is not done, such as hire it done and take the cost from the rent.',
          ],
          solution: 'The Tenant shall keep grass waterways in sod, mow them by July 1 each year, and do no fall tillage on slopes over 5 percent. The Tenant shall report any tile blowout to the Landlord within 7 days. If the Tenant fails to mow, the Landlord may hire it done and deduct the cost from the next rent payment.',
          review: 'Look for duties a stranger could check: specific tasks, dates or numbers, and a consequence.',
          after: 'Now nobody has to guess what “nice” meant. That is the whole craft of a good lease.',
        },
      },
      { note: { prompt: 'Write the one change your check or your reader suggested that surprised you most, and what you changed.', example: 'My reader pointed out ... so I changed ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Part 4 asks, from public records, how title is held and what estate papers the owner should check.',
      'Part 5 lists specific questions for an attorney; specific questions save money.',
      'Check every source, every total and every date; redo the math fresh.',
      'Get a reader, fix the big things first, and keep a change log.',
    ],
    words: [
      { term: 'change log', means: 'a list of what was changed in a document, when and why' },
      { term: 'peer review', means: 'having someone else read your work to find what is unclear or wrong' },
      { term: 'extension educator', means: 'a university expert who helps the public, often by county' },
      { term: 'tile blowout', means: 'a hole in the ground where a buried drainage tile has broken' },
    ],
    homework: {
      deed: 'Finish parts 4–5, check your land file and get one reader',
      how: '1. Write part 4 as questions from public records, and part 5 as five specific attorney questions. 2. Run the check list and redo every total fresh. 3. Ask one person to read it and say what is unclear. 4. Fix the big things and add a change log at the end.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agbu304-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Assemble the land file with a one-page summary',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in farm law and land work',
    ],
    steps: [
      {
        say: 'Last lesson. You have built the file. Now make it something you can hand to a person and talk about in an interview.',
        board: {
          title: 'AGBU 304 · Lesson 16: Finish and Show',
          lines: [
            'Put the land file together',
            'A one-page summary up front',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Put it together in this order.',
        board: {
          title: 'The finished land file',
          lines: [
            'Cover: the parcel, the date, DRAFT — not legal advice',
            'A one-page summary up front',
            'Parts 1 to 5, each with its sources',
            'The change log from your check',
            'About two to four pages in all',
          ],
        },
      },
      { say: 'The summary is what most people will read. Five things: the land, the rent you recommend and why, the key terms, the biggest risk, the top questions.' },
      {
        code: {
          title: 'The summary’s opening',
          kind: 'write',
          prompt: 'Write the opening of your summary in 60–120 words: the parcel, the rent you recommend and why, and the biggest risk you found.',
          starter: 'This is my project about some land.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Gives the rent in dollars', uses: '\\$\\s?\\d' },
            { name: 'Says acres', uses: 'acre', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names the biggest risk', uses: 'risk', flags: 'i' },
          ],
          hints: [
            'Sentence one: the parcel, its acres and how it is held. Sentence two: the rent you recommend and the checks behind it.',
            'Then one sentence that begins “The biggest risk is …”',
          ],
          solution: 'Land file summary (draft, not legal advice). The parcel is 120 tillable acres in Section 14, held by a family trust, with a recorded power line easement along the south edge. I recommend a cash rent of $235 an acre, between the county average of $238 and a tenant budget of $221, because drainage is below average. The biggest risk is the lease notice date: the state requires written notice by September 1, so a late notice would let the lease run another year.',
          review: 'Look for the parcel, a rent with its reasons, and one clearly named risk, in plain words a busy owner would read.',
          after: 'Anyone who reads only that paragraph knows the land, the rent and the danger. That is a summary.',
        },
      },
      { say: 'Now name it. On a résumé, a project gets one line with a strong verb, the thing you made, and a number.' },
      {
        say: 'Here are lines you could adapt.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Built a land and lease file for a 120-acre parcel',
            'Set a cash rent from three checks: market, value, budget',
            'Drafted a lease term sheet and attorney questions',
            'List it under Projects, with the class named',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did a law project', 'Know a lot about land', 'Built a land file for a 120-acre farm, setting rent from three market checks', 'Worked hard on leases'],
          right: 2,
          why: 'It has a verb, a real thing made, a number and a method. The others say nothing an employer can check.',
        },
      },
      { say: 'In an interview, tell it as a story: the land, the question, what you did, and what you found. Two minutes. Practice it once out loud.' },
      { say: 'Be honest about what it is: a student’s draft checked against public data. Interviewers respect that far more than a claim to be a lawyer.' },
      {
        check: {
          ask: 'An interviewer asks whether your land file was legal advice. What is the honest, strong answer?',
          replies: ['No. It is a draft analysis from public records, with questions I would take to an attorney', 'Yes, I am nearly a lawyer now', 'I do not remember', 'It was a friend’s work'],
          right: 0,
          why: 'It is true, and it shows you know where your skill ends and a licensed professional begins. That is exactly what employers in this field want.',
        },
      },
      {
        say: 'Where can this lead? Here are real next steps.',
        board: {
          title: 'What to learn next',
          lines: [
            'Jobs: farm manager, ag lender, land agent, paralegal',
            'ASFMRA courses toward the Accredited Farm Manager title',
            'The National Agricultural Law Center’s free articles',
            'Law school, then perhaps an LL.M. in agricultural law',
          ],
        },
      },
      { say: 'The University of Arkansas offers an LL.M. in Agricultural and Food Law, for people who already hold a law degree.' },
      { say: 'Or start nearer home: ask a farm manager, an ag lender or an extension educator for twenty minutes, and show them your file.' },
      { say: 'Keep learning your own state’s rules. Leases, water and estates differ from state to state, and the law changes. Check before you rely on it.' },
      { say: 'Land is a farm’s biggest asset and its most common fight. You can now read it, rent it, protect it and help pass it on. Well done.' },
      {
        explain: {
          ask: 'Explain your project in three sentences, as you would to an interviewer.',
          look: ['parcel', 'rent', 'lease', 'questions'],
          model: 'I built a land file for a 120-acre parcel from public records. I set a rent from three checks and drafted a lease term sheet. I ended with specific questions for an attorney.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A finished land file has a cover, a one-page summary, five sourced parts and a change log.',
      'On a résumé: a verb, the thing made, a number and a method.',
      'Tell it honestly as a student’s draft from public records, not legal advice.',
      'Next steps: farm management, ag lending, land work, ASFMRA courses, or law school.',
    ],
    words: [
      { term: 'summary', means: 'a short opening that gives the main findings first' },
      { term: 'portfolio', means: 'a set of your finished work to show employers' },
      { term: 'LL.M.', means: 'an advanced law degree taken after a first law degree' },
      { term: 'paralegal', means: 'a trained assistant who helps lawyers with research and documents' },
    ],
    homework: {
      deed: 'Finish your land file and show it to one person',
      how: '1. Assemble the file: cover marked DRAFT, the summary, parts 1–5 with sources, the change log. 2. Save it as a PDF. 3. Add one line about it under Projects on your résumé. 4. Show it to one person (a teacher, a farmer, a friend) and tell its two-minute story. Note one thing they asked.',
      link: 'https://www.asfmra.org/',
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
  {
    ask: 'A deed conveys “the NE¼ of the SW¼ of Section 12.” By the standard survey numbers, how many acres is that?',
    replies: ['160', '80', '640', '40'],
    right: 3,
    why: 'A section is 640 acres, a quarter section 160, and a quarter of a quarter 40. Read the description from the end backward.',
  },
  {
    ask: 'A flexible lease charges $220 an acre plus 25% of gross revenue above $900 an acre. Gross revenue is $1,100 an acre. What is the rent per acre?',
    replies: ['$270', '$245', '$295', '$220'],
    right: 0,
    why: '$1,100 is $200 above $900, and 25% of $200 is $50. Rent = $220 + $50 = $270 an acre.',
  },
  {
    ask: 'An owner forms a farm LLC but personally guarantees its bank loan. The LLC cannot repay. What is true?',
    replies: ['The LLC shields her completely', 'The bank must forgive the loan', 'The bank can seek the unpaid amount from her personally', 'Only unsecured suppliers can collect'],
    right: 2,
    why: 'A personal guarantee is her own promise to repay. For that loan the LLC shields nothing, though it may still protect her from debts she did not guarantee.',
  },
  {
    ask: 'Three siblings inherit a farm with no plan and hold it as tenants in common. What does each of them own?',
    replies: ['A separate field each', 'An undivided share of the whole farm', 'Only the farmhouse', 'Nothing until all three agree to sell'],
    right: 1,
    why: 'Tenants in common each own a share of the whole, not a particular piece. Any one of them can usually ask a court for partition.',
  },
  {
    ask: 'A farm manager checks a cash rent three ways before recommending it. Which three?',
    replies: ['The weather, the prices and luck', 'The ages of the tenant, the owner and the farm', 'The highest offer, twice, and a guess', 'Market surveys, land value times a rent rate, and a tenant budget'],
    right: 3,
    why: 'The market check, the land-value check and the tenant budget look at rent from three sides. A fair rent weighs them with the land’s quality.',
  },
  {
    ask: 'In a solar lease, what is the main purpose of a decommissioning bond?',
    replies: ['To raise the rent each year', 'To let the company assign the lease', 'To make sure money is there to remove the equipment if the company cannot', 'To pay the landowner’s income tax'],
    right: 2,
    why: 'Projects last decades and companies change hands or fail. A bond, updated over time, pays to remove the equipment and restore the land.',
  },
  {
    ask: 'During due diligence, a survey shows a neighbor’s shed sits over the line onto land you are buying. When is the best time to deal with it?',
    replies: ['Before closing', 'Ten years after closing', 'Never; sheds do not matter', 'Only when the neighbor sells'],
    right: 0,
    why: 'Before closing it can be settled by a boundary agreement, a price change or a fix by the seller. After closing it is the buyer’s problem.',
  },
  {
    ask: 'A pesticide label gives a 12-hour restricted-entry interval. What does that mean on the farm?',
    replies: ['Spray only for 12 hours a day', 'Workers stay out of the treated area for 12 hours, apart from the label’s narrow exceptions', 'The product keeps 12 hours on the shelf', 'Workers must spray again every 12 hours'],
    right: 1,
    why: 'The REI is set on the label, which carries legal force. The farm must keep workers out of the field until it ends, except as the label allows with protective gear.',
  },
  {
    ask: 'You build a student land file for a real parcel from public records. Which is the right way to present it?',
    replies: ['As a signed lease', 'As legal advice for the owner', 'As a document to record at the county', 'As a draft analysis, with questions for an attorney'],
    right: 3,
    why: 'It is honest work from public data, not legal advice. Saying so is what makes it credible to an employer or a landowner.',
  },
  {
    ask: 'A state requires written notice by September 1 to end a year-to-year farm lease. The landlord’s notice arrives October 5. What usually happens?',
    replies: ['The lease ends next March anyway', 'The tenant must leave at once', 'The lease likely continues another year', 'The landlord pays the tenant a fine'],
    right: 2,
    why: 'Late notice usually fails, so the lease rolls over for another year. That is why the notice date belongs on every lease summary.',
  },
];
