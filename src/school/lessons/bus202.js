// BUS 202 — Business Law & Ethics. Professor Mirembe Kasozi, the Talent Room in
// the Guild Hall (stations: the demonstration table, the interview table;
// Odette the recruiting assistant). Contracts and what makes a promise
// enforceable; sole proprietors, partnerships, LLCs and corporations, agency
// and liability; employment law, intellectual property and consumer protection
// in outline (HR 302 goes deep on work law); and a method for ethical choices
// under pressure. American law, as it is today. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bus202-1',
    title: 'Contracts: what makes a promise enforceable',
    minutes: 13,
    goals: [
      'Name the elements of a valid contract',
      'Spot a promise a court will not enforce, and say why',
      'Say what a court can do when someone breaks a contract',
    ],
    steps: [
      {
        say: 'Welcome to the Talent Room, and to BUS 202. I’m Professor Kasozi. I spent years in HR, so I have watched a lot of contracts go wrong.',
        board: {
          title: 'BUS 202 · Lesson 1: Contracts',
          lines: [
            'What makes a promise a contract',
            'Promises the law will not enforce',
            'When a contract has to be in writing',
            'What happens when someone breaks one',
          ],
        },
      },
      { say: 'Start with a bike. A friend texts, “I’ll sell you my bike for $200.” You text back, “Deal.” Is it a contract? Hold that thought.' },
      { say: 'A contract is a promise, or a set of promises, that the law will enforce. Not every promise qualifies. Today you learn which ones do.' },
      {
        say: 'A valid contract usually has these parts. If one is missing, a court may refuse to enforce it.',
        board: {
          title: 'The elements of a contract',
          lines: [
            'Offer: a definite proposal, meant seriously',
            'Acceptance: agreeing to its terms',
            'Consideration: each side gives something of value',
            'Capacity: both are legally able to contract',
            'Legality: the deal is for a lawful purpose',
          ],
        },
      },
      { say: 'An offer says what you will do and on what terms. “I’ll sell you this bike for $200” is an offer. “I might sell it someday” is not.' },
      { say: 'An offer can be pulled back before it is accepted, unless the offeror was paid to keep it open. Once you accept, it is too late.' },
      { say: 'Acceptance must agree to the offer’s terms. Under the old common law, a reply that changes a term is not an acceptance. It is a counteroffer.' },
      {
        check: {
          ask: 'Maya offers her bike for $200 “until Friday.” On Wednesday she tells you she sold it. On Thursday you say, “I accept.” Is there a contract?',
          replies: ['Yes: she promised to wait until Friday', 'No: she withdrew the offer before you accepted', 'Yes: acceptance always wins', 'No: offers can only be written'],
          right: 1,
          why: 'An offer can be withdrawn until accepted. Her promise to wait cost you nothing, so it did not lock the offer. Only a paid option would have.',
        },
      },
      {
        say: 'Consideration is the one that surprises people. Each side must give something of value, or give up something: money, goods, services, even a promise.',
        board: {
          title: 'Consideration: a bargained-for exchange',
          lines: [
            'You give $200. She gives the bike.',
            'A promise of a gift is NOT consideration',
            '“I’ll give you my laptop” — you give nothing back',
            'Past favors do not count either',
          ],
        },
      },
      { say: 'Capacity: a minor can usually cancel a contract, and so can someone who truly could not understand it. Legality: a contract for a crime is void.' },
      {
        lab: {
          title: 'Four deals on the table',
          at: 0,
          intro: 'Come to the demonstration table. Four deals are laid out. For each, tell me what the law would say.',
          steps: [
            {
              do: 'Read the bike deal',
              ask: 'Ana texts, “I’ll sell you my bike for $200.” You text, “Deal, I’ll bring cash tomorrow.” Contract?',
              replies: ['Yes: offer, acceptance and a price', 'No: nothing was signed', 'No: texts are not valid'],
              right: 0,
              why: 'Contracts do not have to be on paper or signed. A $200 bike needs no writing, so this text exchange is a contract.',
            },
            {
              do: 'Read the laptop deal',
              ask: 'Dev says, “I’ll give you my old laptop next week, free.” Next week he keeps it. Can you enforce it?',
              replies: ['Yes: he promised', 'No: you gave nothing in return', 'Yes: spoken promises always bind'],
              right: 1,
              why: 'No consideration. A bare promise of a gift is not bargained for. (A court may help if you relied on it. That is the exception.)',
            },
            {
              do: 'Read the e-bike deal',
              ask: 'Sam, 16, buys a $900 e-bike with his own money, then changes his mind. In most states, what can he do?',
              replies: ['Nothing: a deal is a deal', 'Usually cancel it, since he is a minor', 'Cancel only within three days'],
              right: 1,
              why: 'A minor’s contract is generally voidable at the minor’s choice. Exceptions exist, such as necessities, and he would normally return the bike.',
            },
            {
              do: 'Read the lot deal',
              ask: 'Lena says out loud she will sell you her lot for $40,000. You agree. She backs out. Can you enforce it?',
              replies: ['Yes: you both agreed', 'Probably not: a land sale must be in writing'],
              right: 1,
              why: 'A rule called the statute of frauds requires some contracts to be in writing, and sales of land are one. The spoken deal is likely unenforceable.',
            },
          ],
          record: 'In your own words: which of the four deals failed, and which element was missing?',
          after: 'Three of the four had a hidden problem. Spotting which element is missing is the whole skill.',
        },
      },
      {
        say: 'That last one is the statute of frauds. Some contracts must be in a signed writing to be enforced.',
        board: {
          title: 'The statute of frauds: put it in writing',
          lines: [
            'Sale of land or an interest in land',
            'Sale of goods for $500 or more (the UCC)',
            'A deal that cannot be done within one year',
            'A promise to pay someone else’s debt',
            'Marriage, and an executor’s promise to pay from own funds',
          ],
        },
      },
      { say: 'Sales of goods, like machines or inventory, fall under the Uniform Commercial Code, the UCC. Nearly every state has adopted its sales rules.' },
      { say: 'A signed contract can still fail. Fraud, duress (a threat), or a serious mistake can let the harmed side cancel it.' },
      {
        say: 'When a contract is broken, the usual remedy is money. The court tries to put the injured side where the contract would have left it.',
        board: {
          title: 'Remedies for breach',
          lines: [
            'Expectation damages: the benefit of the bargain',
            '  = price − the costs you did not have to spend',
            'Specific performance: a court orders the deed done',
            '  (rare; mostly for land and unique goods)',
          ],
        },
      },
      { say: 'Example. You agree to paint a house for $5,000. Paint and help would cost you $3,000. The owner cancels before you start. Your loss is $2,000.' },
      {
        solve: {
          title: 'What did the breach cost?',
          prompt: 'A roofer agrees to re-roof a shop for $5,000. His total costs would be $3,200, and he has already spent $1,000 of that when the owner wrongfully cancels. What are his expectation damages?',
          answer: 2800,
          unit: 'dollars',
          accept: ['$2,800', '2800.00'],
          hints: [
            'Expectation damages put him where finishing would have left him: he gets the price, minus the costs he now will not have to spend.',
            'The costs he has not yet spent are $3,200 − $1,000 = $2,200.',
            'Price $5,000 − unspent costs $2,200 = $2,800. (Same as profit $1,800 plus the $1,000 already spent.)',
          ],
          solution: 'Costs still to come: 3,200 − 1,000 = 2,200. Damages = price − costs avoided = 5,000 − 2,200 = $2,800. Check: profit 1,800 + money already spent 1,000 = 2,800.',
          after: 'Right. He is made whole: paid for his spent costs and his lost profit, but not a dollar more.',
        },
      },
      {
        check: {
          ask: 'A buyer orally agrees to pay $1,200 for a used welding machine. The seller refuses to deliver it. Is the oral deal enforceable?',
          replies: ['Yes: both sides agreed, which is all that matters', 'Maybe not: goods over $500 usually need a signed writing', 'Yes: all oral deals are fine', 'Yes, but only with a lawyer present'],
          right: 1,
          why: 'Under the UCC, a sale of goods for $500 or more generally needs a signed writing. There are exceptions, such as goods already delivered and accepted.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “A promise is a promise, so the law should enforce them all.” Explain why it does not.',
          look: ['consideration', 'exchange', 'gift', 'writing'],
          model: 'The law enforces bargains. Each side must give something, so a bare promise of a gift is not a contract. Some contracts also need a signed writing, and minors can cancel theirs.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the bike. Offer, acceptance, $200 for a bike: yes, it was a contract. Next time: who stands behind a business’s promises.' },
    ],
    recap: [
      'A contract needs an offer, acceptance, consideration, capacity and a lawful purpose. A bare promise of a gift is not enforceable.',
      'Some contracts must be in a signed writing: land, goods of $500 or more, deals longer than a year, and promises to pay another’s debt.',
      'For a breach, the usual remedy is expectation damages: the price minus the costs you no longer have to spend.',
    ],
    words: [
      { term: 'offer', means: 'a definite proposal that, if accepted, forms a contract' },
      { term: 'consideration', means: 'the value each side gives in a bargained-for exchange' },
      { term: 'capacity', means: 'the legal ability to make a contract; a minor can usually cancel' },
      { term: 'statute of frauds', means: 'the rule that certain contracts must be in a signed writing' },
      { term: 'UCC', means: 'the Uniform Commercial Code, the law of sales of goods, adopted in nearly every state' },
      { term: 'breach', means: 'breaking a contract by failing to do what it promised' },
      { term: 'expectation damages', means: 'money that puts the injured side where the contract would have left it' },
    ],
    homework: {
      deed: 'Read one real contract you have signed and mark its parts',
      how: 'Find a contract you have: a phone plan, a lease, a gym membership, a job offer. Label with a pen or in your notes the offer, what each side gives, and the clause on ending it early. Write down one thing you did not know.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bus202-2',
    title: 'Business structures, agency and liability',
    minutes: 13,
    goals: [
      'Compare sole proprietorships, partnerships, LLCs and corporations',
      'Explain limited liability and when a court ignores it',
      'Say when a business is bound by what its people do',
    ],
    steps: [
      {
        say: 'Last time: contracts. Today: who is on the hook when a business’s contract, or its mistake, costs real money. Take a seat.',
        board: {
          title: 'Lesson 2: Structures and Liability',
          lines: [
            'Four ways to organize a business',
            'Limited liability, and its limits',
            'Agency: when your people bind you',
            'Employees, contractors and who pays',
          ],
        },
      },
      { say: 'Two friends start a lawn business. One day a mower throws a rock through a client’s window, and the bill is $4,000. Whose money pays it?' },
      { say: 'The answer depends on the structure they chose. A sole proprietorship is one person running a business. There is no legal line between you and it.' },
      { say: 'So in a sole proprietorship, the owner is personally liable. If the business owes more than it has, creditors can go after the owner’s own savings.' },
      { say: 'A general partnership is two or more people carrying on a business for profit. It can arise by handshake, with no paperwork at all.' },
      { say: 'In a general partnership, each partner is personally liable for its debts. A creditor can collect what is unpaid from any one partner.' },
      {
        say: 'To limit that risk, owners form an entity: a business the law treats as separate from its owners. Here are the four, side by side.',
        board: {
          title: 'Four structures at a glance',
          lines: [
            'Sole proprietor: owner IS the business · personally liable',
            'General partnership: partners liable, even for each other',
            'LLC: members NOT personally liable for business debts',
            'Corporation: shareholders NOT personally liable',
            'Entities are created by filing with the state',
          ],
        },
      },
      { say: 'A limited liability company, an LLC, is the common choice for small firms. Its owners, called members, risk only what they put in.' },
      { say: 'A corporation: shareholders own it, a board directs it, officers run it. A C corporation pays its own tax, then shareholders pay tax on dividends.' },
      { say: 'An LLC or an S corporation is usually a pass-through. Profits are taxed once, on the owners’ own returns. The tax choice matters as much as liability.' },
      {
        check: {
          ask: 'Dana and Lee own an LLC. It owes a supplier $50,000 but has only $5,000. They signed no personal guarantees. What can the supplier take?',
          replies: ['Dana’s house, since she is a member', 'Only what the LLC itself owns', 'Lee’s savings, since he is the other member', 'Nothing at all, because LLCs are not liable'],
          right: 1,
          why: 'The LLC is a separate person that owes the debt, so only its assets are at risk. A personal guarantee would change that. So can misconduct.',
        },
      },
      {
        say: 'But the shield has limits. A court can “pierce the veil” and reach the owners’ personal assets. It happens when the owners ignored the separation.',
        board: {
          title: 'When a court pierces the veil',
          lines: [
            'Commingling: personal and business money mixed',
            'Undercapitalized: far too little money to cover obvious risks',
            'Ignoring formalities: no records, no separate accounts',
            'Using the entity to commit fraud',
          ],
        },
      },
      {
        say: 'And no entity protects you from your own wrongdoing. If you personally cause harm, you can be sued as well as the company.',
      },
      {
        say: 'Now, agency. An agent is a person who acts for another, the principal. An employee who signs for the company is the company’s agent.',
        board: {
          title: 'Agency: acting for another',
          lines: [
            'Actual authority: what the principal really allowed',
            'Apparent authority: what a third party reasonably believes',
            'Respondeat superior: employer liable for employee’s torts',
            '  — if done within the scope of the job',
          ],
        },
      },
      { say: 'Apparent authority matters. A salesperson in uniform promises a discount he had no power to give. The customer may still hold the company to it.' },
      { say: 'Respondeat superior is Latin for “let the master answer.” A delivery employee runs a red light on his route. The company can be liable for the crash.' },
      {
        lab: {
          title: 'Employee or contractor?',
          at: 1,
          intro: 'Come to the interview table. Odette is hiring drivers for a delivery job, and the label matters a great deal. Help her sort it.',
          steps: [
            {
              do: 'Read the first applicant',
              see: 'Tomas would use the company’s van, follow its routes and its uniform rules, and work set shifts. The company would train him and set his pay by the hour.',
            },
            {
              do: 'Judge the first applicant',
              ask: 'Based on how much control the company has, is Tomas most likely an employee or a contractor?',
              replies: ['An employee', 'A contractor'],
              right: 0,
              why: 'Control is the heart of the test. Set shifts, the company’s van, its rules and hourly pay all point to an employee.',
            },
            {
              do: 'Read the second applicant',
              see: 'Priya has her own truck and business license. She sets her own hours, takes jobs from several companies, and bills each job at her own price.',
            },
            {
              do: 'Judge the second applicant',
              ask: 'Is Priya most likely an employee or a contractor?',
              replies: ['An employee', 'A contractor'],
              right: 1,
              why: 'She runs her own business: her own equipment, her own hours, several clients, her own prices. Those facts point to an independent contractor.',
            },
            {
              do: 'Think about the crash',
              ask: 'Both drivers cause a collision on a delivery. Which crash is the company MORE likely to be liable for?',
              replies: ['Priya’s, since she delivers for it', 'Tomas’s, since he is an employee on the job'],
              right: 1,
              why: 'Respondeat superior applies to employees in the scope of work. Independent contractors usually carry their own liability, though exceptions exist.',
            },
          ],
          record: 'In your own words: name three facts that point to “employee.”',
          after: 'Courts weigh the whole picture, not the label in the contract. Misclassifying a worker is expensive.',
        },
      },
      { say: 'Now the numbers. A sole proprietor’s shop owes $30,000 and has $8,000 in assets. He must find the other $22,000 himself.' },
      {
        solve: {
          title: 'How much can the supplier reach?',
          prompt: 'Maya and Raj run a general partnership. It owes a supplier $60,000, and its assets are worth $10,000. Raj has no money. How much can the supplier collect from Maya personally, after the partnership’s assets are used up?',
          answer: 50000,
          unit: 'dollars',
          accept: ['$50,000', '50000.00'],
          hints: [
            'Partners are personally liable for what the partnership cannot pay.',
            'The partnership’s own assets pay first: $60,000 − $10,000 leaves a shortfall.',
            'Raj cannot pay, so the supplier can look to Maya for the whole $50,000.',
          ],
          solution: 'Debt 60,000 − partnership assets 10,000 = 50,000 unpaid. Each general partner is liable for it, so the supplier can collect all $50,000 from Maya, who may then seek half back from Raj.',
          after: 'Now you see why people form LLCs. In an LLC the answer would be zero, absent a guarantee or veil piercing.',
        },
      },
      {
        check: {
          ask: 'A clerk in a store apron promises you $20 off a $400 tool. He had no power to discount. You rely on it. Which idea decides if the store is bound?',
          replies: ['Veil piercing', 'The statute of frauds', 'Apparent authority', 'Expectation damages'],
          right: 2,
          why: 'The apron makes it reasonable to think he speaks for the store. A small discount is the kind of thing a clerk might offer, so apparent authority is the question.',
        },
      },
      {
        note: {
          prompt: 'If you started a business tomorrow, which structure would you pick, and why? One or two sentences.',
          example: 'An LLC, because I would want a shield between my savings and the business’s debts.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the lawn business. With an LLC and a clean separation, the rock’s $4,000 stays with the company. Next, the law of work.' },
    ],
    recap: [
      'A sole proprietor and each general partner are personally liable for the business’s debts. LLC members and corporate shareholders are not, as a rule.',
      'A court can pierce the veil when owners mix funds, underfund the entity, ignore formalities or use it for fraud.',
      'A business is bound by agents acting with actual or apparent authority, and it is liable for employees’ torts within the scope of the job.',
    ],
    words: [
      { term: 'sole proprietorship', means: 'a business owned by one person with no legal line between them' },
      { term: 'general partnership', means: 'two or more owners running a business for profit, each personally liable' },
      { term: 'LLC', means: 'limited liability company: owners (members) are not personally liable for its debts' },
      { term: 'pass-through', means: 'taxed on the owners’ own returns rather than by the entity itself' },
      { term: 'piercing the veil', means: 'a court reaching the owners’ own assets because they ignored the entity’s separateness' },
      { term: 'agent', means: 'a person who acts for another, called the principal' },
      { term: 'apparent authority', means: 'power an agent seems to have, which can bind the principal' },
      { term: 'respondeat superior', means: 'the employer is liable for an employee’s torts within the scope of the job' },
    ],
    homework: {
      deed: 'Look up a small business’s legal name and structure',
      how: 'Pick a local business you use. Search your state’s Secretary of State business search for its name. Note whether it is an LLC, corporation or neither, who the registered agent is, and the date it was formed. Write three lines.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bus202-3',
    title: 'Employment law, IP and consumer protection',
    minutes: 13,
    goals: [
      'Say what at-will employment means and where it stops',
      'Tell copyright, patent, trademark and trade secret apart',
      'Describe how law protects customers from deceptive selling',
    ],
    steps: [
      {
        say: 'Today we cover three areas a working person runs into again and again: your job, your ideas, and your customers.',
        board: {
          title: 'Lesson 3: Work, Ideas, Customers',
          lines: [
            'Employment: at-will, and where it stops',
            'Intellectual property: four kinds',
            'Consumer protection: deception and warranties',
          ],
        },
      },
      { say: 'Your first job offer will likely say “at-will.” That means either side can end the job at any time, for almost any reason.' },
      { say: 'Almost. Nearly every state uses at-will, but the law forbids ending a job for the wrong reasons.' },
      {
        say: 'These are the main limits on at-will. HR 302 covers them in depth. Today you get the map.',
        board: {
          title: 'At-will has limits',
          lines: [
            'No firing for race, sex, religion, age, disability…',
            'No firing in retaliation for a complaint or a legal claim',
            'No firing for jury duty or a workers’ comp claim',
            'No firing that breaks a contract or a public-policy rule',
          ],
        },
      },
      { say: 'Federal law also sets pay and safety floors: a minimum wage, overtime for most hourly workers, and workplace safety rules.' },
      {
        check: {
          ask: 'A worker tells the state labor department her employer skipped overtime pay. Two weeks later she is fired “at will.” What is the issue?',
          replies: ['None: at-will allows any reason', 'Possible retaliation, which the law forbids', 'Only a problem if she had a contract', 'Only a problem if she is over 40'],
          right: 1,
          why: 'At-will does not allow retaliation for asserting wage rights. The timing is a red flag. Courts look at whether the firing was really about her complaint.',
        },
      },
      { say: 'Now ideas. Intellectual property, or IP, is property you cannot touch: creations of the mind. There are four main kinds.' },
      {
        say: 'Learn the four by what each one protects.',
        board: {
          title: 'The four kinds of IP',
          lines: [
            'Copyright: creative expression (songs, books, code, photos)',
            'Patent: a new, useful invention',
            'Trademark: a name or logo that identifies a seller',
            'Trade secret: valuable information kept confidential',
          ],
        },
      },
      { say: 'Copyright starts the moment you put your work in a fixed form, like writing it down. No registration is needed to own it.' },
      { say: 'But a U.S. work must be registered before its owner can sue over a copy. Registering early also helps with damages.' },
      { say: 'Copyright protects expression, not ideas. For works by an individual, it lasts for the author’s life plus 70 years in the U.S.' },
      { say: 'A work made for hire is different. If an employee makes it as part of the job, the employer owns the copyright, not the employee.' },
      { say: 'A utility patent covers a new, useful and non-obvious invention. It lasts 20 years from filing, and you must apply to the patent office.' },
      { say: 'A trademark protects what customers use to tell sellers apart: a name, a logo, a slogan. It can last as long as it is used in business.' },
      { say: 'A trade secret has no registration. It is protected only while it stays secret and the owner takes reasonable steps to guard it.' },
      {
        lab: {
          title: 'Which kind of protection?',
          at: 0,
          intro: 'Come to the demonstration table. Five items are on display. Tell me which kind of IP each one is built on.',
          steps: [
            {
              do: 'Pick up the cookbook',
              ask: 'A baker writes a cookbook with her own recipes’ instructions and photos. What protects the book as a work?',
              replies: ['Copyright', 'A patent', 'A trademark'],
              right: 0,
              why: 'The text and photos are creative expression, so they are copyrighted the moment they are fixed. A bare list of ingredients is not protected by copyright.',
            },
            {
              do: 'Pick up the swoosh',
              ask: 'A shoe company’s curved logo on every box tells you who made them. What protects it?',
              replies: ['Copyright only', 'A trademark', 'A trade secret'],
              right: 1,
              why: 'A logo that identifies the source of goods is a trademark. It stays protected as long as the company keeps using it as a brand.',
            },
            {
              do: 'Pick up the sealed envelope',
              ask: 'A soda maker keeps its exact formula locked away and tells only two people. What protects it?',
              replies: ['A trade secret', 'A patent', 'A copyright'],
              right: 0,
              why: 'Valuable information kept secret with reasonable care is a trade secret. A patent would require publishing the invention.',
            },
            {
              do: 'Pick up the new gadget',
              ask: 'An engineer invents a new kind of water filter and wants 20 years of exclusive rights. What does she need?',
              replies: ['A trademark', 'A patent', 'Nothing: she gets it automatically'],
              right: 1,
              why: 'Utility patents protect inventions for 20 years from filing, but only after an application and examination. Nothing about it is automatic.',
            },
            {
              do: 'Pick up the song',
              ask: 'You want to put a popular song in your video for a company’s ad. What is the safe step?',
              replies: ['Use ten seconds, which is always fine', 'Get permission or a license', 'Credit the singer in the caption'],
              right: 1,
              why: 'There is no safe number of seconds, and credit is not permission. A commercial use of someone’s copyrighted song needs a license.',
            },
          ],
          record: 'In your own words: why would a company choose a trade secret over a patent?',
          after: 'Good. Each kind has a different trigger, term and cost. That is how lawyers choose between them.',
        },
      },
      {
        check: {
          ask: 'A founder says, “I will patent my company’s name so no one can copy it.” What is wrong with that plan?',
          replies: ['Nothing: patents protect names', 'A name is protected by a trademark, not a patent', 'Names cannot be protected at all', 'It needs a trade secret, not a patent'],
          right: 1,
          why: 'Patents cover inventions. A name that identifies a seller is a trademark. Names are protected when used in business and can be registered.',
        },
      },
      {
        say: 'Third area: customers. Federal law bans unfair or deceptive practices. The FTC enforces it, and states have their own versions.',
        board: {
          title: 'Consumer protection basics',
          lines: [
            'Ads must be truthful and not misleading',
            'Express warranty: a promise the seller makes',
            'Implied warranty of merchantability: fit for ordinary use',
            '“As is” can disclaim implied warranties, if conspicuous',
          ],
        },
      },
      { say: 'An express warranty is anything the seller promises: “lasts five years.” An implied one comes automatically for goods sold by a merchant.' },
      {
        code: {
          title: 'Advise a friend about a song',
          kind: 'write',
          prompt: 'Your friend runs a small bakery and wants to use a famous song in the ad she will post on social media. In two to four sentences, tell her whether she can, and what she should do.',
          starter: '',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names copyright or the song’s owner', uses: '\\b(copyright|licen[sc]e|licen[sc]ing|permission|rights holder|owner)\\b', flags: 'i' },
            { name: 'Says what to do instead', uses: '\\b(get|ask|buy|pay|use|try|choose|find)\\b', flags: 'i' },
            { name: 'Does not say any short clip is always fine', lacks: '\\b(always fine|always ok|always okay|no problem|safe to use)\\b', flags: 'i' },
          ],
          hints: [
            'Think about who owns a song, and what a business ad is.',
            'Say what she needs before using it, or what she could use instead.',
          ],
          solution: 'She should not just use it: the song is protected by copyright, and a business ad needs permission. She can ask for a license, or choose royalty-free music that already allows it.',
          review: 'Looks for: copyright or a license named, a clear no-or-not-yet, and a practical alternative, with no myth about a safe number of seconds.',
          after: 'Good advice. Royalty-free and licensed libraries exist for exactly this.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “I had the idea first, so I own it.” Explain what copyright and patents actually protect.',
          look: ['expression', 'idea', 'invention', 'patent'],
          model: 'Copyright protects the way a work is expressed, not the underlying idea. A patent can protect a new and useful invention, but only after you apply, and a secret idea alone gets neither.',
        },
      },
    ],
    recap: [
      'At-will means either side can end the job, but never for an illegal reason such as discrimination or retaliation.',
      'Copyright protects expression, a patent a new invention for 20 years, a trademark a brand, a trade secret information kept secret.',
      'Sellers may not deceive customers, and goods carry express and implied warranties.',
    ],
    words: [
      { term: 'at-will employment', means: 'either side may end the job at any time, for any lawful reason' },
      { term: 'retaliation', means: 'punishing someone for using a legal right or making a complaint' },
      { term: 'copyright', means: 'protection for original creative work, from the moment it is fixed' },
      { term: 'work made for hire', means: 'a work an employee makes on the job, owned by the employer' },
      { term: 'patent', means: 'a right to exclude others from a new invention, 20 years from filing' },
      { term: 'trademark', means: 'a name, logo or slogan that identifies who sells a product' },
      { term: 'trade secret', means: 'confidential information that has value because it is secret' },
      { term: 'implied warranty', means: 'a promise the law adds to a sale, such as being fit for ordinary use' },
    ],
    homework: {
      deed: 'Check a product’s trademark and a song’s license',
      how: 'Search the U.S. Patent and Trademark Office’s trademark database for a brand you buy and note its registration status. Then look at the license page of one free-music or photo site you might use and write down two things it allows and one it does not.',
      link: 'https://www.uspto.gov/trademarks',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bus202-4',
    title: 'Ethics at work: decisions under pressure',
    minutes: 13,
    goals: [
      'Say why legal and ethical are not the same thing',
      'Look at a dilemma through three lenses',
      'Work through a hard choice in clear steps',
    ],
    steps: [
      {
        say: 'You know the law. Now the harder part. This lesson is about choices where the rules run out, or where someone is pushing you.',
        board: {
          title: 'Lesson 4: Ethics Under Pressure',
          lines: [
            'Legal is not the same as right',
            'Three lenses',
            'A method for hard choices',
            'Pressure, and how good people slip',
          ],
        },
      },
      { say: 'Here is a case from my HR years. A manager asks a new hire to backdate a form so a deadline looks met. What do you do?' },
      { say: 'Backdating may or may not be illegal. Either way, many people feel the knot in the stomach. That feeling is ethics asking for a say.' },
      { say: 'The law is a minimum. It tells you what you must not do. Ethics asks what you owe to the people your choice touches.' },
      { say: 'Something can be legal and wrong, like lying to a friend. And something can be right even when it is risky, like reporting a safety fault.' },
      {
        say: 'To think it through, use three lenses. Each one asks a different question about the same choice.',
        board: {
          title: 'Three lenses',
          lines: [
            'Outcomes: who is helped and harmed, and how much?',
            'Duties: what promises, rights and rules apply?',
            '  Would it be fair if everyone did this?',
            'Character: what would a person I respect do?',
          ],
        },
      },
      { say: 'If all three agree, the choice is easy. When they disagree, you have a true dilemma, and you slow down.' },
      {
        check: {
          ask: 'A manager wants to hide a product defect to protect 50 jobs. Which lens leads you to ask, “What do we owe the customers who trust us?”',
          replies: ['Outcomes', 'Duties', 'Character', 'None of them'],
          right: 1,
          why: 'Duties looks at promises, rights and honesty we owe others. Outcomes would weigh harms and benefits. Character asks who you want to be.',
        },
      },
      {
        say: 'A dilemma under pressure goes wrong fast. So use steps, even a rough version in your head.',
        board: {
          title: 'Six steps for a hard choice',
          lines: [
            '1. Get the facts. What do I actually know?',
            '2. Who is affected? Name them.',
            '3. List options, at least three, not just yes or no.',
            '4. Test each: law, policy, three lenses, front-page test.',
            '5. Decide, and act. 6. Review what happened.',
          ],
        },
      },
      { say: 'The front-page test: would I be comfortable if my choice and reasons were on the front page tomorrow, read by my family and my boss?' },
      {
        say: 'Why do good people go wrong? A criminologist, Donald Cressey, described a triangle of three things that tend to show up together.',
        board: {
          title: 'The fraud triangle (Cressey)',
          lines: [
            'Pressure: a target, a debt, a fear',
            'Opportunity: a chance no one will see',
            'Rationalization: “everyone does it,” “just this once”',
            'Remove one side and the wrong choice gets harder',
          ],
        },
      },
      { say: 'Pressure: a target or a fear. Opportunity: a chance no one would see. Rationalization: “everyone does it,” “just this once.”' },
      { say: 'In 2016 Wells Fargo paid $185 million in fines after employees, under heavy sales pressure, opened accounts customers never asked for.',
        board: {
          title: 'A real case: pressure at scale',
          lines: [
            'Sales quotas were very high',
            'Some employees opened accounts customers never asked for',
            '2016: the bank was fined $185 million',
            'Pressure plus opportunity plus excuses',
          ],
        },
      },
      {
        lab: {
          title: 'A hard call at the interview table',
          at: 1,
          intro: 'Come to the interview table. Odette has a real-feeling problem and wants you to talk it through with her before she acts.',
          steps: [
            {
              do: 'Hear Odette’s problem',
              see: 'Odette’s manager says, “Tell the candidate the job is remote. It probably will be, someday.” The role is actually in the office for at least a year. The candidate has said she cannot move.',
            },
            {
              do: 'Test it on duties',
              ask: 'Which duty is at stake if Odette says the job is remote?',
              replies: ['Honesty to the candidate', 'Loyalty to the manager only', 'No duty: it is just recruiting'],
              right: 0,
              why: 'A knowingly false statement that the candidate will rely on breaks a duty of honesty. It may also be legally risky, as a misrepresentation.',
            },
            {
              do: 'Test it on outcomes',
              ask: 'What is the likely outcome if the false claim works?',
              replies: ['Everyone is better off', 'The candidate may move or quit a job on a false promise', 'Nothing happens'],
              right: 1,
              why: 'She could uproot her life, then find out. The company then faces a quick resignation, a damaged reputation and possibly a legal claim.',
            },
            {
              do: 'List a third option',
              ask: 'Besides “do it” and “refuse,” which option is the best third path?',
              replies: ['Tell the candidate the truth, and ask the manager about real remote options', 'Quietly leave the question out', 'Tell the candidate to ask someone else'],
              right: 0,
              why: 'A good third option solves the problem: Odette stays honest, gives the manager a chance to fix it, and keeps the candidate’s trust.',
            },
          ],
          record: 'In your own words: which lens helped most, and which option would you take?',
          after: 'That is the method. Facts, people, options, tests. It takes ten minutes and saves careers.',
        },
      },
      { say: 'Two pressure points at work. A conflict of interest: your personal gain could bend your judgment. Disclose it, and let others decide.' },
      { say: 'And reporting wrongdoing. Start with a normal channel: your manager, HR or a hotline. Federal law protects some whistleblowers, and states add more.' },
      {
        code: {
          title: 'Work the six steps',
          kind: 'write',
          prompt: 'Your manager tells you to say a product has a feature it does not have, to close a sale before month-end. In 4 to 6 sentences, name the problem, reject one option, and say what you would do instead.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the problem (false, lie, mislead)', uses: '\\b(false|untrue|lie|lying|mislead|misleading|deceiv\\w*|dishonest)\\b', flags: 'i' },
            { name: 'Mentions the customer', uses: '\\b(customer|buyer|client)\\b', flags: 'i' },
            { name: 'Says what you would do instead', uses: '\\b(instead|rather than|I would|I’d|I will|I’ll)\\b', flags: 'i' },
            { name: 'Names someone to talk to or a better option', uses: '\\b(manager|supervisor|compliance|HR|policy|honest|truth)\\w*', flags: 'i' },
          ],
          hints: [
            'Start with the facts: the feature does not exist, and the customer would rely on the claim.',
            'List more than two options. For example: lie, refuse, or tell the truth and ask for help.',
          ],
          solution: 'The problem is that I would be telling the customer something false, and she would buy on that basis. One option is to say it and hope no one notices, but that is dishonest and could be fraud. I would instead tell her the truth about what the product does and ask my manager how to offer her a real alternative. If pressure continues, I would raise it with HR or compliance.',
          review: 'Looks for: the false claim named, the customer as the person harmed, more than one option, one rejected, and a concrete honest alternative.',
          after: 'Clear and honest, and you gave the manager a way out. That is a good habit.',
        },
      },
      {
        check: {
          ask: 'After a bad quarter your boss says, “Just this once, round the numbers up. Everyone does it.” In Cressey’s triangle, “everyone does it” is which side?',
          replies: ['Pressure', 'Opportunity', 'Rationalization', 'Capacity'],
          right: 2,
          why: 'Rationalization is the story we tell ourselves so the wrong thing feels acceptable. The bad quarter is the pressure, and unaudited numbers the opportunity.',
        },
      },
      {
        note: {
          prompt: 'Write one line you would say to a boss who pressures you to do something you think is wrong.',
          example: 'I want to help hit the goal, but I can’t say that. Can we find a way that is true?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The law is a minimum. Ethics asks what you owe to the people your choice affects.',
      'Look through outcomes, duties and character, and use the six steps: facts, people, options, tests, decide, review.',
      'Pressure, opportunity and rationalization together lead good people wrong. Remove one side and the wrong choice gets harder.',
    ],
    words: [
      { term: 'ethics', means: 'thinking about what we owe one another, beyond what the law demands' },
      { term: 'dilemma', means: 'a choice where the right things to do pull in different directions' },
      { term: 'stakeholder', means: 'anyone affected by a decision' },
      { term: 'conflict of interest', means: 'a personal interest that could bend your judgment' },
      { term: 'rationalization', means: 'an excuse that makes a wrong choice feel acceptable' },
      { term: 'whistleblower', means: 'a person who reports wrongdoing inside an organization' },
    ],
    homework: {
      deed: 'Write up one real ethical choice using the six steps',
      how: 'Think of a real choice you faced at work or school where the right thing was not obvious. On paper, go through the six steps: facts, who was affected, three options, the tests, what you chose, and what you would do again.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Sofia emails an offer to sell her used car for $4,000. Before Ben replies, she tells him she is no longer selling. Ben then writes, “I accept.” What is the result?',
    replies: ['A contract, because he accepted in writing', 'No contract: the offer was withdrawn first', 'A contract, because her offer was in writing', 'A contract once he pays'],
    right: 1,
    why: 'An offer can be withdrawn at any time before it is accepted, unless it was paid to be kept open. Ben’s acceptance came too late.',
  },
  {
    ask: 'Which promise lacks consideration and so is generally not enforceable as a contract?',
    replies: ['“I will paint your fence for $200.”', '“Pay me $90 and the used drone is yours.”', '“I will give you my camera next month, no charge.”', '“I will mow your yard weekly if you pay $30 each time.”'],
    right: 2,
    why: 'A promise to give a gift gets nothing in exchange, so it is not bargained for. The others each trade something of value on both sides.',
  },
  {
    ask: 'A restaurant owner orally agrees to buy $8,000 of kitchen equipment. The seller denies the deal. What is the main problem?',
    replies: ['Oral agreements are never valid', 'The equipment is not real property', 'Business contracts must be notarized', 'Sales of goods of $500 or more generally need a writing'],
    right: 3,
    why: 'The UCC’s statute of frauds usually requires a signed writing for goods of $500 or more. Oral contracts are valid in many other cases.',
  },
  {
    ask: 'A catering company agrees to supply a wedding for $9,000. Its costs would be $6,500, of which $2,000 is already spent when the client wrongfully cancels. Its expectation damages are:',
    replies: ['$4,500', '$2,500', '$6,500', '$7,000'],
    right: 0,
    why: 'Unspent costs are 6,500 − 2,000 = 4,500. Damages = 9,000 − 4,500 = $4,500. That is the $2,500 profit plus the $2,000 already spent.',
  },
  {
    ask: 'Two friends run a bakery as a general partnership. It owes $40,000 but has $10,000 in assets, and one friend has no money. What can the supplier do about the rest?',
    replies: ['Collect nothing, since the bakery is the debtor', 'Collect only from the partner who signed', 'Collect the remaining $30,000 from the partner who has money', 'Split the loss evenly with no personal liability'],
    right: 2,
    why: 'General partners are personally liable, so a creditor can reach any partner for what the partnership cannot pay.',
  },
  {
    ask: 'Which behavior most increases the chance that a court “pierces the veil” of a one-owner LLC?',
    replies: ['Buying business insurance', 'Paying personal bills from the LLC’s bank account', 'Filing annual reports with the state', 'Keeping separate accounting records'],
    right: 1,
    why: 'Commingling personal and business funds shows the owner treats the LLC as an extension of himself, which is a leading reason courts ignore the shield.',
  },
  {
    ask: 'A courier company’s employee, on his route, runs a stop sign and injures a pedestrian. Which doctrine most directly makes the company liable?',
    replies: ['Respondeat superior', 'Consideration', 'Specific performance', 'The statute of frauds'],
    right: 0,
    why: 'Respondeat superior holds an employer liable for an employee’s torts within the scope of the job.',
  },
  {
    ask: 'A designer on salary makes a logo as part of her job for her employer. Who generally owns the copyright?',
    replies: ['The designer, because she made it', 'Nobody, until it is registered', 'The customer who sees it', 'The employer, as a work made for hire'],
    right: 3,
    why: 'Work an employee creates within the scope of the job is a work made for hire, owned by the employer. Registration is not required for ownership.',
  },
  {
    ask: 'A company protects the exact recipe for its sauce by never publishing it and limiting who can see it. Which IP does it rely on?',
    replies: ['A trade secret', 'A utility patent', 'A trademark', 'A copyright on the sauce'],
    right: 0,
    why: 'Information with value that stays secret through reasonable steps is a trade secret. A patent would require disclosing it.',
  },
  {
    ask: 'A manager wants an employee to tell a client a delivery date the team knows it cannot meet. Which approach best fits the six steps?',
    replies: ['Say yes and hope for the best', 'Refuse and say nothing more', 'State the real date, explain why, and propose alternatives', 'Let the client find out later'],
    right: 2,
    why: 'Honest facts plus an alternative option respect the client and still help the company. Silence and false promises both risk harm and lost trust.',
  },
];
