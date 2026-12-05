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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bus202-5',
    title: 'Spotting the issues in a messy deal',
    minutes: 12,
    goals: [
      'Walk a messy deal through five questions in order',
      'Tell a counteroffer from an acceptance',
      'Say what a final writing does to earlier talk',
    ],
    steps: [
      {
        say: 'Welcome back. You know the elements of a contract. Today you use them on messy deals, the way a manager or a lawyer’s assistant must.',
        board: {
          title: 'Lesson 5: Spotting the Issues',
          lines: [
            'Five questions for any deal',
            'Counteroffers: when “yes, but” is a no',
            'What a final writing does to earlier talk',
            'Mistakes to catch in your own work',
          ],
        },
      },
      { say: 'A messy deal never announces its problem. You find it by asking the same questions, in the same order, every time.' },
      {
        say: 'Here is the order. Use it on every case in this class, and on every deal you meet at work.',
        board: {
          title: 'Issue-spotting: five questions, in order',
          lines: [
            '1. Who promised what to whom?',
            '2. Offer and acceptance: did the terms match?',
            '3. Did both sides give something of value?',
            '4. Any trouble with writing, capacity or legality?',
            '5. Rule + facts = result. Say it in one sentence.',
          ],
        },
      },
      { say: 'Worked case. Rosa, a photographer, emails a shopkeeper: “I’ll shoot your shop for $500, ready Friday.” Tom replies: “Great, but $400, by Wednesday.”' },
      { say: 'Walk it through. Rosa made an offer. Tom did not accept it. He changed the price and the date, so he made a counteroffer, and her offer is gone.' },
      { say: 'Rosa answers, “Fine, $400, Friday.” That changes his date, so it is another counteroffer. No contract yet, until someone accepts the latest terms.' },
      { say: 'One note: for sales of goods the UCC is more relaxed about changed terms. A photo shoot is a service, so the old rule applies.' },
      {
        check: {
          ask: 'Rosa’s last message was “Fine, $400, Friday.” Tom now writes, “Perfect, thank you.” Is there a contract?',
          replies: ['No: the counteroffers cancelled each other', 'Yes: Tom accepted Rosa’s latest offer', 'No: a photo job must be signed', 'Yes, but only at the first price of $500'],
          right: 1,
          why: 'Each counteroffer ended the offer before it. Rosa’s last message was the live offer, and Tom accepted it as written. A photo job needs no signed paper.',
        },
      },
      {
        say: 'Now words. Once a deal is in a final writing, earlier talk usually cannot contradict it. Here are the ideas that decide arguments about wording.',
        board: {
          title: 'When the deal is in writing',
          lines: [
            'Merger clause: “this paper is the whole agreement”',
            'Parol evidence rule: earlier talk cannot contradict it',
            'Unclear wording is often read against its writer',
            'A clause may require changes to be in writing',
          ],
        },
      },
      { say: 'If a salesman says aloud, “Installation is free,” and the contract is silent, a merger clause may leave you unable to enforce his promise.' },
      { say: 'The fix is simple. If it matters to you, get it into the paper before you sign. A promise that is only spoken is the first one to vanish.' },
      {
        check: {
          ask: 'A rep says aloud the price includes a two-year service plan. The signed contract has a merger clause and omits it. What is the main problem?',
          replies: ['The oral promise may not be enforceable', 'Oral promises beat the paper', 'The clause is void', 'There was no consideration'],
          right: 0,
          why: 'A merger clause says the writing is the whole deal, so earlier spoken promises that add to it are usually shut out. Ask for the plan to be written in.',
        },
      },
      { say: 'Your turn. At the demonstration table are three small cases. Use the five questions on each one.' },
      {
        lab: {
          title: 'Three small deals',
          at: 0,
          intro: 'Come to the demonstration table. Three deals are laid out. For each, tell me what the law would likely say.',
          steps: [
            {
              do: 'Read the lawn deal',
              ask: 'Kim says, “I’ll mow your lawn all summer for $30 a week.” Lou says, “Deal.” Is it enforceable without a signed paper?',
              replies: ['No: it needs a signature', 'No: it lasts too long for an oral deal', 'Yes: offer, acceptance, and money for work'],
              right: 2,
              why: 'A summer’s work can be finished within a year, so the writing rule does not apply. Each side gives something. It is a contract, though a text would be easier to prove.',
            },
            {
              do: 'Read the tutor deal',
              ask: 'Ana offers to tutor Dev on Saturday for $40 an hour. Dev replies, “I’ll take it, but on Sunday.” What is Dev’s reply?',
              replies: ['An acceptance, so there is a contract', 'A counteroffer, so there is no contract yet', 'Nothing: the date is a small detail'],
              right: 1,
              why: 'Tutoring is a service, so the common-law rule applies. A changed term makes his reply a counteroffer. Ana can accept it, but until she does there is no deal.',
            },
            {
              do: 'Read the lease deal',
              ask: 'A landlord says aloud, “You can have the apartment for two years at $900 a month.” The tenant agrees. Is it safely enforceable?',
              replies: ['Yes: spoken deals are always enforceable', 'Probably not: a lease over a year should be in writing', 'Yes, if the tenant is an adult'],
              right: 1,
              why: 'The statute of frauds covers interests in land, and leases longer than a year are commonly covered. Put a two-year lease in writing.',
            },
          ],
          record: 'In your own words: which of the five questions caught each problem?',
          after: 'Good. Notice that none of the three needed more law than you already had. The skill is the order of questions.',
        },
      },
      {
        say: 'Now the mistakes I saw most in my trainees’ work. Look for them in your own.',
        board: {
          title: 'Mistakes to catch in your own work',
          lines: [
            'Treating a counteroffer as an acceptance',
            'Forgetting a promised gift has no consideration',
            'Checking one element and then stopping',
            'Skipping the writing rule for land and big sales',
            'Giving a result with no rule behind it',
          ],
        },
      },
      { say: 'To check yourself, say the result, then name the one element or rule that decides it. If you cannot name it, you guessed.' },
      {
        code: {
          title: 'Analyze a deal in your own words',
          kind: 'write',
          prompt: 'Ana texts Ben, “I’ll sell my used laptop for $300.” Ben replies, “I’ll give you $250.” Ana answers, “No.” Ben then texts, “OK, I’ll pay $300.” In 3 to 5 sentences, say whether a contract exists and why.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the counteroffer', uses: 'counter\\s?offer', flags: 'i' },
            { name: 'Says the first offer ended', uses: '\\b(reject\\w*|ended|ends|gone|dead|terminat\\w*|lapsed|expired)\\b', flags: 'i' },
            { name: 'Reaches a result: no contract yet', uses: '\\b(no contract|not a contract|no valid contract|not yet|no deal)\\b', flags: 'i' },
          ],
          hints: [
            'Ben’s “$250” did more than haggle. Ask what it did to Ana’s original offer.',
            'Ben’s last text is a fresh offer. Say who can accept it.',
          ],
          solution: 'Ana made an offer at $300. Ben’s reply of $250 was a counteroffer, and a counteroffer rejects the original offer, so Ana’s offer ended. His last text cannot accept an offer that is gone. There is no contract yet. His last text is a new offer, and Ana can accept it.',
          review: 'Looks for: counteroffer named, the original offer ended by it, a clear result of no contract yet, and the last text seen as a new offer.',
          after: 'Clean. You named the rule and the fact that decides it. That is the whole habit.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “He said yes, but on Sunday, so we have a deal.” Explain why that is not an acceptance.',
          look: ['counteroffer', 'terms', 'offer', 'reject'],
          model: 'An acceptance must agree to the terms offered. Changing the day is a counteroffer. It rejects the first offer and makes a new one, and the other side must accept that.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time the deal breaks, and you count what it cost. That is where the money is decided.' },
    ],
    recap: [
      'Ask five questions in order: who promised what, offer and acceptance, consideration, writing or capacity or legality, then the result.',
      'A reply that changes a term is a counteroffer. It rejects the first offer, so no contract exists until someone accepts the latest terms.',
      'A final writing with a merger clause usually shuts out earlier spoken promises, so get anything that matters into the paper.',
    ],
    words: [
      { term: 'counteroffer', means: 'a reply that changes the terms; it rejects the first offer and makes a new one' },
      { term: 'merger clause', means: 'a clause saying the written contract is the whole agreement' },
      { term: 'parol evidence rule', means: 'the rule that earlier talk usually cannot contradict a final writing' },
      { term: 'issue-spotting', means: 'walking a set of facts through the legal questions to find what decides it' },
    ],
    homework: {
      deed: 'Walk one real deal of yours through the five questions',
      how: '1. Pick a real deal: a gym plan, a used-item purchase, a job offer or a lease.\n2. On paper, answer the five questions in order, with one line each.\n3. Mark any promise made aloud that is not in the paper.\n4. Write the result in one sentence, and the element that decides it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bus202-6',
    title: 'Breach, damages and the duty to mitigate',
    minutes: 13,
    goals: [
      'Tell a material breach from a minor one',
      'Work out damages with cover, and with mitigation',
      'Say when a damages clause is a penalty',
    ],
    steps: [
      {
        say: 'You counted damages once in lesson 1. Real disputes add wrinkles: some breaches are bigger than others, and the hurt side has to limit its loss.',
        board: {
          title: 'Lesson 6: Breach and Damages',
          lines: [
            'Material and minor breach',
            'Cover: counting a buyer’s loss',
            'Mitigation: limiting the loss',
            'Damages written into the contract',
          ],
        },
      },
      {
        say: 'First, how big was the breach? It decides whether you may stop doing your own part.',
        board: {
          title: 'Not every breach is equal',
          lines: [
            'Material breach: goes to the heart of the deal',
            '  the other side may stop performing and sue',
            'Minor breach: a small flaw in performance',
            '  the other side must still perform, and may sue for loss',
          ],
        },
      },
      { say: 'A painter paints the whole house the right color but misses one closet door. That is minor. The owner pays, less the cost of fixing the door.' },
      { say: 'A painter paints the house purple when the contract said white. That goes to the heart of the deal. The owner may refuse to pay and claim damages.' },
      {
        check: {
          ask: 'A caterer delivers a wedding’s food on time and as ordered, except the napkins are the wrong shade of blue. Which is this?',
          replies: ['A material breach: the client may refuse to pay', 'A minor breach: the client still pays, less any loss', 'No breach: color never matters', 'A void contract'],
          right: 1,
          why: 'The heart of the deal, the food, was delivered. The napkins are a small flaw, so the client pays less any real loss and does not get to walk away.',
        },
      },
      { say: 'Now counting. For goods, the UCC gives a plain method. A buyer whose seller fails to deliver can buy a substitute. That purchase is called cover.' },
      {
        say: 'The buyer claims the extra cost of the substitute, plus the small costs of getting it. It is a subtraction.',
        board: {
          title: 'Cover, for a buyer',
          lines: [
            'Damages = substitute price − contract price',
            '         + incidental costs (shipping, phone calls)',
            'Do it on the total, not just per unit',
            'Costs saved by the breach are subtracted',
          ],
        },
      },
      {
        solve: {
          title: 'Count the buyer’s loss with cover',
          prompt: 'A bakery contracts to buy 500 trays at $12 each. The seller fails to deliver. The bakery buys 500 substitute trays at $14.50 each and spends $300 on rush shipping. What are its damages?',
          answer: 1550,
          unit: 'dollars',
          accept: ['$1,550', '1550.00'],
          hints: [
            'Find the extra cost per tray: $14.50 − $12.00.',
            'Multiply the extra cost per tray by 500 trays.',
            'Add the $300 of incidental shipping: 500 × $2.50 + $300.',
          ],
          solution: 'Extra per tray = 14.50 − 12.00 = 2.50. For 500 trays: 1,250. Add incidental costs of 300: 1,250 + 300 = $1,550.',
          after: 'Right. Notice the baker is not paid the whole $7,250 she spent. She is paid only the extra she had to spend.',
        },
      },
      { say: 'Cover is fair only when the substitute is bought in good faith, promptly, at a reasonable price. A buyer cannot run up the bill.' },
      {
        say: 'Next, a duty that surprises people. A person hurt by a breach must make reasonable efforts to limit the loss. That is mitigation.',
        board: {
          title: 'Mitigation: the hurt side must limit the loss',
          lines: [
            'A seller who is not paid should try to resell',
            'In most states a landlord must try to re-let',
            'The effort must be reasonable, not heroic',
            'Loss you could easily have avoided is not paid',
          ],
        },
      },
      { say: 'Example. A tenant leaves with six months left at $1,500 a month. The landlord must try to re-let, and any rent he gets shrinks his loss.' },
      {
        solve: {
          title: 'Count a landlord’s loss with mitigation',
          prompt: 'A tenant leaves with six months left on a lease at $1,500 a month. The landlord advertises at once. The unit sits empty two months, then a new tenant rents it for the last four months at $1,300 a month. What is the landlord’s loss, ignoring other costs?',
          answer: 3800,
          unit: 'dollars',
          accept: ['$3,800', '3800.00'],
          hints: [
            'Two months were empty. Each lost the full $1,500.',
            'For the last four months he got $1,300 instead of $1,500. How much short each month?',
            'Loss = 2 × 1,500 + 4 × 200 = 3,000 + 800.',
          ],
          solution: 'Empty months: 2 × 1,500 = 3,000. Lower rent months: 4 × (1,500 − 1,300) = 4 × 200 = 800. Total loss = 3,000 + 800 = $3,800. Check: owed 9,000, received 4 × 1,300 = 5,200, short 3,800.',
          after: 'Yes. Had he never advertised, a court could say he should have avoided much of that loss. The details of this duty vary by state.',
        },
      },
      {
        check: {
          ask: 'A landlord whose tenant left never advertises the unit, then sues for all the remaining rent. In most states, what is his weak point?',
          replies: ['He did not make reasonable efforts to re-let', 'He sued in his own name', 'Leases cannot be breached', 'He may not claim any rent'],
          right: 0,
          why: 'Most states expect a landlord to try to limit the loss. Sitting on an empty unit can cut what he recovers. State rules differ, so check yours.',
        },
      },
      {
        say: 'One more wrinkle. Some contracts name the damages in advance. These clauses are fair only when they are a forecast, not a threat.',
        board: {
          title: 'Liquidated damages',
          lines: [
            'A sum agreed in advance for a breach',
            'Enforced: a reasonable forecast of a loss hard to measure',
            'Not enforced: a penalty far above any likely loss',
            'Test it as of the day of signing',
          ],
        },
      },
      {
        check: {
          ask: 'A $12,000 website contract says the designer pays $5,000 for each day the site is late. A court is most likely to treat this as:',
          replies: ['A fair forecast of loss', 'A penalty, so it will not be enforced as written', 'Enforced because both sides signed', 'Void only if it is oral'],
          right: 1,
          why: 'A lateness charge of nearly half the price per day is far out of line with any likely loss, so a court will probably call it a penalty. A modest daily charge would likely stand.',
        },
      },
      { say: 'One idea ties this together: damages make the hurt side whole. They never punish the other side, and they never pay a bonus.' },
      { say: 'To check damages work, ask three things. Right prices compared? Costs the breach saved subtracted? A duty to limit the loss applied?' },
      {
        note: {
          prompt: 'Describe a time someone could have limited a loss but did not. What would mitigation have looked like?',
          example: 'A friend lost a deposit because he ignored the refund deadline. Mitigating would have meant asking for the refund the week he changed his mind.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, we choose a business structure with real numbers, and learn the habits that keep its protection.' },
    ],
    recap: [
      'A material breach goes to the heart of the deal and lets the other side stop performing. A minor breach does not.',
      'A buyer’s damages with cover are the substitute price minus the contract price, plus incidental costs.',
      'The hurt side must make reasonable efforts to limit its loss. A damages clause that is a penalty, not a forecast, will not be enforced.',
    ],
    words: [
      { term: 'material breach', means: 'a failure that goes to the heart of the deal and excuses the other side' },
      { term: 'cover', means: 'a buyer’s purchase of a substitute after the seller fails to deliver' },
      { term: 'incidental costs', means: 'small extra costs caused by the breach, such as rush shipping' },
      { term: 'mitigation', means: 'the duty to make reasonable efforts to limit the loss from a breach' },
      { term: 'liquidated damages', means: 'a sum agreed in advance as the damages for a breach' },
      { term: 'penalty', means: 'a damages clause so large that it is a threat, so courts will not enforce it' },
    ],
    homework: {
      deed: 'Find the breach and cancel terms in one contract of yours',
      how: '1. Take a real contract or terms page: a lease, a phone plan, a gym membership or a ticket purchase.\n2. Find the clause on late fees or early cancellation.\n3. Do the math: what would you owe if you broke it tomorrow?\n4. Write one line on whether the charge looks like a fair forecast or a penalty, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bus202-7',
    title: 'Choosing a structure and keeping the shield',
    minutes: 13,
    goals: [
      'Pick a structure for a case using risk, owners and tax',
      'Work out what double taxation and a guarantee cost',
      'List the habits that keep limited liability',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the four structures. Now you choose one for a real situation, using numbers, as founders and their advisers do.',
        board: {
          title: 'Lesson 7: Choosing a Structure',
          lines: [
            'Questions that decide a structure',
            'Double tax and pass-through, in numbers',
            'Personal guarantees',
            'Habits that keep the shield',
          ],
        },
      },
      {
        say: 'There is no best structure, only a best fit. These five questions point you toward it.',
        board: {
          title: 'Questions that decide a structure',
          lines: [
            'How much harm could the business cause?',
            'How many owners, and who are they?',
            'Will it take money from investors?',
            'How will profit be taxed?',
            'What does the state charge to form and keep it?',
          ],
        },
      },
      { say: 'A babysitter earning $3,000 a year creates little risk. A roofing crew faces falls and lawsuits. More risk makes a shield more worth its cost.' },
      { say: 'Investors usually want a corporation, often a C corporation, because stock is easy to issue. Two friends opening a shop often choose an LLC.' },
      { say: 'Cost matters too. States charge to form an LLC, from under $100 to several hundred dollars, and some add a yearly fee. Check your own state’s site.' },
      {
        say: 'Now tax, in outline. Rates change, so the numbers below are practice values. An accountant runs the real ones.',
        board: {
          title: 'Double tax versus pass-through',
          lines: [
            'C corporation: pays tax on profit',
            '  shareholders pay again on dividends',
            'LLC or S corporation: usually pass-through',
            '  profit is taxed on the owners’ own returns',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of double tax',
          prompt: 'A C corporation earns $100,000 in profit. Assume it pays 21% corporate tax, then pays all of what is left to its one shareholder as a dividend, who pays 15% tax on it. How much does the shareholder keep?',
          answer: 67150,
          unit: 'dollars',
          accept: ['$67,150', '67150.00'],
          hints: [
            'First the corporation pays tax: 21% of $100,000.',
            'What is left is $79,000. The shareholder then pays 15% of that.',
            '$79,000 × 0.85 = $67,150.',
          ],
          solution: 'Corporate tax: 100,000 × 0.21 = 21,000, leaving 79,000. Dividend tax: 79,000 × 0.15 = 11,850. Shareholder keeps 79,000 − 11,850 = $67,150, or 100,000 × 0.79 × 0.85.',
          after: 'Yes. Remember these rates are for practice. A pass-through owner pays on a personal return at his own rate, which can be higher or lower.',
        },
      },
      { say: 'Double tax bites only when profit is paid out as a dividend. Many small C corporations keep profit in the business to grow it.' },
      { say: 'And an LLC can elect to be taxed like a corporation. The legal shield and the tax label are two separate choices.' },
      {
        check: {
          ask: 'Two founders are building a software product and plan to raise money from outside investors who expect stock. Which structure usually fits best?',
          replies: ['A sole proprietorship', 'A general partnership', 'A C corporation', 'No entity at all'],
          right: 2,
          why: 'Investors expect to buy stock, and a C corporation is built for that. A sole proprietorship or partnership gives no shield and no simple way to issue shares.',
        },
      },
      { say: 'Next, a hole in the shield. A bank lending to a small company often asks the owner for a personal guarantee. Then his own money is at risk.' },
      {
        solve: {
          title: 'What a personal guarantee reaches',
          prompt: 'An LLC owes a bank $70,000 on a loan that its owner personally guaranteed. The bank collects $25,000 from the LLC’s assets. How much can the bank still collect from the owner?',
          answer: 45000,
          unit: 'dollars',
          accept: ['$45,000', '45000.00'],
          hints: [
            'The guarantee makes the owner liable for the loan, not only the LLC.',
            'Subtract what the bank has already collected from the LLC.',
            '$70,000 − $25,000.',
          ],
          solution: 'Loan 70,000 − collected from the LLC 25,000 = 45,000 unpaid. Because the owner guaranteed it, the bank can collect the $45,000 from him personally.',
          after: 'Right. The shield did not fail here. He gave it up by signing, which is why you read before you sign.',
        },
      },
      {
        say: 'Last, keep the shield you chose. Limited liability holds only if the company is treated as a separate thing. These habits do that.',
        board: {
          title: 'Habits that keep the shield',
          lines: [
            'A separate bank account; no personal bills paid from it',
            'Contracts in the company’s name, signed with your role',
            'Enough money and insurance for risks you can foresee',
            'Written records; the yearly state filing on time',
          ],
        },
      },
      { say: 'Sign in the company’s name, with your role: “Green Lawn LLC, by Dana Ruiz, Member.” Sign with only your name, and you may be the one bound.' },
      {
        check: {
          ask: 'Dana runs Green Lawn LLC. She buys a mower for the business and signs only “Dana Ruiz.” Why is that a risk?',
          replies: ['Mowers cannot be bought by LLCs', 'It can look like she is personally bound', 'The state requires a notary', 'It makes the LLC a partnership'],
          right: 1,
          why: 'Without the company’s name and her role, the seller may say she contracted for herself. Signing “by Dana Ruiz, Member” shows she acts for the company.',
        },
      },
      {
        lab: {
          title: 'Shield checkup',
          at: 0,
          intro: 'Come to the demonstration table. Three habits of a small LLC owner are laid out. Tell me which help the shield and which hurt it.',
          steps: [
            {
              do: 'Read the grocery habit',
              ask: 'The owner pays her own groceries from the LLC’s bank account “to save time.” What is this?',
              replies: ['Harmless', 'Commingling, which can lead to veil piercing', 'Required by the state'],
              right: 1,
              why: 'Mixing personal and company money is the most common reason courts ignore an entity’s shield.',
            },
            {
              do: 'Read the insurance habit',
              ask: 'The owner keeps liability insurance for her crew’s work. What does it do for the shield?',
              replies: ['It helps: the entity can cover foreseeable harm', 'Nothing at all', 'It hurts: it proves the company is risky'],
              right: 0,
              why: 'A company with real assets and insurance for known risks looks like a real business. Too little money for obvious risks is a veil-piercing factor.',
            },
            {
              do: 'Read the records habit',
              ask: 'She keeps no records and misses the yearly state filing for two years. What can happen?',
              replies: ['Nothing: the shield is permanent', 'The state may penalize the LLC, and her shield looks weaker', 'The LLC becomes a corporation'],
              right: 1,
              why: 'Missed filings can bring fees, loss of good standing and a weaker case for the separation. Keep the records and the filings.',
            },
          ],
          record: 'In your own words: which one habit would you set up first if you owned an LLC?',
          after: 'Small habits, kept every month. That is what a shield is made of.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “My LLC protects me from everything.” Explain two ways the protection can fail.',
          look: ['guarantee', 'commingling', 'veil', 'personal'],
          model: 'A personal guarantee puts the owner’s own money behind a debt. Mixing personal and company money, or ignoring the entity’s separation, can let a court pierce the veil. Wrongdoing the owner commits personally is not shielded either.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next unit, you go to work. We start with a contract landing on your desk and what you do with it.' },
    ],
    recap: [
      'Choose a structure by risk, owners, investors, tax and cost. Investors usually want a C corporation; many small firms pick an LLC.',
      'A C corporation’s profit can be taxed twice when paid out as a dividend. A pass-through is taxed on the owners’ returns.',
      'A personal guarantee puts the owner’s own money behind a company debt. Separate accounts, signing in the company’s name and records keep the shield.',
    ],
    words: [
      { term: 'C corporation', means: 'a corporation that pays its own tax, with shareholders taxed again on dividends' },
      { term: 'pass-through', means: 'a business whose profit is taxed on the owners’ own returns, not the entity’s' },
      { term: 'dividend', means: 'a payment of profit from a corporation to its shareholders' },
      { term: 'personal guarantee', means: 'a promise to pay a company’s debt from your own money if it cannot' },
      { term: 'commingling', means: 'mixing personal and business money' },
    ],
    homework: {
      deed: 'Compare two structures for a business idea of yours',
      how: '1. Pick a business idea, real or imagined.\n2. Open your state’s Secretary of State site and find the fee to form an LLC, and any yearly fee.\n3. In a short table, compare a sole proprietorship and an LLC on liability, cost and tax.\n4. Write the one you would choose and the main reason.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bus202-8',
    title: 'Work, ideas and ethics: sorting real cases',
    minutes: 13,
    goals: [
      'Sort a work, IP or customer case by the rule that decides it',
      'Spot the signs of retaliation and of a risky agreement',
      'Run the six steps on a case of a coworker’s misdeed',
    ],
    steps: [
      {
        say: 'Earlier you got the map of work, ideas and customers, then ethics. Today you apply both to cases, the way a manager would.',
        board: {
          title: 'Lesson 8: Sorting Real Cases',
          lines: [
            'Questions to ask of any case',
            'Work, IP and customer cases',
            'Noncompetes and NDAs',
            'A case for the six steps',
          ],
        },
      },
      {
        say: 'Use this short list on every case. It keeps you from jumping to an answer.',
        board: {
          title: 'Questions to ask of any case',
          lines: [
            'Who are the parties, and what is their relationship?',
            'Which area is it: work, ideas or customers?',
            'What rule applies, and which fact decides it?',
            'Is it legal? Is it right?',
            'What is the next step: talk, write down, escalate?',
          ],
        },
      },
      { say: 'Case one. A developer builds an app at home. His contract says the company owns “all inventions related to its business.” The app is in that field.' },
      { say: 'The clause may decide it. Assignment clauses are common. Read yours, and ask HR or a lawyer before launching anything near your employer’s business.' },
      { say: 'Case two. A store sells a toaster with “Lasts 5 years” printed on the box. It dies in year two. That printed promise is an express warranty.' },
      {
        check: {
          ask: 'A store sells a toaster boxed with “Lasts 5 years.” It fails in year two. What kind of promise did the box make?',
          replies: ['An implied warranty of merchantability', 'An express warranty', 'A trademark', 'Nothing: ads are not promises'],
          right: 1,
          why: 'A statement of fact the seller makes about the goods is an express warranty. Implied warranties come with the sale automatically, without anyone saying a word.',
        },
      },
      { say: 'Case three. Ben reports a manager’s offensive jokes to HR. Two weeks later his shifts are cut. The timing may point to retaliation.' },
      { say: 'A retaliation case has three parts: a protected act like a complaint, a harm like lost shifts, and a link like timing. Write the dates down.' },
      {
        check: {
          ask: 'Which fact most strengthens Ben’s retaliation concern?',
          replies: ['His shifts were cut two weeks after his report', 'His manager is often in a bad mood', 'He has worked there only a year', 'His coworkers like the manager'],
          right: 0,
          why: 'Timing close to the protected act is the classic link. The other facts say nothing about why his shifts were cut. A lawyer or agency judges the rest.',
        },
      },
      {
        say: 'Two agreements to read carefully before you sign them at any job.',
        board: {
          title: 'NDAs and noncompetes',
          lines: [
            'NDA: a promise to keep certain information private',
            'Noncompete: a promise not to work for rivals for a time',
            'Many states limit noncompetes; California bans most',
            'Check scope, length and place before you sign',
          ],
        },
      },
      {
        check: {
          ask: 'A job offer includes a noncompete: “no work in the industry, anywhere, for five years.” What is the wise move?',
          replies: ['Sign it: all contracts are fair', 'Ignore it, since noncompetes are never enforced', 'Ask about scope, time and place, and check your state’s rule', 'Sign and tell no one'],
          right: 2,
          why: 'Enforceability depends on your state and on how broad the clause is. Ask to narrow it, and have a lawyer look if the job matters to you.',
        },
      },
      {
        lab: {
          title: 'Sort the cases',
          at: 1,
          intro: 'Come to the interview table. Odette has three cases in her HR folder. Help her say which area each belongs to.',
          steps: [
            {
              do: 'Read the first case',
              see: 'An employee posts the company’s unreleased product photos online. The employee had signed a confidentiality agreement.',
            },
            {
              do: 'Sort the first case',
              ask: 'Which area is this mostly about?',
              replies: ['Consumer warranty', 'An NDA, a promise of confidentiality', 'Respondeat superior'],
              right: 1,
              why: 'The employee promised to keep information private, and broke that promise. It may also touch trade secrets.',
            },
            {
              do: 'Read the second case',
              see: 'A shop’s ad says “All sweaters 50% off,” but the store refuses the discount on its best sellers and does not say so in the ad.',
            },
            {
              do: 'Sort the second case',
              ask: 'Which area is this mostly about?',
              replies: ['Deceptive advertising', 'Copyright', 'Agency'],
              right: 0,
              why: 'Ads must not mislead. An offer with hidden exclusions can be deceptive, and the FTC and states police it.',
            },
          ],
          record: 'In your own words: what next step would you take in the first case?',
          after: 'Sorting first, then acting. That order keeps you calm when a case lands on your desk.',
        },
      },
      {
        say: 'Now the ethics side. A coworker pads his expense report by $40. You saw it. The law, the policy and your conscience all speak.',
        board: {
          title: 'The six steps, as a reminder',
          lines: [
            '1. Facts: what do I know, and what do I only guess?',
            '2. People: who is affected?',
            '3. Options: at least three',
            '4. Tests: law, policy, three lenses, front page',
            '5. Decide and act. 6. Review.',
          ],
        },
      },
      { say: 'Aim for three options. A quiet word with the person often comes before a formal report, and the normal channel stays in reserve.' },
      { say: 'Keep the facts honest. You saw the report. You do not know his reason. Say only what you know when you speak or write.' },
      {
        code: {
          title: 'Run the steps on a padded expense report',
          kind: 'write',
          prompt: 'You saw a coworker add $40 of personal costs to his expense report. In 4 to 6 sentences, name the problem, list two or more options, and say what you would do first.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the problem (dishonest, false, expense)', uses: '\\b(dishonest\\w*|false|padd\\w*|inflat\\w*|expense|fraud\\w*)\\b', flags: 'i' },
            { name: 'Offers more than one option', uses: '\\b(option|options|could|or)\\b', flags: 'i' },
            { name: 'Says what you would do first', uses: '\\b(first|I would|I’d|I will|I’ll)\\b', flags: 'i' },
            { name: 'Names a person or channel', uses: '\\b(coworker|manager|supervisor|HR|hotline|policy|talk)\\w*', flags: 'i' },
          ],
          hints: [
            'Begin with the facts: you saw the report, and $40 of it is personal. Say what you do not know.',
            'Options might include talking to him, telling a manager, using a hotline, or doing nothing. Say which you pick first.',
          ],
          solution: 'The problem is that my coworker added $40 of personal costs to an expense report, which is dishonest and may be fraud. One option is to say nothing, but that lets it continue. Another is to talk to him quietly, since I may have missed a reason. A third is to tell my manager or HR. I would first talk to him, and if he does not fix it, I would report it through the company’s normal channel.',
          review: 'Looks for: the problem named, the facts not overstated, at least two options, one rejected, and a reasonable first step with a normal channel as a backup.',
          after: 'Good. You started small and kept the normal channel in reserve. Most workplace problems are solved at that level.',
        },
      },
      {
        note: {
          prompt: 'Which of today’s cases would you find hardest to handle at a real job, and why? One or two sentences.',
          example: 'The retaliation one, because I would be afraid to report anything and I would not know how to prove the timing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Practice is done. From the next lesson you work the way people do on the job, starting with a contract on your desk.' },
    ],
    recap: [
      'Sort a case by its parties, its area of law, the rule and the deciding fact, then ask whether it is legal and whether it is right.',
      'Retaliation turns on a protected act, a harm and a link such as timing. An invention clause or an NDA can decide who owns or may share something.',
      'For a hard choice at work, try a quiet word first, keep the normal reporting channel in reserve, and write down dates and facts.',
    ],
    words: [
      { term: 'express warranty', means: 'a promise a seller makes about the goods, in words or on the box' },
      { term: 'invention assignment', means: 'a contract clause saying the employer owns an employee’s related inventions' },
      { term: 'NDA', means: 'a non-disclosure agreement: a promise to keep certain information private' },
      { term: 'noncompete', means: 'a promise not to work for a competitor for a time and place' },
      { term: 'retaliation', means: 'punishing someone for a protected act, such as a complaint' },
    ],
    homework: {
      deed: 'Sort three real situations by area and deciding fact',
      how: '1. Think of three real situations from a job, a store or something online.\n2. For each, write the area (work, ideas or customers) and the one fact that would decide it.\n3. For one of them, write the first step you would take and who you would tell.\n4. Keep the page: it is a model for how you will think at work.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bus202-9',
    title: 'A vendor contract lands on your desk',
    minutes: 13,
    goals: [
      'Read a vendor agreement in a sensible order',
      'Spot renewal, liability and indemnity terms that matter',
      'Report what you found to the person who decides',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work as it is done on the job. You are a new assistant at a bakery with three shops, and a contract lands on your desk.',
        board: {
          title: 'Lesson 9: A Vendor Contract',
          lines: [
            'The case: ordering software, $6,000 a year',
            'Reading in order',
            'Terms that bite',
            'The report to the owner',
          ],
        },
      },
      { say: 'The owner says, “Read this before I sign it.” Your job is not to approve it. It is to read, flag and report. The decision is hers.' },
      {
        say: 'Read in this order, every time. It keeps a long document from swallowing you.',
        board: {
          title: 'Read a contract in this order',
          lines: [
            '1. Parties, and who signs',
            '2. Scope and price: what is bought, what it costs',
            '3. Term, renewal and ending it',
            '4. Risk: liability and indemnity',
            '5. The rest: law, notices, changes',
          ],
        },
      },
      { say: 'Parties first. Is the vendor’s exact legal name there, and is your company’s exact name right? A wrong name can cause trouble later.' },
      { say: 'Then who signs. Only a person with authority should bind the company. If that is not you, you do not sign. You prepare it for the one who can.' },
      { say: 'Price next. Add every fee: setup, per-user charges, and renewal. A low first-year price is common, and the second year can differ.' },
      {
        say: 'Now the terms that bite. These are the ones people miss in a long agreement, and they are where I look first.',
        board: {
          title: 'Terms that bite',
          lines: [
            'Auto-renewal: renews unless you give notice by a date',
            'Price rise on renewal',
            'Limit of liability: caps what the vendor owes you',
            'Indemnity: who pays if an outsider sues',
            'Governing law and venue: whose courts decide',
          ],
        },
      },
      {
        solve: {
          title: 'What does the renewal cost?',
          prompt: 'The software costs $6,000 for the first year. The contract says it renews automatically each year, with an 8% price increase at each renewal. What is the price of the first renewal?',
          answer: 6480,
          unit: 'dollars',
          accept: ['$6,480', '6480.00'],
          hints: [
            'An 8% increase means you pay the old price plus 8% of it.',
            '8% of $6,000 is $480.',
            '$6,000 + $480.',
          ],
          solution: 'Increase = 6,000 × 0.08 = 480. Renewal price = 6,000 + 480 = $6,480. Same as 6,000 × 1.08.',
          after: 'Right. And the year after is 8% on top of that. Put the numbers in your report so the owner sees them.',
        },
      },
      { say: 'A limit of liability often caps the vendor’s debt to you at the fees paid. If its software cost you $20,000, you might recover about $6,000.' },
      { say: 'Indemnity means one side agrees to cover the other’s losses from certain claims. Read which direction it runs, and what it covers.' },
      {
        check: {
          ask: 'A contract renews each year unless you give written notice 60 days before the term ends. The term ends December 31. What do you do?',
          replies: ['Nothing: you can cancel any time after', 'Calendar a deadline of about November 1 and decide before it', 'Wait until December 30', 'Tell the vendor on January 2'],
          right: 1,
          why: 'Sixty days before December 31 is about November 1. Miss it, and you may be locked in for another year. Put the date in a calendar the day the contract is signed.',
        },
      },
      {
        check: {
          ask: 'The agreement caps the vendor’s liability at the fees paid in the last year. What does that mean for you if the software costs you far more in losses?',
          replies: ['The vendor must pay every dollar of loss', 'You may recover only up to about the cap', 'The clause has no effect', 'Only a court can set the cap'],
          right: 1,
          why: 'A limit of liability is a ceiling on what you can claim. Courts often enforce it between businesses. That is why it belongs in your report.',
        },
      },
      { say: 'Tools. Keep the PDF safe. To suggest changes, use Word’s track changes or Google Docs’ suggesting mode, so every edit shows.' },
      {
        say: 'Then write the report. Keep it short enough to read in two minutes.',
        board: {
          title: 'The report: five parts',
          lines: [
            'What it is, and what it costs',
            'The dates that matter',
            'Two or three things that worry me',
            'What I would ask the vendor to change',
            'Who should review it before signing',
          ],
        },
      },
      {
        code: {
          title: 'Write the report to the owner',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, email the owner about the $6,000-a-year software contract. Include its cost, the automatic renewal with an 8% rise, one thing you would ask to change, and who should review it.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives the cost or the renewal rise', uses: '(\\$6,?000|8\\s?%|6,?480)', flags: 'i' },
            { name: 'Mentions the automatic renewal or notice date', uses: '\\b(renew\\w*|notice|deadline)\\b', flags: 'i' },
            { name: 'Asks for a change or names a worry', uses: '\\b(ask|change|negotiate|worr\\w*|concern\\w*|cap)\\b', flags: 'i' },
            { name: 'Names who should review it', uses: '\\b(lawyer|attorney|counsel|review\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the plain facts: what it is and what it costs, including the rise.',
            'End with a recommendation: what to change, and who should read it before you sign.',
          ],
          solution: 'The software contract costs $6,000 for the first year. It renews automatically each year with an 8% increase, so the first renewal is $6,480. We must give 60 days’ notice to stop it. I would ask the vendor to remove the auto-renewal or lower the increase. The vendor’s liability is also capped at the fees paid, so I recommend a lawyer review it before you sign.',
          review: 'Looks for: the cost and rise stated, the renewal date flagged, one clear request, and a recommendation about who reviews, with no decision made for the owner.',
          after: 'That is a report an owner can act on in two minutes. It is what makes you useful in your first job.',
        },
      },
      {
        explain: {
          ask: 'Why should an assistant report on a contract instead of just signing it? Give two reasons.',
          look: ['authority', 'decide', 'bind', 'lawyer'],
          model: 'Only someone with authority should bind the company, and the owner decides whether the terms are acceptable. Terms like auto-renewal and liability caps can cost real money, so they need a decision, and often a lawyer’s review.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a different job: a friend wants to form an LLC, and you walk her through the filing.' },
    ],
    recap: [
      'Read in order: parties and signer, scope and price, term and renewal, risk clauses, then the rest.',
      'Auto-renewal, a price rise, a liability cap and indemnity are the terms that cost money, so put the dates and numbers in your report.',
      'Report and recommend; do not decide. Only someone with authority signs, and a lawyer reviews contracts that carry real risk.',
    ],
    words: [
      { term: 'auto-renewal', means: 'a clause that continues the contract unless you give notice by a set date' },
      { term: 'limit of liability', means: 'a clause capping how much one side can owe the other' },
      { term: 'indemnity', means: 'a promise to cover the other side’s losses from certain claims' },
      { term: 'governing law', means: 'the state whose law and courts decide disputes about the contract' },
      { term: 'authority', means: 'the power to bind a company to a contract' },
    ],
    homework: {
      deed: 'Write a five-line report on one real subscription’s terms',
      how: '1. Open the terms of a real subscription you have: streaming, a gym, a phone plan or software.\n2. Find five things: how it renews, how to cancel, what changes in price, the liability limit, and the governing law.\n3. Write one line on each, with the section number.\n4. Add one sentence: would you sign it again, and why?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bus202-10',
    title: 'Forming an LLC: the filing and the first checklist',
    minutes: 13,
    goals: [
      'Name the steps of forming an LLC in order',
      'Explain what a registered agent, an EIN and an operating agreement are',
      'Hand a friend a clear checklist, and say who to ask',
    ],
    steps: [
      {
        say: 'A friend, Marta, walks dogs for about $900 a month, and one dog bit a neighbor last month. She asks what forming an LLC involves.',
        board: {
          title: 'Lesson 10: Forming an LLC',
          lines: [
            'The case: Marta’s dog-walking business',
            'The steps, in order',
            'Keeping the LLC real',
            'Who to ask about law and tax',
          ],
        },
      },
      { say: 'You are a friend, not her lawyer. You explain the steps and tell her who to ask. Explaining is fine. Giving legal advice for pay is not.' },
      {
        say: 'Here are the steps. The details differ by state, so she will check her state’s Secretary of State website.',
        board: {
          title: 'Forming an LLC, in order',
          lines: [
            '1. Choose a name that is available in your state',
            '2. Name a registered agent',
            '3. File articles of organization and pay the fee',
            '4. Write an operating agreement',
            '5. Get an EIN from the IRS',
          ],
        },
      },
      { say: 'Step one, the name. The Secretary of State’s site has a name search. The name usually must include “LLC” and not match another business in the state.' },
      { say: 'Available in the state is not the same as free to use as a brand. She should also check trademarks, as you learned, before she prints anything.' },
      { say: 'Step two, a registered agent. That is a person or company with a street address in the state who receives legal papers for the LLC.' },
      { say: 'Many owners name themselves, if they are reliably at that address. Others pay a service, often around $100 to $300 a year.' },
      { say: 'Step three, the filing. Articles of organization name the LLC, its address and its agent. Some states call them a certificate of formation.' },
      { say: 'Step four, an operating agreement. It says who owns what and how money and decisions work. Even a one-member LLC should have one.' },
      {
        say: 'Step five, the EIN: the business’s tax ID number. The IRS issues it free on irs.gov. Be careful of sites that charge for it.',
        board: {
          title: 'Three things to know about step five',
          lines: [
            'EIN: employer identification number',
            'Apply free on the IRS website',
            'Usually needed for a bank account; needed to hire',
            'Paid “EIN services” are not required',
          ],
        },
      },
      {
        say: 'Forming the LLC is the start. The shield holds only if she keeps the business separate, and it never covers her own carelessness.',
        board: {
          title: 'After filing: keep it real',
          lines: [
            'A bank account in the LLC’s name, with its EIN',
            'Business liability insurance for her work',
            'A city or county license if one is required',
            'The yearly report and fee on the calendar',
            'One folder holding every filing',
          ],
        },
      },
      {
        solve: {
          title: 'The first-year cost',
          prompt: 'Marta pays $100 to file her articles, $120 a year to a commercial registered agent, and $60 for a city business license. Ignoring insurance and later fees, what does she spend in the first year?',
          answer: 280,
          unit: 'dollars',
          accept: ['$280', '280.00'],
          hints: [
            'List the three costs: filing, agent, license.',
            'Add them together.',
            '$100 + $120 + $60.',
          ],
          solution: 'Filing 100 + registered agent 120 + city license 60 = $280. Fees vary a lot by state, and some states charge a yearly report fee as well.',
          after: 'Good. Put the real numbers from her state on the checklist, so she is not surprised.',
        },
      },
      {
        check: {
          ask: 'A website offers to “get your EIN” for $150. What should you tell Marta?',
          replies: ['Use it, since it is the only way', 'The IRS issues an EIN free, so she can apply herself', 'An EIN is not needed for any LLC ever', 'It is illegal to apply yourself'],
          right: 1,
          why: 'Applying on the IRS website is free. Some paid services are legitimate, but she does not need one for a simple LLC. Never pay for what the IRS gives free.',
        },
      },
      {
        check: {
          ask: 'What is a registered agent for?',
          replies: ['Running the business’s day-to-day work', 'Receiving legal papers on the LLC’s behalf at a state address', 'Paying the LLC’s taxes', 'Signing all of its contracts'],
          right: 1,
          why: 'The agent is the LLC’s official address for service of process, the legal papers of a lawsuit. If he is not reliably there, important papers can be missed.',
        },
      },
      { say: 'Taxes in one line: a single-member LLC is by default taxed like a sole proprietor. An accountant can tell her about other options.' },
      {
        check: {
          ask: 'Marta is the only member of her LLC and made no tax election. How is the LLC’s profit generally taxed?',
          replies: ['As a separate C corporation always', 'Not taxed at all', 'On her personal return, like a sole proprietor', 'Only by the city'],
          right: 2,
          why: 'By default a one-member LLC is a “disregarded entity” for federal income tax, so the profit lands on her own return. She can elect other treatment with an accountant’s help.',
        },
      },
      {
        code: {
          title: 'Hand Marta the checklist',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, write Marta a message that names at least three of the filing steps in order and tells her who to ask about taxes and legal questions.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names at least three steps', count: '\\b(name|registered agent|articles|certificate of formation|operating agreement|EIN|bank account)\\b', min: 3, flags: 'i' },
            { name: 'Puts steps in order (first, then, next)', uses: '\\b(first|then|next|after that|finally)\\b', flags: 'i' },
            { name: 'Names who to ask', uses: '\\b(accountant|lawyer|attorney|CPA|Secretary of State)\\b', flags: 'i' },
          ],
          hints: [
            'Use order words: first the name, then the registered agent, then the filing.',
            'End by pointing her to an accountant for tax and a lawyer for anything legal.',
          ],
          solution: 'First, search your state’s Secretary of State website for a name that ends in LLC and is available. Then choose a registered agent and file your articles of organization with the fee. Next, write an operating agreement and apply for a free EIN on the IRS website. After that, open a bank account in the LLC’s name. Ask an accountant about taxes and a lawyer about anything legal.',
          review: 'Looks for: at least three steps in a sensible order, a note about cost or a free EIN, and a clear pointer to an accountant and a lawyer, with no legal or tax advice given as certain.',
          after: 'Clear, in order, and honest about its limits. That is a good handoff.',
        },
      },
      {
        note: {
          prompt: 'What is one question you would send to a lawyer or accountant about forming a business of your own?',
          example: 'Would an LLC or a sole proprietorship make more sense for a business that earns only a few hundred dollars a month?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, you hire your first helper, and the paperwork and the contractor question come with it.' },
    ],
    recap: [
      'The steps: an available name, a registered agent, articles of organization, an operating agreement, an EIN, then a bank account.',
      'The EIN is free from the IRS. A registered agent receives legal papers. Fees and rules differ by state, so use the state’s own site.',
      'Explain the steps, give a clear checklist, and send tax questions to an accountant and legal questions to a lawyer.',
    ],
    words: [
      { term: 'articles of organization', means: 'the form filed with a state to create an LLC; some states call it a certificate of formation' },
      { term: 'registered agent', means: 'a person or company in the state that receives legal papers for the LLC' },
      { term: 'operating agreement', means: 'a document stating who owns the LLC and how it is run' },
      { term: 'EIN', means: 'employer identification number: the business’s tax ID from the IRS, free to get' },
      { term: 'disregarded entity', means: 'a one-member LLC that the IRS taxes as part of its owner by default' },
    ],
    homework: {
      deed: 'Look up the real cost and steps to form an LLC in your state',
      how: '1. Open your state’s Secretary of State site and find the page on forming an LLC.\n2. Write down the filing fee, any yearly fee, and whether a registered agent is required.\n3. Run a name search for one business name you like and note the result.\n4. Make a one-page checklist of the steps with their costs, to keep.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/register-your-business',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bus202-11',
    title: 'Hiring a helper: W-4, I-9 and the contractor question',
    minutes: 13,
    goals: [
      'Tell an employee from a contractor by the facts',
      'Name the forms and records of hiring an employee',
      'Work out a week’s pay with overtime',
    ],
    steps: [
      {
        say: 'Omar runs a landscaping business and has more work than hours. He wants a helper two days a week, and he asks you two questions.',
        board: {
          title: 'Lesson 11: Hiring a Helper',
          lines: [
            'Can he call the helper a contractor?',
            'What paperwork does an employee need?',
            'Pay rules: minimum wage and overtime',
            'The offer letter',
          ],
        },
      },
      { say: 'His first question: “If I call him a contractor, can I skip the paperwork?” The label does not decide it. The facts do.' },
      {
        say: 'The IRS looks at three kinds of facts. Courts and states use similar tests, and some states are stricter.',
        board: {
          title: 'Employee or contractor?',
          lines: [
            'Behavior: who controls how and when the work is done?',
            'Money: own tools? other clients? chance of profit or loss?',
            'Relationship: ongoing? benefits? work central to the business?',
          ],
        },
      },
      { say: 'A helper who works Omar’s hours, with Omar’s mower, on Omar’s orders, is almost certainly an employee. Calling him a contractor is misclassification.' },
      {
        check: {
          ask: 'A freelance web designer uses her own laptop, sets her own hours, has three other clients and bills per project. She is most likely:',
          replies: ['An employee of each client', 'An independent contractor', 'A partner of each client', 'Neither: she has no status'],
          right: 1,
          why: 'Her own tools, her own hours, several clients and per-project pay all point to a business of her own. The facts, not a label, decide it.',
        },
      },
      {
        say: 'His second question: what does an employee need? Here is the usual list for a small U.S. employer. States add some of their own.',
        board: {
          title: 'Hiring an employee: the paperwork',
          lines: [
            'Offer letter: pay, schedule, start date, at-will',
            'Form W-4: the employee’s tax withholding choices',
            'Form I-9: proves the right to work in the U.S.',
            'State new-hire report and tax registration',
            'Workers’ compensation insurance (state rules vary)',
          ],
        },
      },
      { say: 'The I-9 has two parts. The employee fills in section 1 by the first day. The employer checks original documents within three business days.' },
      { say: 'The W-4 tells the employer how much tax to withhold. The employer keeps it on file and deposits the tax. Many small shops use a payroll service.' },
      { say: 'A true contractor needs lighter paper: a written agreement and a W-9 with the contractor’s tax information.' },
      { say: 'At year end, a Form 1099-NEC reports what he paid the contractor, once payments pass an IRS threshold. Check the current figure.' },
      { say: 'Keep every form in a file for each worker. If an agency ever asks, records are what you show, and what you remember counts for little.' },
      { say: 'Pay rules. The federal minimum wage is $7.25 an hour, and many states set more. Most hourly workers get time-and-a-half over 40 hours.' },
      {
        solve: {
          title: 'A week’s pay with overtime',
          prompt: 'An hourly employee earns $18 an hour and works 46 hours in a week. Overtime is paid at 1.5 times the rate for hours over 40. What is his gross pay for the week?',
          answer: 882,
          unit: 'dollars',
          accept: ['$882', '882.00'],
          hints: [
            'Regular pay: 40 hours at $18.',
            'Overtime rate is $18 × 1.5 = $27, for 6 hours.',
            '$720 + 6 × $27.',
          ],
          solution: 'Regular: 40 × 18 = 720. Overtime rate: 18 × 1.5 = 27. Overtime: 6 × 27 = 162. Gross pay = 720 + 162 = $882.',
          after: 'Right. That is gross pay, before withholding. Keep a record of hours, because wage claims are decided on records.',
        },
      },
      {
        check: {
          ask: 'A state’s minimum wage is $12 an hour. The federal minimum is $7.25. Omar must pay an employee there at least:',
          replies: ['$7.25, the federal rate', '$9.62, the average of the two', '$12, since the higher rule applies', '$0 for the first week'],
          right: 2,
          why: 'When federal and state rules differ, the one more favorable to the employee generally applies. Look up the rate for your own state and city.',
        },
      },
      {
        check: {
          ask: 'Which form shows a new employee is allowed to work in the United States?',
          replies: ['Form W-9', 'Form W-4', 'Form 1099-NEC', 'Form I-9'],
          right: 3,
          why: 'The I-9 verifies identity and work authorization. The W-4 is for tax withholding, the W-9 collects a contractor’s tax information, and the 1099-NEC reports payments to contractors.',
        },
      },
      {
        say: 'Finally, write it down. An offer letter says what was promised, so nobody remembers it differently later.',
        board: {
          title: 'An offer letter, in plain words',
          lines: [
            'Job title and main duties',
            'Pay rate and pay day',
            'Schedule and start date',
            '“Employment is at-will”',
            'Conditions: I-9 documents on the first day',
          ],
        },
      },
      {
        code: {
          title: 'Write the offer message',
          kind: 'write',
          prompt: 'You help Omar. In 4 to 6 sentences, write an offer message to a helper: the pay of $18 an hour, a start date, the schedule, the I-9 documents to bring and that the job is at-will.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States the pay', uses: '\\$\\s?18', flags: 'i' },
            { name: 'Gives a start date or schedule', uses: '\\b(start\\w*|begin\\w*|schedule|Monday|Tuesday|Wednesday|Thursday|Friday|days)\\b', flags: 'i' },
            { name: 'Mentions the I-9 or documents', uses: '\\b(I-9|I9|documents?|identification|work eligibility)\\b', flags: 'i' },
            { name: 'Says at-will', uses: 'at[- ]will', flags: 'i' },
          ],
          hints: [
            'Open with the offer: the job, the pay and the start date.',
            'End with what happens on day one, and a plain line that the job is at-will.',
          ],
          solution: 'We would like to offer you the job of landscaping helper at $18 an hour. You would start on Monday, June 2, and work Tuesdays and Thursdays from 8 a.m. to 4 p.m. On your first day, please bring original documents for the I-9 form and fill in a W-4. Employment is at-will, which means either of us may end it at any time. Please reply by Friday to accept.',
          review: 'Looks for: the pay stated, a start date or schedule, the I-9 documents named, an at-will line, and a friendly tone. No promise of a set length of employment.',
          after: 'Clear and complete. Notice there is no promise of a year’s work. That avoids a contract you did not mean to make.',
        },
      },
      {
        note: {
          prompt: 'Which part of hiring would you find hardest to keep up with, and who or what could help?',
          example: 'Payroll taxes. A payroll service or an accountant could handle the withholding and filing for me.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more case on the job: a small shop’s name, posts, emails and an unhappy customer, all in one week.' },
    ],
    recap: [
      'The facts decide employee or contractor: who controls the work, who owns the tools and takes the risk, and how central the job is.',
      'An employee needs an offer letter, a W-4, an I-9 and state items; a contractor, an agreement and a W-9. Pay the higher minimum wage.',
      'Overtime is 1.5 times the rate over 40 hours in a week for most hourly workers. Keep hours records.',
    ],
    words: [
      { term: 'misclassification', means: 'treating an employee as a contractor, which brings penalties' },
      { term: 'W-4', means: 'the form an employee fills in to tell the employer how much tax to withhold' },
      { term: 'I-9', means: 'the form that verifies a new employee’s identity and right to work' },
      { term: 'W-9', means: 'a form collecting a contractor’s name and tax ID' },
      { term: '1099-NEC', means: 'the year-end form reporting payments to a contractor' },
      { term: 'overtime', means: 'pay at 1.5 times the rate for hours over 40 in a week, for most hourly workers' },
    ],
    homework: {
      deed: 'Read the real forms and write a hiring checklist',
      how: '1. Open the blank Form I-9 and Form W-4 on the government sites and read their first pages.\n2. Look up your state’s minimum wage.\n3. Write a one-page checklist for hiring a first employee, with each form and what it is for.\n4. Add a line on who you would ask (an accountant, a payroll service) for the tax part.',
      link: 'https://www.uscis.gov/i-9',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bus202-12',
    title: 'Brand, posts, email and a customer complaint',
    minutes: 13,
    goals: [
      'Check a business name before building a brand on it',
      'Follow the basic rules for endorsements and marketing email',
      'Answer a complaint calmly and in writing',
    ],
    steps: [
      {
        say: 'Lina runs a small online candle shop. In one week she faces four things: a name complaint, a promotional post, an email blast and a broken candle.',
        board: {
          title: 'Lesson 12: A Week at a Small Shop',
          lines: [
            'A name that may clash',
            'Posts and endorsements',
            'Marketing email',
            'A complaint, answered well',
          ],
        },
      },
      { say: 'Each of the four is a legal question and a people question. Handle the people part first, calmly, and the legal part gets easier.' },
      { say: 'Keep a simple log of each problem: the date, the facts, what you did and who you asked. A log protects you and makes the next problem faster.' },
      {
        say: 'Start with the name. Check before you build a brand on it. After signs and packaging, a clash is expensive.',
        board: {
          title: 'Check the name first',
          lines: [
            'State business-name search',
            'U.S. Patent and Trademark Office trademark search (free)',
            'Domain name and social media handles',
            'Risk: a similar name for similar goods',
          ],
        },
      },
      { say: 'In a trademark search you look for names alike in sight, sound or meaning, for similar goods. Very different goods are less risky.' },
      { say: 'If a competitor says her name is too close, do not argue by email. Save what you found, and ask a trademark lawyer before spending on new packaging.' },
      {
        say: 'Next, posts. Lina wants a creator to post about her candles. Federal rules apply to both of them.',
        board: {
          title: 'Posts and endorsements',
          lines: [
            'FTC: disclose a connection between seller and endorser',
            'Free product or payment is a connection',
            'The disclosure is clear and close to the claim',
            'Use “ad,” “paid partnership” or “gifted”',
            'Never write or buy fake reviews',
          ],
        },
      },
      {
        check: {
          ask: 'A creator gets a free candle and posts, “Best candle ever!” with no mention of the gift. What is the problem?',
          replies: ['None: opinions are always allowed', 'The free product is a connection that should be disclosed', 'Creators may never post about products', 'Only video posts need disclosure'],
          right: 1,
          why: 'A gift is a material connection, so readers should be told clearly. The creator’s honest opinion is allowed, but the missing disclosure is the issue.',
        },
      },
      { say: 'Fake reviews, bought or written by the owner, are banned by the FTC. They are illegal, and they destroy trust when found out.' },
      { say: 'Marketing email has its own law, the federal CAN-SPAM Act. It covers commercial email, including emails to your own customers.' },
      {
        check: {
          ask: 'Lina plans an email blast about a sale. Which is required under CAN-SPAM?',
          replies: ['A working unsubscribe link and her postal address', 'Permission from a lawyer for each email', 'A subject line that stays vague', 'Sending only after 9 PM'],
          right: 0,
          why: 'Commercial emails need a clear way to opt out, honored within 10 business days, a real postal address, and honest subject lines and sender details.',
        },
      },
      {
        say: 'Now the broken candle. A customer emails an angry photo. This is where a calm routine pays off.',
        board: {
          title: 'A complaint, in five steps',
          lines: [
            '1. Reply fast and kindly; do not argue',
            '2. Get the facts: order number, photo, date',
            '3. Check your written policy and warranty',
            '4. Offer a fix you can stand behind',
            '5. Record it, and fix the cause',
          ],
        },
      },
      { say: 'A written refund policy, posted before purchase, sets expectations. It cannot remove rights the law gives, such as a remedy for broken goods.' },
      {
        solve: {
          title: 'What does the refund come to?',
          prompt: 'Lina’s policy refunds the item and the original shipping when goods arrive damaged. The customer paid $38 for the candle and $6.50 for shipping. How much is the refund?',
          answer: 44.5,
          unit: 'dollars',
          accept: ['$44.50', '44.50', '44.5'],
          hints: [
            'The policy covers two amounts: the item and the shipping.',
            'The item was $38.00 and the shipping $6.50.',
            '$38.00 + $6.50.',
          ],
          solution: 'Item 38.00 + original shipping 6.50 = $44.50.',
          after: 'Yes. A policy that is clear and kept makes the answer easy, and the customer trusts you next time.',
        },
      },
      {
        check: {
          ask: 'A customer sends an angry message about a cracked candle. What is the best first move?',
          replies: ['Point out that she may have dropped it', 'Wait a week to cool off', 'Reply quickly, apologize for the problem and ask for the order number and a photo', 'Post a reply on social media defending the shop'],
          right: 2,
          why: 'A fast, kind reply calms things and gets the facts you need. Blaming the customer or arguing in public turns a small problem into a bigger one.',
        },
      },
      {
        code: {
          title: 'Reply to the customer',
          kind: 'write',
          prompt: 'Write Lina’s reply to the customer whose candle arrived cracked. In 4 to 6 sentences: apologize, say what you will do, and say what you need from her.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Apologizes', uses: '\\b(sorry|apolog\\w+)\\b', flags: 'i' },
            { name: 'Offers a remedy (refund or replacement)', uses: '\\b(refund\\w*|replac\\w+|resend|new one)\\b', flags: 'i' },
            { name: 'Asks for what you need', uses: '\\b(photo|picture|order number|order|address)\\b', flags: 'i' },
            { name: 'Does not blame the customer', lacks: '\\b(your fault|you broke|you dropped|your mistake)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a sincere apology for the cracked candle.',
            'Offer a refund or replacement, and ask for the order number and a photo so you can fix it.',
          ],
          solution: 'I am so sorry that your candle arrived cracked. That is not the experience we want you to have. I would be glad to send you a replacement or refund the item and shipping, whichever you prefer. Could you reply with your order number and a photo of the damage? Once I have that, I will fix it within two business days.',
          review: 'Looks for: a sincere apology, a concrete remedy with a choice, a clear request for facts, a time promise she can keep, and no blame.',
          after: 'Warm, specific and keepable. That reply keeps a customer and often earns a better review.',
        },
      },
      {
        explain: {
          ask: 'Why should a shop have a written return policy before any complaint arrives?',
          look: ['expectations', 'consistent', 'fair', 'policy'],
          model: 'A written policy tells customers what to expect and lets the shop treat everyone the same way. It saves arguments in the moment, and it shows good faith if a dispute ever comes up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Unit three is done. Next comes your own project: a legal readiness file for a venture of yours.' },
    ],
    recap: [
      'Search the state’s business names and the free trademark database before building a brand, and use a lawyer if a clash appears.',
      'Disclose any gift or payment behind an endorsement, never fake reviews, and put an unsubscribe link and postal address in marketing email.',
      'Answer a complaint fast and kindly, get the facts, follow a written policy, offer a fix, and record the cause.',
    ],
    words: [
      { term: 'trademark search', means: 'looking in the federal and state records for names like yours before you use one' },
      { term: 'endorsement', means: 'a post or review in which someone speaks well of a product' },
      { term: 'disclosure', means: 'a clear statement of a connection, such as “ad” or “gifted”' },
      { term: 'CAN-SPAM', means: 'the federal law on commercial email: opt-out, honest headers, a postal address' },
      { term: 'refund policy', means: 'a written statement of when and how a seller returns money' },
    ],
    homework: {
      deed: 'Run a name search and write a short return policy',
      how: '1. Pick a business name, real or imagined.\n2. Search it in your state’s business name search and in the USPTO trademark search; save a screenshot or note of each result.\n3. Write a return and refund policy of 4 to 6 sentences for a small shop.\n4. Add one sentence on how you would answer a damaged-goods complaint.',
      link: 'https://www.uspto.gov/trademarks',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bus202-13',
    title: 'Your project, step one: plan a legal readiness file',
    minutes: 13,
    goals: [
      'Choose a small venture and describe it in four facts',
      'List and rank its main legal risks',
      'Plan four sittings for the whole project',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your own project. Over four lessons you will build a legal readiness file for a small venture of yours, and keep it.',
        board: {
          title: 'Lesson 13: Plan Your File',
          lines: [
            'The project: a legal readiness file',
            'Choosing a venture',
            'Listing and ranking its risks',
            'Four sittings on a calendar',
          ],
        },
      },
      { say: 'A word of care. This is a learning file, not legal advice. Once real money and customers are involved, a lawyer should check what you use.' },
      {
        say: 'Here is what goes into the file. Each part comes from something you already learned in this class.',
        board: {
          title: 'What goes in the file',
          lines: [
            '1. Venture one-pager: what, to whom, for how much',
            '2. Structure memo: which structure, and why',
            '3. One-page customer agreement',
            '4. Name check and a refund policy',
            '5. Risk and ethics note',
          ],
        },
      },
      { say: 'Why this project? Employers and clients value someone who can read a contract, see a risk and write plainly. This file shows all three.' },
      { say: 'Choose a venture small enough to describe in a paragraph: dog walking, tutoring, a resale shop, a lawn crew, a club with dues. A real one is best.' },
      { say: 'Describe it in four facts. What do you sell? To whom? For how much? And how does the money move: cash, an app, a deposit, a monthly fee?' },
      { say: 'Example: “I walk dogs for neighbors, $15 a walk, paid by app each Friday.” Four facts in one line. If yours is not that plain, wait to draft.' },
      {
        say: 'Now the risks. Ask these questions of your venture, and write short answers. Do not worry about being complete.',
        board: {
          title: 'Ask of your venture',
          lines: [
            'Who could be hurt, or lose money?',
            'What would a customer want in writing?',
            'What could go wrong with payment?',
            'What do I use that is not mine: music, photos, a name?',
            'Who helps me, and as what: employee, contractor, friend?',
          ],
        },
      },
      { say: 'Do not hunt for rare disasters. Think of the ordinary ones: a late payment, a misunderstanding, a broken thing, a hurt feeling, a name clash.' },
      { say: 'Then rank them. Score each risk for how likely it is, from 1 to 5, and how costly it would be, from 1 to 5. Multiply the two scores.' },
      {
        solve: {
          title: 'Which risk comes first?',
          prompt: 'A dog-walker scores three risks as likelihood × cost: a dog injures someone, 2 × 5; a customer pays late, 4 × 2; another business has a similar name, 1 × 4. What is the highest score?',
          answer: 10,
          accept: ['10 points'],
          hints: [
            'Multiply each pair first: 2 × 5, 4 × 2, 1 × 4.',
            'You get three scores. Compare them.',
            'The scores are 10, 8 and 4.',
          ],
          solution: 'Injury: 2 × 5 = 10. Late payment: 4 × 2 = 8. Name clash: 1 × 4 = 4. The highest is 10, the injury, so it goes first in the file.',
          after: 'Right. Start with the top three. A file that tries to cover everything gets finished by no one.',
        },
      },
      {
        check: {
          ask: 'Which of these is the best choice of venture for this project?',
          replies: ['Starting an airline', 'A small tutoring service you could really start next month', 'Something you will never do and cannot describe', 'A venture with no customers at all'],
          right: 1,
          why: 'Choose something small and real enough to describe in four facts. A venture you could actually start lets the file be useful, and a reader can judge it.',
        },
      },
      {
        say: 'Time. Four sittings, each 20 to 45 minutes. Put all four on your calendar today, not later. Unscheduled projects tend to stay unfinished.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan (today)',
            'Sitting 2: draft the memo and agreement',
            'Sitting 3: stress-test and improve',
            'Sitting 4: finish, show, and name the skill',
          ],
        },
      },
      {
        check: {
          ask: 'You have listed twelve possible risks for your venture. What is the best next step?',
          replies: ['Cover all twelve in your first draft', 'Score them and start with the top three', 'Ignore all of them until a customer complains', 'Ask a friend to choose one'],
          right: 1,
          why: 'Scoring by likelihood and cost shows what matters most. Start with the top three; you can add more once the file exists.',
        },
      },
      {
        lab: {
          title: 'A venture interview',
          at: 1,
          intro: 'Come to the interview table. Odette is describing a business she wants to start. Help her sharpen it into four facts.',
          steps: [
            {
              do: 'Hear Odette’s idea',
              see: 'Odette says, “I want to sell homemade jam at the weekend market. Friends say it’s the best they’ve had.” She has not said a price, a quantity or how people will pay.',
            },
            {
              do: 'Find the missing fact',
              ask: 'Which of the four facts, what, to whom, how much, how paid, is the clearest gap?',
              replies: ['What she sells', 'Price and how the money moves', 'Whether jam exists'],
              right: 1,
              why: 'She has said what she sells and roughly to whom. Price and the money’s path are missing, and they decide the agreement and the policy.',
            },
            {
              do: 'Find a risk',
              ask: 'Which risk should be on her list first?',
              replies: ['Someone gets sick from the jam', 'The market has a nice flag', 'Her friends might stop liking jam'],
              right: 0,
              why: 'Food can harm customers, which makes it high on cost. Food rules differ by state, so she should check her state’s rules before selling.',
            },
          ],
          record: 'In your own words: which risk of your own venture would you put first, and why?',
          after: 'Four facts and a ranked list. That is enough to start drafting.',
        },
      },
      {
        code: {
          title: 'Write your venture one-pager',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, describe your venture (or a real-sounding one). Say what you sell, to whom, for how much, how the money moves, and the top risk you see.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States a price (a number)', uses: '\\$\\s?\\d|\\d+\\s?(dollars|per|a week|an hour|each)', flags: 'i' },
            { name: 'Says who the customers are', uses: '\\b(customer\\w*|client\\w*|neighbor\\w*|students?|parents?|families|people|owners?)\\b', flags: 'i' },
            { name: 'Says how the money moves', uses: '\\b(pay\\w*|cash|app|deposit|invoice\\w*|venmo|zelle|card|monthly)\\b', flags: 'i' },
            { name: 'Names a risk', uses: '\\b(risk\\w*|injur\\w*|late|hurt|damage\\w*|clash|worry|problem|loss)\\b', flags: 'i' },
          ],
          hints: [
            'Say the service and the price in the first sentence.',
            'Finish with the one risk you would put first, from your ranking.',
          ],
          solution: 'I plan to walk dogs for neighbors in my apartment complex for $15 a walk. My customers are working people who are away from home during the day. They pay by app at the end of each week, with a $20 deposit for a new customer. I will walk up to two dogs at a time, for 30 minutes. The biggest risk is that a dog bites someone or runs off, so I will look into liability insurance for dog walkers and write clear rules.',
          review: 'Looks for: the four facts stated, concrete numbers, and one specific top risk. A real venture or a plausible one is fine.',
          after: 'That paragraph is the front page of your file. Everything else answers a question it raises.',
        },
      },
      {
        note: {
          prompt: 'Which venture will you use for your file, and who will read the finished file?',
          example: 'A tutoring service for middle schoolers. My cousin, who runs a small shop, will read it and tell me what is unclear.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting you draft: a structure memo and a one-page agreement, in plain English.' },
    ],
    recap: [
      'The file holds a venture one-pager, a structure memo, a one-page agreement, a name check and refund policy, and a risk and ethics note.',
      'Describe the venture in four facts, list the risks, score each by likelihood times cost, and start with the top three.',
      'Put four sittings on the calendar today. The file is for learning; a lawyer reviews anything you will actually use with paying customers.',
    ],
    words: [
      { term: 'venture', means: 'a small business, side job or club you could really start' },
      { term: 'risk score', means: 'likelihood times cost, used to decide which risk comes first' },
      { term: 'scope', means: 'what a job includes, and what it does not' },
      { term: 'readiness file', means: 'a folder of the documents and checks a venture needs before it starts' },
    ],
    homework: {
      deed: 'Choose your venture and list its top three risks',
      how: '1. Choose one venture and write its four facts: what, to whom, how much, how the money moves.\n2. Write at least eight risks, then score each from 1 to 5 for likelihood and cost.\n3. Circle the top three by score.\n4. Put sittings 2, 3 and 4 on your calendar, and save this page as the start of your file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bus202-14',
    title: 'Your project, step two: draft the memo and agreement',
    minutes: 14,
    goals: [
      'Draft a one-page structure memo with costs',
      'Draft a one-page agreement in plain English',
      'Write a cancellation and refund clause with real numbers',
    ],
    steps: [
      {
        say: 'Today you draft two documents: a structure memo for yourself or a partner, and a one-page agreement a customer could sign. Drafts can be rough.',
        board: {
          title: 'Lesson 14: Draft the Memo and Agreement',
          lines: [
            'The structure memo',
            'The one-page agreement',
            'Plain English, with numbers',
            'A cancellation and refund clause',
          ],
        },
      },
      {
        say: 'First the memo. It helps a decision. Put the choice first, the reasons next, and what you still need to check last.',
        board: {
          title: 'Structure memo: one page',
          lines: [
            'The venture in one line',
            'Options considered: sole proprietor, LLC',
            'Costs, in dollars, from your state’s own site',
            'Liability and tax notes, marked “ask a professional”',
            'My choice, why, and what I will verify',
          ],
        },
      },
      { say: 'Be honest about what you do not know. “I would ask an accountant about the tax election” is a professional’s sentence, not a weak one.' },
      {
        say: 'Now the agreement. One page is enough for a small service. These are its parts.',
        board: {
          title: 'One-page agreement: the parts',
          lines: [
            'Who: the parties and the date',
            'What: the work, and what is not included',
            'Price: amount, deposit, and when paid',
            'Changes, cancellation and refunds',
            'Signatures',
          ],
        },
      },
      { say: 'Write in plain English: short sentences, names for the parties, numbers for money and dates. A contract nobody understands helps no one.' },
      { say: 'Scope causes the most disputes. Say what is included and what is not: “one 30-minute walk, up to two dogs, Monday to Friday, not holidays.”' },
      { say: 'Money: a price, a deposit if any, a due date, and a late fee only if you mean to charge one. Check your state’s limits on late fees.' },
      {
        solve: {
          title: 'Count a late fee',
          prompt: 'Your agreement charges a late fee of 1.5% of the unpaid amount for each full month late, as simple interest with no compounding. A customer pays a $400 invoice two full months late. What is the late fee?',
          answer: 12,
          unit: 'dollars',
          accept: ['$12', '12.00'],
          hints: [
            'Find 1.5% of $400 for one month.',
            '1.5% of $400 is $6.00.',
            'Two months at $6.00 each.',
          ],
          solution: 'One month: 400 × 0.015 = 6.00. Two months, without compounding: 2 × 6.00 = $12.00.',
          after: 'Right. Small numbers, stated clearly. If the fee had been hidden, the customer could fairly feel tricked.',
        },
      },
      {
        check: {
          ask: 'A draft says, “I will walk your dog.” It does not say how often, how long or how many dogs. What is the risk?',
          replies: ['None: shorter is always better', 'Disputes over what was promised, because the scope is unclear', 'The contract is automatically void', 'The customer owes nothing'],
          right: 1,
          why: 'A vague scope lets each side remember a different deal. A clear scope with what is not included is the cheapest dispute prevention there is.',
        },
      },
      {
        say: 'Cancellation: how much notice, and what is refunded. Fair terms beat clever ones. An unfair term angers customers and may not be enforced.',
        board: {
          title: 'A fair cancellation rule has',
          lines: [
            'A notice period as a number: 24 hours, 48 hours',
            'What is refunded at each point',
            'What happens if YOU cancel',
            'Words a customer can read once and understand',
          ],
        },
      },
      { say: 'Say what happens when you cancel, too. A rule that binds only the customer feels one-sided, and it looks unfair if it is ever tested.' },
      { say: 'You may start from a template. Then rewrite it for your venture and read every line. A clause you do not understand is one to ask about or drop.' },
      { say: 'A reminder: before a paying customer signs, a lawyer or a low-cost legal clinic should review it. Your draft makes review cheaper, not unneeded.' },
      {
        check: {
          ask: 'Which sentence is the clearest way to write a refund rule?',
          replies: ['“Refunds shall be at the Provider’s discretion where applicable.”', '“Cancel 24 hours before a visit for a full refund. After that, no refund.”', '“Refunds may occur.”', '“No refunds, unless there is a refund.”'],
          right: 1,
          why: 'It gives a time, a number and a result in one line. The others are vague or circular, and a vague term is read against the writer.',
        },
      },
      {
        code: {
          title: 'Write the cancellation and refund clause',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, write the cancellation and refund clause for your venture’s agreement. Give a notice period as a number, what is refunded, and what happens if you cancel.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a notice period as a number', uses: '\\b\\d+\\s?(hours?|days?|weeks?)\\b', flags: 'i' },
            { name: 'Says what is refunded', uses: '\\b(refund\\w*|credit|reschedul\\w+|deposit)\\b', flags: 'i' },
            { name: 'Covers the other side cancelling', uses: '\\b(I cancel|we cancel|if I|if we|provider|my side|the tutor|the walker)\\b', flags: 'i' },
          ],
          hints: [
            'Use a number for the notice, such as 24 hours or 48 hours.',
            'Say what the customer gets back at each point, and what happens if you must cancel.',
          ],
          solution: 'If you cancel at least 24 hours before a scheduled visit, you will receive a full refund or a free reschedule. If you cancel with less notice, the visit is charged in full. The deposit is refundable until the first visit. If I cancel for any reason, I will refund that visit or offer a new time that works for you.',
          review: 'Looks for: a numbered notice period, a clear refund rule at each stage, a deposit rule if any, and what happens if the provider cancels. Fair to both sides.',
          after: 'Fair, specific and short. Notice that it covers your side cancelling too. That is what makes it trustworthy.',
        },
      },
      {
        explain: {
          ask: 'Why write an agreement in plain English instead of formal legal language?',
          look: ['understand', 'dispute', 'clear', 'plain'],
          model: 'Both sides can understand and follow it, so there are fewer disputes. Unclear wording is often read against the person who wrote it, so plain language protects the writer too.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting you test your drafts: you play the unhappy customer and the careful lawyer.' },
    ],
    recap: [
      'A structure memo puts the choice first, then reasons and costs, then what to verify with a professional.',
      'A one-page agreement names the parties, scope, price and payment, cancellation and refunds, and carries signatures, in plain English with numbers.',
      'A lawyer or low-cost legal clinic should review an agreement before paying customers sign it.',
    ],
    words: [
      { term: 'scope', means: 'what the work includes and what it does not' },
      { term: 'deposit', means: 'money paid in advance to hold a booking' },
      { term: 'late fee', means: 'a charge for paying after the due date, which must be fair and stated up front' },
      { term: 'plain English', means: 'writing that a reader can follow on the first read' },
    ],
    homework: {
      deed: 'Draft your structure memo and one-page agreement',
      how: '1. Write a one-page structure memo: your choice first, then reasons, state costs and open questions.\n2. Write a one-page agreement with the five parts: parties, scope, price, cancellation and refunds, signatures.\n3. Use numbers for every price, notice period and date.\n4. Mark any line you are unsure of with “ask a professional.”',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bus202-15',
    title: 'Your project, step three: stress-test and improve it',
    minutes: 13,
    goals: [
      'Test a draft against five things that go wrong',
      'Catch mismatches and unclear wording',
      'List what to ask a real professional',
    ],
    steps: [
      {
        say: 'A draft is not done until someone has tried to break it. Today you play the unhappy customer and the careful lawyer, and improve your file.',
        board: {
          title: 'Lesson 15: Stress-Test Your File',
          lines: [
            'Five things that go wrong',
            'A checklist for your draft',
            'The cold reader',
            'Questions for a professional',
          ],
        },
      },
      {
        say: 'Take each of these tests, one at a time. For each, find the line in your file that answers it.',
        board: {
          title: 'Five stress tests',
          lines: [
            'The customer does not pay',
            'The customer cancels at the last minute',
            'Something is damaged or someone is hurt',
            'A dispute starts: what is the next step?',
            'Someone copies your work or your name',
          ],
        },
      },
      { say: 'Write your fixes as you go, in a short list. A list of changes shows your thinking, and you will need it for the review note.' },
      { say: 'Be a real skeptic. Imagine the customer is angry and has a screenshot of your page. What would she point to? Fix that line first.' },
      { say: 'If no line answers the test, you have found a gap. Write the smallest clause that closes it, in plain English. Do not pile on.' },
      {
        say: 'Then run this checklist over the whole file. It catches most of what a quick edit misses.',
        board: {
          title: 'A checklist for the draft',
          lines: [
            'Names and dates are right everywhere',
            'Every number matches on every page',
            'Scope says what is in and what is out',
            'Cancellation and refunds are stated',
            'One reading only: no vague words',
          ],
        },
      },
      { say: 'Use the page as a customer would: on a phone, in a hurry. If a rule is hard to find there, it is hard to enforce, so move it up.' },
      { say: 'Numbers must match. A 30% deposit on $850 is $255, leaving $595. If one page says $650, you have written yourself a dispute.' },
      {
        solve: {
          title: 'Find the balance',
          prompt: 'Your agreement says the price is $850, with a 30% deposit due at signing and the balance due on delivery. What is the balance due on delivery?',
          answer: 595,
          unit: 'dollars',
          accept: ['$595', '595.00'],
          hints: [
            'Work out the deposit: 30% of $850.',
            '30% of $850 is $255.',
            '$850 − $255.',
          ],
          solution: 'Deposit = 850 × 0.30 = 255. Balance = 850 − 255 = $595. Check: 255 + 595 = 850.',
          after: 'Right. Check totals by adding the parts back together. It takes ten seconds, and it saves a dispute.',
        },
      },
      { say: 'Now the front page test from lesson four. Would your terms look fair to a customer’s family? Hidden fees and one-sided clauses fail it.',
        board: {
          title: 'The front page test',
          lines: [
            'Would it look fair on the front page?',
            'Read it as the customer’s family would',
            'Hidden fees fail it',
            'One-sided clauses fail it',
          ],
        },
      },
      { say: 'Get a cold reader: a friend who has not seen it reads the file and says in their own words what it says. Where they are wrong, you are unclear.' },
      { say: 'Last, list what you cannot judge, such as whether a clause holds up in your state. Those are questions for a professional, not guesses.' },
      {
        check: {
          ask: 'A friend reads your cancellation clause cold and says, “So I can cancel any time for a full refund.” You meant 24 hours’ notice. What does that show?',
          replies: ['Your friend is careless', 'The wording is unclear and needs rewriting', 'The clause is perfect', 'Cancellation clauses cannot be written'],
          right: 1,
          why: 'If a reasonable reader gets it wrong, the writing is the problem. Rewrite it more plainly, then ask someone else to read it cold again.',
        },
      },
      {
        check: {
          ask: 'One page of your agreement says the balance is $595. Another says $650. Which is the best fix?',
          replies: ['Leave it: customers rarely notice', 'Find the right figure, correct every page, and re-check the totals', 'Delete the price from both pages', 'Use the larger number'],
          right: 1,
          why: 'Numbers that disagree invite a dispute, and unclear terms may be read against the writer. Fix the figure everywhere and re-add the parts.',
        },
      },
      {
        check: {
          ask: 'A draft clause says, “The customer gives up all rights, including a refund if goods arrive broken.” What is wrong with it?',
          replies: ['Nothing: the customer signed', 'It is unfair and may fail: some legal rights cannot be signed away', 'It is too short', 'It needs a notary'],
          right: 1,
          why: 'Sellers cannot simply remove protections the law gives. A term like this may fail in court, and it fails the front page test as well.',
        },
      },
      {
        lab: {
          title: 'The unhappy customer',
          at: 1,
          intro: 'Come to the interview table. Odette plays a customer who is unhappy with a small service. Use your file’s stress tests on her case.',
          steps: [
            {
              do: 'Hear her complaint',
              see: 'Odette booked a weekend service for $120 and cancelled that morning. She says, “Your page said I could cancel any time.” The draft actually says 24 hours’ notice, in a footnote.',
            },
            {
              do: 'Find the cause',
              ask: 'What is the most likely cause of this dispute?',
              replies: ['A footnote hid the rule, so it was easy to miss', 'The customer is lying', 'Contracts cannot include notice periods'],
              right: 0,
              why: 'A key term buried in a footnote is easy to miss and looks unfair. Put the notice rule in the main text, in plain words.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best fix for the file?',
              replies: ['Delete the notice rule', 'Move the 24-hour rule to the main text and also state it in the booking confirmation', 'Make the footnote smaller'],
              right: 1,
              why: 'Clear placement and a repeat at booking make the term fair and easy to prove. A hidden term fails the front page test.',
            },
          ],
          record: 'In your own words: which stress test caught the biggest gap in your own draft?',
          after: 'Most disputes are caused by a gap or a hiding place. Fix those and you prevent them.',
        },
      },
      {
        code: {
          title: 'Write your review note',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, review your own draft. Name three weaknesses you found, say how you will fix each, and name one question for a real professional.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names weaknesses or gaps', uses: '\\b(weak\\w*|gap\\w*|unclear|missing|vague|mismatch\\w*|problem)\\b', flags: 'i' },
            { name: 'Says how to fix', uses: '\\b(fix\\w*|rewrite|rewrit\\w+|add|move|correct\\w*|change\\w*)\\b', flags: 'i' },
            { name: 'Names a question for a professional', uses: '\\b(lawyer|attorney|accountant|clinic|professional|SCORE)\\b', flags: 'i' },
          ],
          hints: [
            'List the three weaknesses in plain words, then say a fix for each.',
            'End with a question only a lawyer or accountant could answer.',
          ],
          solution: 'My first draft had three weaknesses. The notice rule was in a footnote and was easy to miss, so I will move it to the main text. The deposit was $255 on one page and unclear on another, so I will correct the numbers and re-add them. I also had no rule for a dispute, so I will add a line asking for an email first. I will ask a lawyer whether my late fee is allowed in my state.',
          review: 'Looks for: three specific weaknesses, a concrete fix for each, and a real question for a professional. Honest, not defensive.',
          after: 'Specific and honest. A review note like this is exactly what a manager wants to see.',
        },
      },
      {
        note: {
          prompt: 'What did your cold reader misunderstand, or what do you think they would misunderstand? One or two sentences.',
          example: 'My friend would think the deposit comes out of the price. I need to say the deposit counts toward the total.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last sitting next: you finish the file, learn to show it honestly, and decide what to learn next.' },
    ],
    recap: [
      'Stress-test a draft against non-payment, late cancelling, harm, a dispute and copying; close each gap with the smallest clause.',
      'Check that names, dates and numbers match everywhere, that scope and cancellation are stated, and that a cold reader understands it.',
      'Apply the front page test, and list what you cannot judge as questions for a lawyer or accountant.',
    ],
    words: [
      { term: 'stress test', means: 'trying to break a draft with the things that tend to go wrong' },
      { term: 'cold reader', means: 'someone who has not seen your draft and reads it fresh' },
      { term: 'gap', means: 'a risk that no line of your file answers' },
      { term: 'front page test', means: 'asking whether you would be comfortable if your terms and reasons were on a front page' },
    ],
    homework: {
      deed: 'Stress-test your file and have someone read it cold',
      how: '1. Run the five stress tests and the checklist on your drafts, and note every gap.\n2. Fix each gap with the smallest clause that closes it, and check that every number matches.\n3. Ask a friend or family member to read it cold and tell you in their own words what it says.\n4. Write a short list of questions for a lawyer or accountant, and save everything in your file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bus202-16',
    title: 'Your project, step four: finish, show and name the skill',
    minutes: 13,
    goals: [
      'Assemble and label the finished file honestly',
      'Write truthful résumé bullets and a short interview story',
      'Choose what to learn and who to ask next',
    ],
    steps: [
      {
        say: 'You have a plan, a memo, an agreement and a stress-tested file. Today you finish it and learn to show it honestly.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Assemble the file',
            'Résumé bullets that are true',
            'A short interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it so a stranger can follow it in five minutes. Order and labels do half the work.',
        board: {
          title: 'Assemble the file',
          lines: [
            'A cover page: venture, date, one-line purpose',
            'The five parts, in order',
            'A page of open questions for a professional',
            'Remove private details: addresses, account numbers',
            'Save a PDF, and keep a copy',
          ],
        },
      },
      { say: 'Put a line on the cover: “Learning project, not legal advice.” It protects you, and it tells the reader exactly what they are holding.' },
      { say: 'Where can it live? A portfolio folder, a personal site, a link on a résumé. If it contains a real client’s details, take them out first.' },
      {
        say: 'Now words for a résumé. A good bullet has an action, what you did and what came of it. Keep every verb true.',
        board: {
          title: 'Résumé bullets: action, what, result',
          lines: [
            'Drafted a one-page customer agreement for a tutoring service',
            'Compared an LLC and a sole proprietorship by cost and risk',
            'Stress-tested terms against five failures; rewrote two clauses',
            'Do not write: “practiced law” or “legal expert”',
          ],
        },
      },
      { say: 'Use verbs you can defend: drafted, compared, reviewed, tested, revised, explained. Do not claim you practiced law or gave legal advice.' },
      { say: 'Practice it aloud once. Written sentences and spoken sentences are different, and the spoken one is what the interviewer hears.' },
      { say: 'For an interview, tell a short story: the situation, the task, what you did and what changed. Keep it under two minutes.' },
      { say: 'Example: “I wrote an agreement for a tutoring business. A friend misread my cancellation rule, so I rewrote it with a 24-hour number.”' },
      {
        check: {
          ask: 'Which résumé bullet is truthful and strong for this project?',
          replies: ['Served as in-house counsel for a startup', 'Drafted a plain-English agreement and revised it after a cold reader misread a clause', 'Practiced business law', 'Gave legal advice to small businesses'],
          right: 1,
          why: 'It states what you actually did and what changed. The others claim a role or licensed work you did not do, which is misleading.',
        },
      },
      {
        check: {
          ask: 'Before posting your file in a portfolio, what should you remove?',
          replies: ['The title page', 'Private details such as addresses, account numbers and any real client’s information', 'The cover line saying it is a learning project', 'The page of open questions'],
          right: 1,
          why: 'Private details do not belong on a public page. The “learning project” line and the open questions are honest, and they help the reader.',
        },
      },
      {
        say: 'Next steps. HR 302, Employment Law & Compliance, goes deep on work law. For real advice, SCORE offers free small-business mentors.',
        board: {
          title: 'Where to go next',
          lines: [
            'HR 302: Employment Law & Compliance',
            'SCORE: free small-business mentors',
            'A lawyer, before real customers sign',
            'Bar association referrals and law school clinics',
          ],
        },
      },
      { say: 'Before real money moves, have a lawyer review any agreement. Many bar associations run low-cost referrals, and some law schools run clinics.' },
      {
        lab: {
          title: 'A short mock interview',
          at: 1,
          intro: 'Come to the interview table. Odette is interviewing you for an assistant job and asks about your project. Answer well.',
          steps: [
            {
              do: 'Hear her question',
              see: 'Odette says, “I see you made a legal readiness file. Tell me about it, and tell me what you would not claim.”',
            },
            {
              do: 'Pick the best opening',
              ask: 'Which opening is best?',
              replies: ['“I am basically a lawyer now.”', '“I drafted an agreement for a venture, tested it, and fixed what a reader misread.”', '“It was nothing.”'],
              right: 1,
              why: 'It names what you did and what happened, with no inflated claim. A short true account beats a grand one.',
            },
            {
              do: 'Handle the follow-up',
              ask: 'She asks, “Would you use that agreement with real customers as is?” What do you say?',
              replies: ['“Yes, it is fully legal.”', '“I would have a lawyer review it first, since this was a learning project.”', '“Contracts do not matter.”'],
              right: 1,
              why: 'Knowing the limits of your work builds trust. Saying you would get review is exactly what a careful employer wants to hear.',
            },
          ],
          record: 'In your own words: what is one true sentence about your project you would be proud to say?',
          after: 'Honest, specific and brief. That answer shows judgment, which is what the course was for.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write three résumé bullets for your project, one per line or sentence. Start each with a true action verb, say what you did, and avoid claiming to have practiced law.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Uses at least two action verbs', count: '\\b(Drafted|Compared|Tested|Reviewed|Wrote|Revised|Built|Created|Checked|Planned|Rewrote|Researched)\\b', min: 2, flags: 'i' },
            { name: 'Mentions the file or its parts', uses: '\\b(agreement|memo|file|policy|contract|checklist)\\b', flags: 'i' },
            { name: 'Does not claim to have practiced law', lacks: '\\b(practiced law|legal expert|attorney at law|gave legal advice|licensed)\\b', flags: 'i' },
          ],
          hints: [
            'Begin each bullet with a verb: Drafted, Compared, Tested.',
            'Say what was produced and what improved, without claiming a legal job.',
          ],
          solution: 'Drafted a one-page plain-English customer agreement for a small tutoring service. Compared an LLC and a sole proprietorship by cost and risk, and wrote a structure memo. Tested my terms against five failure cases and rewrote two clauses after a cold reader misunderstood them.',
          review: 'Looks for: true action verbs, concrete items made, a result or improvement, and no claim of licensed or professional legal work.',
          after: 'Those three bullets are true, specific and strong. They will hold up in any interview.',
        },
      },
      {
        explain: {
          ask: 'In two or three sentences, say what your finished file shows an employer about you.',
          look: ['read', 'risk', 'plain', 'judgment'],
          model: 'It shows I can read a contract, spot the risks in a small venture, write clearly in plain English, test my own work, and know when to ask a professional.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is BUS 202. You can read a contract, name a risk, and choose between what is legal and what is right. Go and use it.' },
    ],
    recap: [
      'Assemble the file in order with a cover line, “Learning project, not legal advice,” a page of open questions, and private details removed.',
      'Write résumé bullets with true action verbs, what you did and what changed; never claim you practiced law or gave legal advice.',
      'Tell a short interview story, and before real customers sign anything, have a lawyer review it.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder or page of work you can show to an employer or client' },
      { term: 'action verb', means: 'a verb such as drafted or tested that says what you did' },
      { term: 'open questions', means: 'a page listing what you could not judge and will ask a professional' },
      { term: 'SCORE', means: 'a nonprofit, partnered with the SBA, offering free small-business mentoring' },
    ],
    homework: {
      deed: 'Finish your file, save it as a PDF and write three true bullets',
      how: '1. Put your file in order with a cover page that says “Learning project, not legal advice.”\n2. Remove private details, add the page of open questions, and save a PDF plus a copy.\n3. Write three résumé bullets, each starting with a true verb.\n4. Practice your two-minute story out loud once, and tell one person.',
      link: 'https://www.score.org',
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
  {
    ask: 'A tutor emails, “I’ll tutor your son for $50 an hour.” The parent replies, “Great, but $40.” The tutor answers, “Fine, $40.” At which message did the contract form?',
    replies: ['The tutor’s first email', 'The parent’s reply of $40', 'Neither: nothing was signed', 'The tutor’s “Fine, $40”'],
    right: 3,
    why: 'The parent’s “$40” was a counteroffer that ended the first offer. The tutor’s “Fine, $40” accepted that counteroffer, so the contract formed there. Tutoring needs no signed writing.',
  },
  {
    ask: 'A cafe contracts to buy 200 chairs at $40 each. The seller fails to deliver. The cafe buys 200 chairs elsewhere at $46 each and pays $150 for rush shipping. Its damages with cover are:',
    replies: ['$1,200', '$1,350', '$1,500', '$9,350'],
    right: 1,
    why: 'Extra cost per chair is $6, and 200 × 6 = $1,200. Add $150 of incidental shipping: $1,350. The $9,200 or so spent in total is not recovered, only the extra.',
  },
  {
    ask: 'A C corporation earns $50,000. Assume 21% corporate tax, then it pays everything left to its one shareholder as a dividend taxed at 15%. How much does the shareholder keep?',
    replies: ['$33,575', '$39,500', '$35,000', '$29,000'],
    right: 0,
    why: 'After corporate tax: 50,000 × 0.79 = 39,500. After dividend tax: 39,500 × 0.85 = $33,575. The $39,500 ignores the second tax.',
  },
  {
    ask: 'A $2,000 photo shoot contract says the photographer owes $1,000 for every day a delivery is late, though a late delivery costs the client almost nothing. A court is likely to treat the clause as:',
    replies: ['A fair forecast of loss', 'A guaranteed way to collect', 'A penalty it may refuse to enforce', 'A valid term because both signed'],
    right: 2,
    why: 'Liquidated damages must be a reasonable forecast of loss. A huge daily charge for a small loss reads as a threat, so a court will probably call it a penalty.',
  },
  {
    ask: 'An hourly employee earns $20 an hour and works 44 hours in a week. Overtime is 1.5 times the rate over 40 hours. What is his gross pay?',
    replies: ['$880', '$920', '$840', '$960'],
    right: 1,
    why: 'Regular: 40 × 20 = 800. Overtime rate is $30, for 4 hours: 120. Total $920. Paying all 44 hours at $20 gives $880, which short-pays the overtime.',
  },
  {
    ask: 'A software contract renews automatically unless you give 30 days’ notice before the term ends on June 30. By what date must you act to stop the renewal?',
    replies: ['By July 1', 'By May 31', 'By June 29', 'Any time before the renewal begins'],
    right: 1,
    why: 'Thirty days before June 30 is May 31. Acting later means the renewal can stand. Put the date in a calendar when the contract is signed.',
  },
  {
    ask: 'A landscaper wants a helper who will work his hours with his mower and follow his instructions, and plans to call him a contractor to skip paperwork. The most likely result is:',
    replies: ['It works, because the contract says so', 'It is legal if the helper agrees', 'The helper is probably an employee, so the label is misclassification', 'The helper becomes a business partner'],
    right: 2,
    why: 'Control over how, when and with what tools points to an employee. A label cannot change the facts, and misclassifying brings penalties.',
  },
  {
    ask: 'A shop emails a sale announcement to its customers. Which is required under the federal CAN-SPAM law?',
    replies: ['Sending only to people who bought twice', 'A subject line that leaves the offer vague', 'A lawyer’s signature on each message', 'A working way to unsubscribe and a real postal address'],
    right: 3,
    why: 'Commercial email must give a clear opt-out that is honored, a postal address, and honest subject lines. A vague subject line is the opposite of what the law asks.',
  },
  {
    ask: 'In your project’s stress test, a friend reads your cancellation clause cold and misreads it. What is the best response?',
    replies: ['Explain that she is wrong', 'Rewrite the clause more plainly and have someone read it cold again', 'Delete the clause', 'Keep it, since you know what you meant'],
    right: 1,
    why: 'If a reasonable reader misreads it, the writing is the problem. Plain rewriting and a fresh reader fix it. Deleting it leaves a gap and keeping it invites a dispute.',
  },
  {
    ask: 'You finished a learning-project agreement for a tutoring service. Which résumé bullet is truthful and strong?',
    replies: ['Practiced business law for small companies', 'Gave legal advice on contracts', 'Drafted a plain-English customer agreement and revised it after a cold reader misread a clause', 'Served as legal counsel to a tutoring firm'],
    right: 2,
    why: 'It says what you really did and what changed. The others claim licensed work or a role you did not hold, which is misleading.',
  },
];
