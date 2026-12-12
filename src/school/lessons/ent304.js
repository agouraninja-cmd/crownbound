// ENT 304 — Launching & Running a Small Company. Professor Rafaela Zubiaurre, the Stall
// Workshop, the Launch Yard (Goldmark, the Business Campus).
// The checklist of a real U.S. launch: legal structure and registration; EIN, bank account,
// licenses and sales tax; books, quarterly estimated taxes, insurance and cash flow; hiring
// (employee vs. contractor), contracts and the first ten customers.
// ENT 302 owns the model; ENT 303 owns funding. Practice varies by state: say "check your state".
// Numbers that tie out:
//   LLC profit $50,000, 60/40 → $30,000 and $20,000;
//   price $1,000 + 8% tax = $1,080 (tax $80); scarf $24 at 7% → tax $1.68, total $25.68;
//   self-employment: $40,000 × 0.9235 = $36,940 × 15.3% = $5,651.82;
//   cash: open $3,000, supplies $2,000 paid, $5,000 invoice unpaid → cash $1,000 though profit $3,000;
//   employer FICA 7.65% × $3,000 = $229.50; funnel: 10 ÷ 0.20 = 50 talks; 50 ÷ 0.25 = 200 messages.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ent304-1',
    title: 'Choosing a structure and registering the business',
    minutes: 14,
    goals: [
      'Compare a sole proprietorship, an LLC and a corporation',
      'Explain how an LLC is taxed and what limited liability does and does not do',
      'List the steps to form and register a business',
    ],
    steps: [
      {
        say: 'Welcome to ENT 304, the practical class. By the end you will have the checklist of a real launch. We begin with the legal shape of your business.',
        board: {
          title: 'ENT 304 · Launching a company',
          lines: [
            'A legal structure decides three things:',
            'Who is liable if the business is sued or cannot pay',
            'How the profit is taxed',
            'How much paperwork you carry every year',
          ],
        },
      },
      { say: 'Here is the surprise. If you simply start selling, you already have a structure: alone, a sole proprietorship; with a partner, a general partnership.' },
      { say: 'Neither needs a filing, and neither protects your own money. We start with the one-person kind, because most founders begin there.' },
      {
        say: 'A sole proprietorship is you. The business and you are the same legal person. That is simple and cheap, and it carries a real risk.',
        board: {
          title: 'Sole proprietorship',
          lines: [
            'Starts automatically when you begin selling',
            'Profit goes on your own tax return (Schedule C)',
            'You are personally liable for business debts and lawsuits',
            'Working under a business name may need a “DBA” filing',
          ],
        },
      },
      { say: 'Personal liability means a customer who wins a lawsuit can go after your car and savings, sometimes your home. The next structure helps with that.' },
      {
        say: 'A limited liability company, an LLC, is a separate legal entity created by filing with a state. Its owners are called members.',
        board: {
          title: 'LLC',
          lines: [
            'Formed by filing with a state; a fee, often an annual report',
            'Members are generally not personally liable for its debts',
            'Taxed by default as a pass-through: profit flows to owners',
            'An operating agreement says who owns and decides what',
          ],
        },
      },
      { say: 'Pass-through: by default the LLC pays no federal income tax itself. Profit is reported on the owners’ returns, whether or not they took it out.' },
      {
        solve: {
          title: 'Pass-through profit',
          prompt: 'A two-member LLC owned 60% and 40% earns $50,000 of profit this year. How much profit is reported on the 60% member’s personal return?',
          answer: 30000,
          unit: 'dollars',
          accept: ['$30,000', '30000', '30k', '$30k'],
          hints: [
            'Pass-through: each owner reports their share of profit.',
            'The share is 60% of the profit.',
            '0.60 × 50,000 = 30,000.',
          ],
          solution: 'Profit passes through by ownership. 60% × $50,000 = $30,000 on the 60% member’s return; the 40% member reports $20,000.',
          after: 'Right, even if she left every dollar in the business bank account.',
        },
      },
      {
        check: {
          ask: 'A one-person LLC loses a lawsuit and owes $90,000, far more than it has. What usually protects the owner’s house?',
          replies: [
            'Nothing, an LLC is the same as a sole proprietorship',
            'Limited liability: the LLC’s debts are generally the LLC’s, not hers',
            'The state pays the difference',
            'Her tax filing status',
          ],
          right: 1,
          why: 'That is what limited liability is for. It has limits: personal guarantees, her own wrongdoing, or mixing personal and business money can expose her.',
        },
      },
      {
        say: 'Limited liability is not magic. If you personally guarantee a loan, or you mix personal and business money, a court can look through the LLC to you.',
        board: {
          title: 'Keep the shield up',
          lines: [
            'Never mix personal and business money; use a business account',
            'Sign contracts as the company, not as yourself',
            'Keep the annual filings and fees current',
            'A personal guarantee on a loan still makes you liable',
          ],
        },
      },
      {
        say: 'A corporation is a separate taxpayer owned through shares. A C corporation pays federal tax at 21% on profit, and owners are taxed again on dividends.',
        board: {
          title: 'Corporations',
          lines: [
            'C corp: pays its own 21% federal tax; dividends taxed again',
            'S corporation: a tax election, not a different entity',
            'S corp: profit passes through; up to 100 shareholders, one class',
            'Investors often expect a C corporation (ENT 303)',
          ],
        },
      },
      { say: 'Cost matters too. Every extra structure adds fees, forms and an annual report. Pay for protection when you have something to protect.' },
      {
        check: {
          ask: 'Which description of an S corporation is correct?',
          replies: [
            'A tax election that lets profit pass through to the owners',
            'A kind of LLC with no owners',
            'A business with no taxes at all',
            'A structure only for nonprofits',
          ],
          right: 0,
          why: 'S status is a tax election made with the IRS, not a separate entity type. It passes profit through, with limits such as 100 shareholders and one class of stock.',
        },
      },
      { say: 'One more fact. A structure is not forever. Many founders start as sole proprietors, move to an LLC, and change again when investors arrive.' },
      { say: 'So how do most solo founders choose? For a small service or retail business with no outside investors, an LLC in your home state is the common answer.' },
      { say: 'People talk about forming in Delaware. That suits venture-backed startups. A local shop would pay a second state’s fees. Check your state.' },
      {
        lab: {
          title: 'Matching structure to the founder',
          at: 0,
          intro: 'Come to the demonstration table. I have four cards on the table. Work through each one and tell me why.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Sunniva sells scarves at weekend markets, alone, for $3,000 a season. What must she file to have a legal structure?',
              replies: [
                'Nothing: she is a sole proprietor, though an LLC would protect her',
                'A C corporation',
                'Two partners',
              ],
              right: 0,
              why: 'Selling as an individual makes her a sole proprietor automatically. An LLC is a cheap upgrade once the risk grows.',
            },
            {
              do: 'Read the second card',
              ask: 'A two-person bike repair shop with customers’ bikes in its garage. Which structure fits best?',
              replies: ['An LLC', 'A general partnership, with no filing', 'A C corporation with venture capital'],
              right: 0,
              why: 'Customers’ property and shared ownership create real liability, and a general partnership shields neither owner. An LLC with an operating agreement protects both.',
            },
            {
              do: 'Read the third card',
              see: 'A software founder plans to raise a seed round from venture investors. The “C corporation” tag fits: funds usually insist on it. Ask a startup lawyer before you file.',
            },
            {
              do: 'Read the fourth card',
              ask: 'Registering the name “Brightwheel Bikes” in the state. What do you check first?',
              replies: [
                'That nobody else is already using it in the state’s business search',
                'That the website is blue',
                'That the name has fewer than five letters',
              ],
              right: 0,
              why: 'States will not register a name that is taken or too close to one. Search the state’s business database, then the trademark database too.',
            },
          ],
          record: 'In your own words: which structure fits your idea today, and what would make you change it?',
          after: 'Choose what fits now, and know the trigger for changing it.',
        },
      },
      {
        say: 'Forming an LLC takes a few steps. Search a name, file the articles of organization, name a registered agent and write the operating agreement.',
        board: {
          title: 'Forming an LLC, in order',
          lines: [
            '1 Search the name  2 File articles of organization',
            '3 Name a registered agent (receives legal papers)',
            '4 Write an operating agreement',
            '5 Pay the state fee: from under $50 to about $500',
            'Check your state: names and fees vary',
          ],
        },
      },
      { pause: 'Questions about structures? Next we get an EIN, a bank account, and find the permits. Check your own state’s secretary of state website tonight.' },
      {
        note: {
          prompt: 'Which structure would you pick for your idea today and why? Note one fact about your state’s LLC fee or annual filing you could look up.',
          example: 'An LLC: customers’ property. Check my state’s fee and annual report.',
        },
      },
    ],
    recap: [
      'A sole proprietorship exists automatically, with no protection: you are personally liable.',
      'An LLC is formed by a state filing; its owners are generally not personally liable, and by default its profit passes through to their returns.',
      'A C corporation pays its own 21% federal tax; an S corporation is a tax election; investors often expect a C corporation.',
      'Form by searching the name, filing articles, naming a registered agent and writing an operating agreement; keep business money separate.',
    ],
    words: [
      { term: 'sole proprietorship', means: 'A business that is legally the same as its owner; no filing needed, no liability protection.' },
      { term: 'LLC', means: 'Limited liability company: a legal entity whose owners are generally not personally liable for its debts.' },
      { term: 'pass-through taxation', means: 'Profit is taxed on the owners’ returns instead of a separate business return.' },
      { term: 'articles of organization', means: 'The document filed with a state to create an LLC; some states use another name.' },
      { term: 'operating agreement', means: 'An LLC’s written rules: who owns what, who decides, how profit is shared.' },
      { term: 'registered agent', means: 'A person or service in the state who receives legal papers for the business.' },
      { term: 'DBA', means: '“Doing business as”: registering a trade name other than your own, or your company’s, legal name.' },
    ],
    homework: {
      deed: 'Look up your state’s LLC filing steps and fee',
      how: 'Find your state’s secretary of state business site. Write down: the filing name for an LLC, the fee, whether there is an annual report and its fee, and whether your business name is free. Search the name there. Then decide: sole proprietor or LLC, and say why in two lines.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ent304-2',
    title: 'EIN, bank account, licenses and sales tax',
    minutes: 14,
    goals: [
      'Get an EIN and open a business bank account in the right order',
      'Work out which licenses and permits a business needs',
      'Explain how sales tax is collected and calculated',
    ],
    steps: [
      {
        say: 'You have a name and a structure. Now the paperwork that makes a business real to banks, the IRS and your city. Order matters.',
        board: {
          title: 'A launch checklist, in order',
          lines: [
            '1 Form the business (LLC filing, or DBA)',
            '2 Get an EIN from the IRS',
            '3 Open a business bank account',
            '4 Licenses, permits, and a sales tax permit',
          ],
        },
      },
      {
        say: 'An EIN, an employer identification number, is nine digits. Think of it as a Social Security number for the business. It identifies it to the IRS.',
        board: {
          title: 'The EIN',
          lines: [
            'A nine-digit tax ID for the business, from the IRS',
            'It is free, online at irs.gov, and arrives right away',
            'Needed to hire, to open most accounts, and for multi-member LLCs',
            'Sole proprietors may use an SSN, but an EIN keeps it private',
          ],
        },
      },
      { say: 'Watch for sites that charge you to “file” an EIN. The IRS charges nothing. Go to irs.gov and apply there.' },
      {
        say: 'Next, a business bank account. The bank wants your EIN and formation papers. Keep business money out of your own account; it protects your shield.',
        board: {
          title: 'The business account',
          lines: [
            'Bring: EIN, formation papers, operating agreement, photo ID',
            'All income in; all expenses out; owner pay by transfer',
            'Never mix personal and business money',
            'Add a business credit card for expenses',
          ],
        },
      },
      {
        check: {
          ask: 'You just filed your LLC. In what order do you do the next two steps?',
          replies: [
            'Open the bank account, then get an EIN',
            'Get an EIN, then open the bank account',
            'Neither is needed until you earn $10,000',
            'Hire an employee first',
          ],
          right: 1,
          why: 'Banks ask for the EIN when you open a business account. The EIN is free and quick, so get it first.',
        },
      },
      {
        say: 'Licenses and permits. They come from three levels of government. Many small businesses need only the local and state ones, but you have to ask.',
        board: {
          title: 'Who requires what',
          lines: [
            'Local: business license; zoning for a home business',
            'State: professional licenses, a seller’s or sales tax permit',
            'Health permits for food; many states have cottage food rules',
            'Federal: only some fields, such as alcohol or firearms',
          ],
        },
      },
      { say: 'How do you find yours? Try the SBA’s permit page and your state’s business portal, then call your city clerk and describe your exact business.' },
      {
        say: 'Now sales tax. In the U.S. there is no federal sales tax. States set it, and many cities and counties add their own.',
        board: {
          title: 'Sales tax',
          lines: [
            'A state tax added to a sale; local tax may stack on top',
            'You collect it from the customer; it is not your income',
            'You remit it to the state on a set schedule',
            'No state tax: DE, MT, NH, OR (AK has local ones)',
          ],
        },
      },
      { say: 'On marketplaces like Etsy or Amazon, the platform collects the tax for you in nearly every state. Your own direct sales are still yours to handle.' },
      { say: 'Services are taxed differently. Many states tax goods and exempt most services. The rules differ a lot, so ask your state’s revenue department.' },
      { say: 'A home business may also need a zoning permit. Ask your city before you hang a sign or have customers come to the house.' },
      { say: 'First you register with the state for a sales tax permit. Collecting before you register is a problem. Then you collect, record and send it in.' },
      { say: 'Since South Dakota v. Wayfair (2018), states can make out-of-state sellers collect once sales there pass a threshold. That link is called nexus.' },
      {
        solve: {
          title: 'Backing the tax out',
          prompt: 'At month end the cashbox holds $1,080 from sales that included 8% sales tax. How much of it is sales tax you owe the state?',
          answer: 80,
          unit: 'dollars',
          accept: ['$80', '80'],
          hints: [
            'The $1,080 is the price plus the tax. Price × 1.08 = 1,080.',
            'Divide 1,080 by 1.08 to find the price before tax.',
            '1,080 ÷ 1.08 = 1,000, so the tax is 1,080 − 1,000.',
          ],
          solution: 'Price × 1.08 = $1,080, so price = $1,000. Tax = $1,080 − $1,000 = $80. Taking 8% of $1,080 would be wrong.',
          after: 'That $80 was never yours. Keep it where you can see it.',
        },
      },
      {
        check: {
          ask: 'You sell a $50 item where tax is 6%. You pocket the $3 tax as extra profit. What is wrong?',
          replies: [
            'Nothing: tax is part of the price',
            'The tax belongs to the state; you must remit it',
            'Tax applies only to online sales',
            'It is correct if you are a small business',
          ],
          right: 1,
          why: 'You collect sales tax on the state’s behalf. Keeping it, or spending it, is how businesses get penalties and trouble.',
        },
      },
      {
        lab: {
          title: 'A sale at the stall',
          at: 1,
          intro: 'Let’s go to the market stalls. Sunniva is ringing up a customer, and she has just registered for a sales tax permit. Watch how she handles it.',
          steps: [
            {
              do: 'Ring up the scarf',
              see: 'A scarf is $24. The local rate is 7%. The register adds the tax line and the customer pays the total.',
            },
            {
              do: 'Work out the tax',
              ask: 'What is the tax on a $24 scarf at 7%?',
              replies: ['$1.68', '$1.70', '$16.80'],
              right: 0,
              why: '$24 × 0.07 = $1.68. The customer pays $25.68 in all.',
            },
            {
              do: 'Put the tax aside',
              see: 'Sunniva drops $1.68 into a separate envelope marked “state.” She says: “That money is only on loan to me until the filing date.”',
            },
            {
              do: 'A customer offers cash',
              ask: 'A visitor offers to buy for cash and says “skip the tax, I won’t tell.” What should she do?',
              replies: [
                'Take the cash and skip the tax',
                'Charge the tax as normal',
                'Lower the price by the tax amount and leave tax off the receipt',
              ],
              right: 1,
              why: 'The tax is owed whether or not anyone notices. Tell the customer it is the law, charge it and record it.',
            },
          ],
          record: 'In your own words: where would you keep the sales tax you collect, and how often will you check it?',
          after: 'Separate the state’s money from yours from the first sale.',
        },
      },
      { pause: 'Questions on EINs, permits or sales tax? Next: books, taxes on your own income, and insurance.' },
      {
        explain: {
          ask: 'Explain why you open a separate business bank account right after getting an EIN.',
          look: ['mix', 'liability', 'records', 'EIN', 'tax'],
          model: 'It keeps personal and business money apart, which protects limited liability, keeps clean records for taxes, and many banks require the EIN and formation papers to open it.',
        },
      },
    ],
    recap: [
      'The order is: form the business, get a free EIN from the IRS, then open a business bank account.',
      'Licenses and permits come from local, state and sometimes federal levels; ask your city, your state’s business portal and the SBA.',
      'Sales tax is set by states and localities; you register, collect it from customers, and remit it, because it is not your income.',
      'To back tax out of a total, divide by one plus the rate.',
    ],
    words: [
      { term: 'EIN', means: 'Employer identification number: a free nine-digit tax ID for a business, from the IRS.' },
      { term: 'business license', means: 'Local permission to operate a business, from a city or county.' },
      { term: 'permit', means: 'Specific permission for an activity, such as food service or a home business.' },
      { term: 'sales tax permit', means: 'A state registration that lets and requires you to collect sales tax.' },
      { term: 'remit', means: 'To send the tax you collected to the government.' },
      { term: 'nexus', means: 'A connection to a state, such as sales, that makes you collect its tax.' },
    ],
    homework: {
      deed: 'List every permit and tax registration you would need',
      how: 'For your idea, write the city, county and state. Look up your city or county’s business license page, your state’s sales tax permit rules, and whether your business sells taxable goods or services. Write each one with its fee and where you would apply. Try the SBA’s licenses and permits page to check you missed none.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ent304-3',
    title: 'Books, quarterly taxes, insurance and cash flow',
    minutes: 14,
    goals: [
      'Keep simple books and tell profit from cash',
      'Estimate self-employment tax and know the quarterly due dates',
      'Say which kinds of insurance a small business considers',
    ],
    steps: [
      {
        say: 'This lesson is about staying alive. Many small businesses get into trouble over cash running short, or over a tax bill nobody planned for.',
        board: {
          title: 'Four habits that keep you alive',
          lines: [
            'Keep books every week, not every year',
            'Know your cash, not just your profit',
            'Set tax money aside and pay each quarter',
            'Insure the risks that could end the company',
          ],
        },
      },
      {
        say: 'Books means a record of every dollar in and out. A spreadsheet works to start. Software helps later. What matters is a habit: a little each week.',
        board: {
          title: 'Simple books',
          lines: [
            'Record every sale and every expense with the date',
            'Keep the receipt or invoice for each one',
            'Sort expenses into categories: supplies, fees, travel…',
            'Match your records to the bank statement monthly',
          ],
        },
      },
      { say: 'Keep records at least three years in most cases, longer for some. The IRS can ask, and a lender will want them too.' },
      {
        say: 'Now profit versus cash. Profit is sales minus costs, counted when you bill. Cash is what is in the bank. A business can be profitable and broke.',
        board: {
          title: 'Profit is not cash',
          lines: [
            'March: you buy $2,000 of supplies and pay now',
            'You invoice a customer $5,000, due in 30 days',
            'Profit on paper = $5,000 − $2,000 = $3,000',
            'Cash in the bank = $3,000 start − $2,000 = $1,000',
          ],
        },
      },
      {
        solve: {
          title: 'Cash at the end of March',
          prompt: 'You start March with $3,000 in the bank. You pay $2,000 for supplies. You invoice a customer $5,000, due in April, and nothing else happens. How much cash do you have at the end of March?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000', '1000'],
          hints: [
            'Cash only changes when money actually moves.',
            'The $5,000 invoice has not been paid yet.',
            '3,000 − 2,000 = 1,000.',
          ],
          solution: 'Only the supplies payment moved cash: $3,000 − $2,000 = $1,000. The $5,000 is owed to you, but it is not cash until it is paid.',
          after: 'Right. Profitable on paper, thin in the bank. That gap is how good businesses get in trouble.',
        },
      },
      { say: 'Close the gap with terms. Ask for a deposit, send invoices the day the work is done, and follow up when one is late. Managing cash is mostly asking.' },
      {
        check: {
          ask: 'A business shows a $6,000 profit for March but has $400 in the bank. What is the most likely cause?',
          replies: [
            'The bank made a mistake',
            'Customers have not yet paid invoices that count as sales',
            'Profit and cash are always equal',
            'Taxes were paid early',
          ],
          right: 1,
          why: 'Sales on credit count as profit when billed but become cash only when paid. Tracking what is owed to you shows the gap.',
        },
      },
      { say: 'And keep your books honest against the bank. Once a month, make sure every line in your records matches a line on the bank statement.' },
      {
        say: 'Now taxes. A sole proprietor or LLC member is self-employed. No one withholds, so you pay income tax and self-employment tax yourself.',
        board: {
          title: 'Self-employment tax',
          lines: [
            'It covers Social Security and Medicare: 15.3% in all',
            'Base: net profit × 0.9235 (the employer-half adjustment)',
            '$40,000 profit × 0.9235 = $36,940',
            'Tax = $36,940 × 15.3% = $5,651.82',
            'This is on top of ordinary income tax',
          ],
        },
      },
      {
        solve: {
          title: 'Self-employment tax',
          prompt: 'A freelancer’s net profit for the year is $60,000. Using net profit × 0.9235 × 15.3%, what is her self-employment tax? (Round to the dollar.)',
          answer: 8478,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$8,478', '8478', '8477.7', '$8,477.70'],
          hints: [
            'Start with 60,000 × 0.9235.',
            '60,000 × 0.9235 = 55,410.',
            '55,410 × 0.153 = about 8,478.',
          ],
          solution: '$60,000 × 0.9235 = $55,410. $55,410 × 0.153 = $8,477.73, about $8,478. This is only the self-employment tax.',
          after: 'Plan on that plus income tax. Many freelancers set aside a quarter or more of profit; check your own numbers.',
        },
      },
      {
        say: 'The IRS wants taxes as you earn. If you expect to owe $1,000 or more, you pay estimated taxes four times a year, using Form 1040-ES.',
        board: {
          title: 'Estimated tax dates',
          lines: [
            'Q1: April 15    Q2: June 15',
            'Q3: September 15    Q4: January 15 (next year)',
            'Weekend or holiday: the next business day',
            'Safe harbor: pay 90% of this year or 100% of last year',
          ],
        },
      },
      { say: 'The 100% rule becomes 110% if last year’s adjusted gross income was over $150,000. Missing a payment can bring a penalty. Save every month.' },
      {
        check: {
          ask: 'A new freelancer earns $2,000 a month and has not paid any tax by April 20. What is the lesson?',
          replies: [
            'Nothing is due until next April',
            'She should set tax money aside monthly and pay each quarter',
            'Self-employed people pay no tax on small incomes',
            'The bank will pay it for her',
          ],
          right: 1,
          why: 'No one withholds for her. Estimated payments are due four times a year, so she should save from each payment and pay on schedule.',
        },
      },
      { say: 'Set the tax money aside the day you are paid, in its own savings account. A bill in January you saved for is a chore; one you did not is a crisis.' },
      {
        say: 'Last, insurance. It exists for the risk that would end you. You do not need every policy. You need the ones that match what you do.',
        board: {
          title: 'Common business insurance',
          lines: [
            'General liability: a customer is hurt or property damaged',
            'Professional liability: a mistake in your advice or work',
            'Property: your equipment and stock',
            'Workers’ comp: employees hurt at work; required in most states',
            'Business owner’s policy bundles liability and property',
          ],
        },
      },
      { say: 'Home policies often skip business equipment and customers, and personal auto may not cover deliveries. Ask an agent what yours excludes.' },
      {
        lab: {
          title: 'The cash log and a windy afternoon',
          at: 1,
          intro: 'Over at the stalls, Sunniva has two things to show you: her cash log and what a windy afternoon taught her about risk.',
          steps: [
            {
              do: 'Read her cash log',
              see: 'Cash taken: $620 on Saturday. Of that, $140 is a deposit on a big order for next month, and $35 is sales tax. The notebook has three columns: sales, tax, deposit.',
            },
            {
              do: 'Spend the cash',
              ask: 'She wants to treat the whole $620 as free money. How much is truly hers to spend as she likes today?',
              replies: [
                'All $620',
                '$445: take out the tax and the deposit for later work',
                '$140, just the deposit',
              ],
              right: 1,
              why: 'The $35 tax goes to the state, and the $140 deposit is owed as work, or a refund, until the order is filled. $620 − $35 − $140 = $445.',
            },
            {
              do: 'A gust of wind',
              see: 'A wind tips her display, and a customer’s bag is torn. It could have hurt someone. Sunniva checks the market’s policy: it covers the market itself, not the sellers.',
            },
            {
              do: 'Choose a policy',
              ask: 'Which insurance covers a customer tripping over her display?',
              replies: ['General liability', 'Workers’ comp', 'Cyber insurance'],
              right: 0,
              why: 'General liability pays for injuries to others and damage to their property. Workers’ comp covers employees.',
            },
          ],
          record: 'In your own words: which one risk could end your business, and what protects you from it?',
          after: 'Track cash, set tax aside, and insure the risk you cannot afford.',
        },
      },
      { pause: 'Questions about books, taxes or insurance? An accountant for one hour a year is cheap, and worth it.' },
      {
        note: {
          prompt: 'Write your monthly routine: what you will record each week, when you will set tax aside, and which insurance you will price.',
          example: 'Fridays: log sales. Each deposit: 25% to a tax account. Get a general liability quote.',
        },
      },
    ],
    recap: [
      'Keep books weekly: every sale and expense with its receipt, sorted by category and matched to the bank statement.',
      'Profit is not cash; an unpaid invoice is not money in the bank, so ask for deposits and invoice quickly.',
      'Self-employment tax is 15.3% of net profit × 0.9235; estimated taxes are due April 15, June 15, September 15 and January 15.',
      'Insure the risks that could end the business: general liability, property, professional liability, and workers’ comp for employees.',
    ],
    words: [
      { term: 'net profit', means: 'Sales minus all expenses.' },
      { term: 'cash flow', means: 'The movement of money in and out of the bank account over time.' },
      { term: 'self-employment tax', means: 'The Social Security and Medicare tax you pay yourself, 15.3% of a base of 92.35% of net profit.' },
      { term: 'estimated tax', means: 'Tax paid quarterly during the year by people whose income has no withholding.' },
      { term: 'general liability', means: 'Insurance for injuries or damage a business causes to others.' },
      { term: 'workers’ compensation', means: 'Insurance for employees hurt on the job; required in most states.' },
      { term: 'invoice', means: 'A bill sent to a customer for work done or goods delivered.' },
    ],
    homework: {
      deed: 'Set up a simple ledger and a tax-set-aside rule',
      how: 'Make a spreadsheet with columns: date, what, category, money in, money out, receipt saved. Enter ten pretend or real transactions. Then pick a percentage of income to move to a tax savings account, and put the four estimated-tax dates in your calendar. Get one insurance quote online.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ent304-4',
    title: 'Hiring, contracts and winning first customers',
    minutes: 14,
    goals: [
      'Tell an employee from an independent contractor',
      'List what a simple contract should say',
      'Plan outreach that can win your first ten customers',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You are legal, taxed and insured. Now people: whom you hire, what you put in writing, and who pays you first.',
        board: {
          title: 'People and promises',
          lines: [
            'Hiring: employee or contractor? It changes the paperwork',
            'Contracts: write the deal down',
            'First customers: ten real buyers, found by hand',
            'Everything here is a habit, not a form',
          ],
        },
      },
      { say: 'Say you need help. You can hire an employee or pay an independent contractor. They are different, and the IRS cares which one you pick.' },
      {
        say: 'The test is control. The IRS looks at behavior, money and the relationship. If you decide how, when and where, she is probably an employee.',
        board: {
          title: 'Employee or contractor?',
          lines: [
            'Behavior: who decides how the work gets done?',
            'Money: who owns the tools, who can profit or lose?',
            'Relationship: a contract, benefits, open-ended work?',
            'A contractor runs her own business and serves several clients',
          ],
        },
      },
      { say: 'Before a first hire, try a part-time contractor for one project. You learn what the work needs before you take on payroll.' },
      { say: 'Calling someone a contractor does not make her one. Misclassifying an employee can bring back taxes and penalties. When in doubt, ask an accountant.' },
      {
        say: 'With an employee you take on duties. You withhold her taxes, match Social Security and Medicare, verify work eligibility and carry workers’ comp.',
        board: {
          title: 'What an employee adds',
          lines: [
            'Forms: W-4 for withholding; I-9 for work eligibility',
            'You withhold her income tax and her share of FICA',
            'You pay a matching 7.65% FICA yourself',
            'Plus unemployment taxes and workers’ comp (check your state)',
          ],
        },
      },
      {
        solve: {
          title: 'Employer FICA',
          prompt: 'You pay an employee $3,000 a month. You owe a matching employer FICA tax of 7.65% of her pay. How much is that each month?',
          answer: 229.5,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$229.50', '229.50'],
          hints: [
            'The match is 7.65% of her gross pay.',
            '7.65% as a decimal is 0.0765.',
            '3,000 × 0.0765 = 229.50.',
          ],
          solution: 'FICA is 6.2% for Social Security plus 1.45% for Medicare = 7.65%. $3,000 × 0.0765 = $229.50 a month.',
          after: 'So she costs you about $3,229.50 before unemployment tax, insurance and any benefits. Hire for the whole cost.',
        },
      },
      {
        check: {
          ask: 'You hire a designer who works her own hours, uses her own computer and has four other clients. How is she likely classified?',
          replies: [
            'An employee, because you pay her',
            'An independent contractor',
            'A partner in your company',
            'It does not matter',
          ],
          right: 1,
          why: 'She controls her hours and tools and serves many clients. You collect a W-9 and, above the IRS threshold, send a 1099-NEC at year end.',
        },
      },
      {
        say: 'Now contracts. Spoken deals can bind you, but they are hard to prove. A simple written agreement protects both sides and looks professional.',
        board: {
          title: 'What a simple contract says',
          lines: [
            'Who: the parties, by legal name',
            'What: the scope of work and what is not included',
            'When and how much: dates, price, deposit, payment terms',
            'Ending: cancellation, late fees, who owns the finished work',
            'Signatures and dates',
          ],
        },
      },
      { say: 'Write down changes too. If a customer adds work, an email that says “this adds $200 and two days” saves a fight later.' },
      { say: 'Payment terms are where cash flow is won. “Net 30” means pay within 30 days. Ask for half up front on bigger jobs, and add a late fee in writing.' },
      {
        check: {
          ask: 'A client asks for extra work not in the contract. What protects you best?',
          replies: [
            'Do it and hope she pays',
            'Agree in writing on the added scope, price and date',
            'Refuse every change',
            'Wait until the project is over to mention price',
          ],
          right: 1,
          why: 'Writing down the change in scope, price and date prevents a dispute. Silence invites one.',
        },
      },
      { say: 'For an important contract, pay a lawyer to review it. A template is a start. Your state’s rules and your own risks are what a lawyer checks.' },
      {
        say: 'First customers. Paul Graham of Y Combinator wrote “Do Things That Don’t Scale”: recruit your first users by hand, one at a time.',
        board: {
          title: 'Your first ten customers',
          lines: [
            'Start with people who know you, then ask for introductions',
            'Go where your customer already is, in person or online',
            'Offer something specific, with a price',
            'Ask for a referral after every sale',
          ],
        },
      },
      { say: 'Work backward with math. If one in five conversations ends in a sale, ten customers take fifty conversations, and that takes many messages.' },
      {
        solve: {
          title: 'The outreach funnel',
          prompt: 'You want 10 customers. One in five conversations (20%) ends in a sale, and one in four messages (25%) gets you a conversation. How many messages must you send?',
          answer: 200,
          unit: 'messages',
          accept: ['200 messages'],
          hints: [
            'First find how many conversations you need: 10 ÷ 0.20.',
            'That is 50 conversations. Now how many messages produce 50 conversations?',
            '50 ÷ 0.25 = 200.',
          ],
          solution: 'Conversations needed = 10 ÷ 0.20 = 50. Messages needed = 50 ÷ 0.25 = 200 messages.',
          after: 'Two hundred is a number, not a mountain: twenty a day takes ten days.',
        },
      },
      {
        lab: {
          title: 'Selling to a stranger',
          at: 1,
          intro: 'Back at the stalls. A stranger is looking at Sunniva’s scarves. Let’s see how a first sale is really won.',
          steps: [
            {
              do: 'Watch the opening',
              see: 'Sunniva does not pitch. She asks: “Who’s it for?” The customer says her sister, who hates the cold. Now Sunniva knows what to show.',
            },
            {
              do: 'Handle the price',
              ask: 'The customer says “$24 is a lot.” What is the best reply?',
              replies: [
                '“Fine, I will sell it for $5.”',
                '“It is hand-dyed wool, and it lasts for years. Would a smaller one at $16 suit her?”',
                '“Take it or leave it.”',
              ],
              right: 1,
              why: 'She explains the value and offers a real alternative without throwing away her price. Discounting to nothing teaches customers to wait.',
            },
            {
              do: 'Close the sale',
              see: 'The customer buys the $16 one and asks for the rust-red color. Sunniva writes “rust-red” in her notebook. A first sale also tells her what to make next.',
            },
            {
              do: 'Ask for more',
              ask: 'After the sale, what should Sunniva say?',
              replies: [
                '“Thanks, bye.”',
                '“If your sister loves it, would you tell your friends? Here is my card.”',
                '“Do you want anything else?”',
              ],
              right: 1,
              why: 'A happy customer is the cheapest marketing. A specific ask, with a card to hand over, turns one sale into more.',
            },
          ],
          record: 'In your own words: who are the first five people you could ask to buy, and what exactly would you offer?',
          after: 'Listen, offer something specific, and ask for the referral.',
        },
      },
      { pause: 'Questions about hiring, contracts or customers? This is the end of the class. Go make the first sale.' },
      {
        note: {
          prompt: 'Name the first ten people or places you will ask to buy, and the one offer, with a price, you will make them.',
          example: 'Ten dorm floors. Offer: bike tune-up for $40, done in a day.',
        },
      },
      {
        code: {
          title: 'Write a first outreach message',
          kind: 'write',
          prompt: 'Write a short message to a possible first customer for a campus bike-repair service. State the offer with a price, and end by asking for a specific next step.',
          starter: 'Hi,',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Asks for a specific next step', uses: '\\b(call|text|reply|meet|book|schedule|bring|tomorrow|this week|friday|monday)', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'No empty jargon', lacks: 'synergy|leverage|solutions|best in class', flags: 'i' },
          ],
          hints: [
            'Open with who you are and what you do for them in one sentence.',
            'Name the price, such as “$40 a repair, done in a day.”',
            'End with a question that is easy to answer: “Could I fix your bike this week?”',
          ],
          solution: 'Hi Maya, I’m Sam, a sophomore who fixes bikes at your dorm door. A flat tire or a new chain is $40, done in one day, and parts are at cost. Is your bike in good shape? If not, can I pick it up this week and have it back by Friday?',
          review: 'The professor looks for a clear offer, a price, a reason it helps the reader, a short length and one easy specific ask. Vague claims and long paragraphs are the usual flaws.',
          after: 'Short, specific, one clear ask. Send it to ten people and count the replies.',
        },
      },
    ],
    recap: [
      'An employee is controlled in how, when and where she works and brings payroll duties; a contractor runs her own business.',
      'An employer pays a matching 7.65% FICA plus unemployment tax and insurance, so an employee costs more than her pay.',
      'A simple written contract names the parties, scope, price and payment terms, ending terms, ownership and signatures.',
      'Win the first ten customers by hand: ask people you know, go where they are, offer something specific, and ask for referrals.',
    ],
    words: [
      { term: 'employee', means: 'A worker whose how, when and where of work you direct; you withhold taxes and carry payroll duties.' },
      { term: 'independent contractor', means: 'A person in business for herself who serves you as a client.' },
      { term: 'W-9', means: 'A form a contractor gives you with her name and tax ID.' },
      { term: '1099-NEC', means: 'A form you send a contractor and the IRS reporting what you paid her.' },
      { term: 'FICA', means: 'The payroll tax for Social Security and Medicare; the employer and employee each pay 7.65%.' },
      { term: 'net 30', means: 'A payment term meaning the invoice is due within 30 days.' },
      { term: 'referral', means: 'A customer introduced to you by someone who already bought.' },
    ],
    homework: {
      deed: 'Contact ten possible first customers',
      how: 'Write a list of ten people or places that fit your first customer, and one specific offer with a price. Send each a short message that ends with one clear ask. Record who replied and what they said in a simple sheet. Count your replies after three days.',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ent304-5',
    title: 'Practice: choosing a structure for real founders',
    minutes: 13,
    goals: [
      'Choose a structure for a founder by asking about risk, owners and money',
      'Count what a structure costs over its first three years',
      'Spot the mistakes that weaken an LLC’s protection',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you met the structures. Today you choose for real-looking founders, count the cost, and catch the mistakes.',
        board: {
          title: 'ENT 304 · Practice: choosing a structure',
          lines: [
            'Three founders, each with a real risk',
            'Count what each choice costs every year',
            'Catch the mistakes that break the shield',
          ],
        },
      },
      { say: 'A worked case first. Tomas details cars in customers’ driveways. He works alone, earns about $28,000 a year and owns a $2,000 pressure washer.' },
      {
        say: 'Ask three questions, in this order. The answers point to a structure, and the fee page tells you what it costs.',
        board: {
          title: 'Three questions',
          lines: [
            'Risk: could a customer’s property or body be harmed?',
            'Owners: one person, or partners who need written rules?',
            'Money: will outside investors buy shares?',
            'Then: what does the choice cost every year?',
          ],
        },
      },
      { say: 'Tomas works on other people’s cars, so damage is a real risk. One owner, no investors. An LLC fits, with general liability insurance on top.' },
      { say: 'Notice the two halves. The LLC guards his savings from the business’s debts, but insurance is what actually pays a claim. Most owners need both.' },
      {
        check: {
          ask: 'Tomas forms an LLC but keeps taking job payments into his personal checking account. What is the risk?',
          replies: [
            'None: the LLC filing is all that counts',
            'Mixing money can let a court look through the LLC to him',
            'The IRS cancels his EIN',
            'He owes sales tax twice',
          ],
          right: 1,
          why: 'Courts can “pierce the veil” when an owner treats the company’s money as his own. A separate business account is the cheapest protection he has.',
        },
      },
      {
        say: 'Now count the cost. I will use made-up but typical numbers so the method is clear. Your state’s fee page has the real ones.',
        board: {
          title: 'Yearly cost, a sample state',
          lines: [
            'Sole proprietor: a DBA, about $25, renewed every few years',
            'LLC: $100 to file once, then a $50 annual report',
            'Registered agent: $0 if it is you, about $100 for a service',
            'A few states charge several hundred dollars a year',
          ],
        },
      },
      {
        solve: {
          title: 'Three years of an LLC',
          prompt: 'In a sample state an LLC costs $100 to file and $50 for each annual report, starting in year 2. Tomas also pays a registered agent service $100 a year. What does the LLC cost over its first three years?',
          answer: 500,
          unit: 'dollars',
          accept: ['$500'],
          hints: [
            'Add three things: the filing fee, the annual reports and the agent.',
            'Reports in years 2 and 3 only: 2 × $50. The agent all three years: 3 × $100.',
            '$100 + $100 + $300.',
          ],
          solution: 'Filing $100 + two annual reports (years 2 and 3) $100 + registered agent 3 × $100 = $300. Total $500.',
          after: 'Five hundred dollars over three years is about $14 a month for the shield.',
        },
      },
      { say: 'For a man working on other people’s cars, $14 a month is cheap. For a hobby with no risk at all, it may not be worth it yet. That is the judgment.' },
      { say: 'Second case. Priya and June open a candle shop as equal partners. Two owners is where most business fights start, so the paperwork matters most here.' },
      {
        say: 'An operating agreement answers the hard questions before anyone is angry. Write it while you still like each other.',
        board: {
          title: 'What an operating agreement settles',
          lines: [
            'Who owns what share, and who put in what money',
            'Who decides what, and how a tie is broken',
            'How profit is paid out, and when',
            'What happens if one wants out, dies or stops working',
          ],
        },
      },
      {
        check: {
          ask: 'Priya and June each own 50% and disagree about opening a second shop. What would have helped most?',
          replies: [
            'A tie-break rule written in their operating agreement',
            'A bigger sign over the door',
            'An S corporation election',
            'A second EIN',
          ],
          right: 0,
          why: 'Fifty-fifty owners deadlock. A written tie-break, such as a trusted mentor deciding or each partner ruling her own area, keeps the business moving.',
        },
      },
      { say: 'Third case. Wren builds an app and plans to raise venture money. Funds usually want a C corporation, often in Delaware. Here, pay a startup lawyer.' },
      {
        say: 'Here are the mistakes I see most. Each one is cheap to avoid and expensive to fix.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Paying a website a fee for an EIN that the IRS gives free',
            'Forming in another state, then paying fees in two',
            'Missing the annual report until the state dissolves you',
            'Partners with no written operating agreement',
          ],
        },
      },
      { say: 'Check your own choice the same way. Say your risk, owners and money aloud, then read your state’s fee page. If it still fits, it is right for now.' },
      { pause: 'Questions on the three founders? Next you write a short recommendation for a friend, the way an adviser would.' },
      {
        code: {
          title: 'A structure memo for a friend',
          kind: 'write',
          prompt: 'Your friend is starting a dog-walking service alone. Write a short memo: recommend a structure, give one reason about risk and one about cost with a dollar figure, and say what to do first.',
          starter: '',
          tests: [
            { name: 'Recommends a structure', uses: 'LLC|sole propriet', flags: 'i' },
            { name: 'Gives a reason about risk', uses: 'risk|liab|injur|bite|sued|lawsuit', flags: 'i' },
            { name: 'Gives a cost with a dollar figure', uses: '\\$\\d' },
            { name: 'Says what to do first', uses: 'first|next|step|start by', flags: 'i' },
            { name: 'Between 50 and 150 words', words: [50, 150] },
          ],
          hints: [
            'Start with the risk: a dog can bite someone or get hurt while in her care.',
            'Then the cost: name your state’s LLC fee, or a sample like $100 to file and $50 a year, and say what she does first.',
          ],
          solution: 'I recommend an LLC. The risk is real: a dog in your care could bite someone or be hurt, and a lawsuit could reach your savings if you stay a sole proprietor. An LLC keeps the business’s debts separate from yours, and general liability insurance pays a claim. The cost is small: in a typical state about $100 to file and $50 a year for the annual report. First, search your state’s business database to check the name is free, then file and get a free EIN.',
          review: 'The professor looks for a clear recommendation, a real risk tied to the work, a cost with a number, and a first step in order.',
          after: 'Clear, short and in order. That is how an adviser writes.',
        },
      },
      {
        note: {
          prompt: 'Run the three questions on your own idea: risk, owners, money. Which structure do they point to, and what would it cost a year in your state?',
          example: 'Risk: I handle clients’ laptops. One owner, no investors. LLC: $70 to file, $20 a year here.',
        },
      },
    ],
    recap: [
      'Ask about risk, owners and money in that order; then check what the choice costs every year.',
      'An LLC guards your savings; insurance pays the claim. Most owners with real risk need both.',
      'Partners need a written operating agreement, with a tie-break, before they disagree.',
      'Avoid paid EIN sites, needless second states, missed annual reports and mixed money.',
    ],
    words: [
      { term: 'annual report', means: 'A yearly filing many states require of an LLC or corporation, usually with a fee, to stay in good standing.' },
      { term: 'good standing', means: 'A company’s status with the state when its filings and fees are up to date.' },
      { term: 'piercing the veil', means: 'When a court holds owners personally liable because they did not keep the company separate.' },
      { term: 'tie-break clause', means: 'A rule in an agreement saying how a deadlock between equal owners is settled.' },
      { term: 'buy-sell provision', means: 'Part of an operating agreement setting what happens to an owner’s share if they leave or die.' },
    ],
    homework: {
      deed: 'Write a one-page structure memo for your own business idea',
      how: '1. Write your idea in one sentence. 2. Answer the three questions: risk, owners, money. 3. On your state’s secretary of state site, find the LLC filing fee and the annual report fee. 4. Work out the cost over three years. 5. Write a half-page memo to yourself recommending a structure, with the numbers. Do not file or pay anything for this class.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ent304-6',
    title: 'Practice: a sales tax return and a permit search',
    minutes: 13,
    goals: [
      'Work out the tax due on a month’s sales, taking out exempt sales',
      'Avoid the common sales tax mistakes, including the zero return',
      'Find every permit a home food business needs, office by office',
    ],
    steps: [
      {
        say: 'Today we practice handling the money you hold for the state. You will fill a monthly return and find the permits for a real-looking business.',
        board: {
          title: 'ENT 304 · Practice: sales tax and permits',
          lines: [
            'Taxable and exempt sales',
            'A monthly return, start to finish',
            'The permit search for one home business',
          ],
        },
      },
      { say: 'A worked example. A candle shop sells $6,000 of candles in May, and the rate is 7%. Tax collected is 6,000 × 0.07, which is $420.' },
      {
        say: 'Most state returns follow the same order. The form’s names vary by state; the order does not.',
        board: {
          title: 'A sales tax return, in order',
          lines: [
            'Gross sales: everything you sold in the period',
            '− Exempt sales: resale, exempt buyers, untaxed items',
            '= Taxable sales × the rate = tax due',
            'File by the due date, even if you owe nothing',
          ],
        },
      },
      { say: 'Exempt sales are real. A store that buys to resell gives you a resale certificate. Keep a copy of each one; an auditor will ask to see it.' },
      {
        solve: {
          title: 'May’s return',
          prompt: 'In May a shop had gross sales of $9,500. Of that, $1,500 were sales to a store that gave a valid resale certificate. The rate is 6.5%. How much sales tax is due for May?',
          answer: 520,
          unit: 'dollars',
          accept: ['$520'],
          hints: [
            'Take the exempt sales out of gross sales first.',
            '$9,500 − $1,500 = $8,000 of taxable sales.',
            '$8,000 × 0.065.',
          ],
          solution: 'Taxable sales = $9,500 − $1,500 = $8,000. Tax due = $8,000 × 6.5% = $520.',
          after: 'Exempt first, then the rate. Do it in that order every time.',
        },
      },
      { say: 'Now one on your own, with real cash. Sunniva has had a busy Saturday at her stall.' },
      {
        lab: {
          title: 'Closing out the cashbox',
          at: 1,
          intro: 'Come over to the market stalls. Sunniva has closed for the day. Help her split her cashbox into her money and the state’s.',
          steps: [
            {
              do: 'Count the cashbox and slips',
              see: 'Cash and card slips come to $642. Her log says every sale today had 7% tax added at the register.',
            },
            {
              do: 'Back out the tax',
              ask: 'How much of the $642 is tax owed to the state?',
              replies: ['$42', '$44.94', '$600'],
              right: 0,
              why: '$642 ÷ 1.07 = $600 of sales, so the tax is $42. Taking 7% of $642, which gives $44.94, taxes the tax.',
            },
            {
              do: 'Read the mail-order note',
              ask: 'She also mailed a scarf to a buyer in a state where she has no nexus. Does her own state usually tax that sale?',
              replies: [
                'Usually not: goods shipped out of state are generally exempt there',
                'Yes, at double the rate',
                'Only if the buyer is a business',
              ],
              right: 0,
              why: 'Most states do not tax goods shipped to a buyer out of state. Record it as an exempt out-of-state sale. Rules vary, so check your state.',
            },
            {
              do: 'Move the tax aside',
              see: 'She moves $42 into a separate savings account named “Sales tax, not mine.” On filing day, the money is there.',
            },
          ],
          record: 'In your own words: how do you back the tax out of a total, and where will you keep it?',
          after: 'Divide by one plus the rate, then move it out of reach. Now the mistakes.',
        },
      },
      {
        say: 'Here are the sales tax mistakes I see most. Every one of them has closed a small business somewhere.',
        board: {
          title: 'Common sales tax mistakes',
          lines: [
            'Spending the tax you collected',
            'Taxing the tax when you back it out of a total',
            'Skipping a return in a month with no sales',
            'Losing the resale certificates for exempt sales',
          ],
        },
      },
      {
        check: {
          ask: 'Your state has you file monthly. In June you made no sales at all. What do you do?',
          replies: [
            'Skip June; there is nothing to report',
            'File a zero return by the due date',
            'Pay 7% of May’s sales',
            'Cancel the permit',
          ],
          right: 1,
          why: 'Most states require a return every period, even when nothing is due. A missed return can bring a penalty and a letter.',
        },
      },
      { say: 'Late penalties add up, and in many states an owner can be held personally liable for tax collected and not paid. An LLC does not shield you from that.' },
      { say: 'Next, the permit search. Lena wants to sell cookies baked in her home kitchen. Food is where permits matter most, so we go office by office.' },
      {
        say: 'Write down each office, what it covers, the fee and the date you asked. Here is her list.',
        board: {
          title: 'The permit search for home baking',
          lines: [
            'State: the cottage food law: which foods, how much, labels',
            'County: the health department’s rules',
            'City: business license; home occupation permit',
            'State tax office: a seller’s permit if food is taxable',
          ],
        },
      },
      { say: 'Cottage food laws let people sell some low-risk foods, like many baked goods, from a home kitchen. What is allowed, and how much, differs by state.' },
      {
        check: {
          ask: 'Which office is most likely to tell Lena whether she may sell cookies from her home kitchen?',
          replies: [
            'The IRS',
            'Her state’s cottage food program or her county health department',
            'Her bank',
            'The U.S. Patent and Trademark Office',
          ],
          right: 1,
          why: 'Home food sales are a state and county matter. The IRS handles federal tax, not food safety.',
        },
      },
      { say: 'If a rule is unclear, ask for it in writing, or ask for the page of the code. A friendly answer on the phone is not a permit.' },
      { say: 'Check your own list this way: could a stranger follow it and reach the same offices? If not, add the phone number or the web address.' },
      { pause: 'Questions on returns or permits? Next time we keep a month of books and forecast cash.' },
      {
        note: {
          prompt: 'Write the steps of a sales tax return in your own words, and the one mistake you are most likely to make.',
          example: 'Gross, minus exempt, times the rate. My risk: forgetting a zero return in a slow month.',
        },
      },
    ],
    recap: [
      'A return goes gross sales, minus exempt sales, times the rate, and is filed on time even when nothing is due.',
      'Back tax out of a total by dividing by one plus the rate, and keep it in a separate account.',
      'Keep resale certificates for exempt sales; an LLC does not protect you from unpaid sales tax.',
      'A permit search goes state, county and city, with each office, fee and date written down.',
    ],
    words: [
      { term: 'gross sales', means: 'Everything sold in a period before anything is taken out.' },
      { term: 'exempt sale', means: 'A sale the state does not tax, such as one to a buyer reselling the goods.' },
      { term: 'resale certificate', means: 'A form a buyer gives you showing they will resell the goods, so you do not charge tax.' },
      { term: 'zero return', means: 'A tax return filed for a period with no tax due, still required in most states.' },
      { term: 'cottage food law', means: 'A state law letting people sell some low-risk foods made in a home kitchen.' },
      { term: 'home occupation permit', means: 'A city permit allowing a business to run from a home in a residential zone.' },
    ],
    homework: {
      deed: 'Do a mock sales tax return for an invented month of sales',
      how: '1. Look up your state and local sales tax rate on your state revenue department’s site. 2. Invent a month: gross sales and one exempt sale. 3. Work out taxable sales and tax due on paper. 4. Find your state’s filing frequency rules and its zero-return rule, and write them down. 5. Keep the page as your template.',
      link: 'https://www.sba.gov/business-guide/manage-your-business/pay-taxes',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ent304-7',
    title: 'Practice: a month of books and a cash forecast',
    minutes: 14,
    goals: [
      'Sort a month of transactions into categories and find the profit',
      'Set aside money for taxes from each month’s profit',
      'Build a four-week cash forecast and find the low week',
    ],
    steps: [
      {
        say: 'Today you work the habits from lesson 3 on a real-looking month, until the numbers tie out. Our client is Lena and her home cookie business.',
        board: {
          title: 'ENT 304 · Practice: books and cash',
          lines: [
            'Sort a month into categories',
            'Find the profit, then set money aside for tax',
            'Forecast cash four weeks ahead',
          ],
        },
      },
      {
        say: 'Every transaction goes in a category. These follow the lines of the IRS Schedule C, so tax time is copying, not hunting.',
        board: {
          title: 'Common categories',
          lines: [
            'Income: sales',
            'Cost of goods sold: flour, butter, boxes',
            'Expenses: fees, advertising, supplies, mileage',
            'Not expenses: owner’s draws, sales tax you collected',
          ],
        },
      },
      { say: 'Two things trip people up. An owner’s draw is not an expense; it is profit you took home. Sales tax you collected is not income; it is the state’s.' },
      {
        check: {
          ask: 'Lena moves $500 from the business account to her own to pay her home rent. How is it recorded?',
          replies: [
            'As a rent expense of the business',
            'As an owner’s draw, not an expense',
            'As business income',
            'It is not recorded',
          ],
          right: 1,
          why: 'It is her own rent, paid with profit she took out. Recorded as an expense, it would understate profit and the tax owed on it.',
        },
      },
      {
        solve: {
          title: 'Lena’s March profit',
          prompt: 'March: sales $2,400 (tax not included). Ingredients and boxes $700. Market booth fees $150. Online shop fees $90. She took a $600 owner’s draw. What was her profit for March?',
          answer: 1460,
          unit: 'dollars',
          accept: ['$1,460', '1,460'],
          hints: [
            'Profit is sales minus costs and expenses.',
            'The draw is not an expense. Leave it out.',
            '$2,400 − $700 − $150 − $90.',
          ],
          solution: 'Profit = $2,400 − $700 − $150 − $90 = $1,460. The $600 draw comes out of profit after; it does not lower it.',
          after: 'Right. A bigger draw does not mean a smaller tax bill.',
        },
      },
      { say: 'Profit of $1,460. She owes income tax on it, and self-employment tax at 15.3% of most of it. So some of it was never hers to spend.' },
      {
        say: 'Many owners use a simple rule of thumb until a tax preparer gives them a better number.',
        board: {
          title: 'Setting aside for taxes',
          lines: [
            'A common rule of thumb: 25% to 30% of profit',
            'It covers income tax plus self-employment tax',
            'Move it monthly to a separate savings account',
            'Pay from it on the quarterly estimated-tax dates',
          ],
        },
      },
      {
        solve: {
          title: 'The tax set-aside',
          prompt: 'Lena sets aside 25% of her $1,460 March profit for taxes. How much does she move to her tax savings account?',
          answer: 365,
          unit: 'dollars',
          accept: ['$365'],
          hints: [
            '25% is a quarter.',
            '$1,460 ÷ 4.',
          ],
          solution: '25% × $1,460 = $365.',
          after: 'Good. That $365 goes in week 3 of our forecast.',
        },
      },
      { say: 'A rule of thumb is a start, not a tax return. After her first year, a tax preparer can tell her the real rate, and she adjusts.' },
      { say: 'Notice the order: profit first, then the set-aside, then the draw. Take your draw from what is left, never from the tax money.' },
      { say: 'Now cash. Profit tells you whether the business works. A cash forecast tells you whether you can pay next Friday’s bills.' },
      {
        say: 'A four-week forecast is one row a week. Count only cash you really expect, on the day you expect it.',
        board: {
          title: 'A four-week cash forecast',
          lines: [
            'Start: cash in the bank today',
            '+ money you really expect in, week by week',
            '− bills, the tax set-aside and your draw, by due date',
            '= cash at the end of each week; never below zero',
          ],
        },
      },
      {
        lab: {
          title: 'Four weeks of Lena’s cash',
          at: 0,
          intro: 'Come to the demonstration table. Lena’s numbers are laid out on cards. Build her forecast one week at a time.',
          steps: [
            {
              do: 'Read the steady weeks',
              see: 'She starts with $1,200 in the bank. She expects $500 of sales each week and spends $350 on ingredients each week.',
            },
            {
              do: 'Add the one-time bills',
              see: 'Week 2: a $400 deposit for a holiday market. Week 3: the $365 tax transfer. Week 4: nothing extra.',
            },
            {
              do: 'Find the low week',
              ask: 'At the end of which week is her cash lowest?',
              replies: ['Week 1, at $1,350', 'Week 3, at $885', 'Week 4, at $1,035'],
              right: 1,
              why: 'Each week nets +$150. Week 1 $1,350; week 2 $1,350 + $150 − $400 = $1,100; week 3 $1,100 + $150 − $365 = $885; week 4 $1,035.',
            },
            {
              do: 'Ask what could go wrong',
              see: 'If week 3’s market is rained out, week 3 ends at $385. Still above zero, but thin. She waits until week 4 to buy the new mixer.',
            },
          ],
          record: 'In your own words: why look at the lowest week, not the average?',
          after: 'The low point is the week that can sink you. That is why you forecast by week.',
        },
      },
      { say: 'The forecast mistakes: counting a sale before the cash arrives, forgetting yearly bills like insurance, and forgetting your draw. Each inflates cash.' },
      {
        check: {
          ask: 'Which item goes in Lena’s cash forecast but does not lower her profit?',
          replies: [
            'Her owner’s draw',
            'Ingredients used for March sales',
            'Online shop fees',
            'Booth fees',
          ],
          right: 0,
          why: 'A draw takes cash out of the account, but it is not an expense of the business. The others are expenses that lower profit.',
        },
      },
      { say: 'One more catch: a big order paid in 30 days is not cash this week. Put it in the week the money lands, not the week you made the sale.' },
      { say: 'Check your books every month by matching your ending balance to the bank statement. If they disagree, find out why before you move on.' },
      { pause: 'Questions about categories, set-asides or the forecast? Next time: workers, contracts and the sales funnel.' },
      {
        explain: {
          ask: 'Explain to a new owner why profit and cash can differ, using one example from today.',
          look: ['draw', 'cash', 'profit', 'timing', 'tax'],
          model: 'Profit is income minus expenses for the month; cash is what is in the bank. They differ by timing and by money that is not an expense, like Lena’s $600 draw or her $365 tax set-aside, which take cash but do not lower profit.',
        },
      },
    ],
    recap: [
      'Sort every transaction into a category; draws and collected sales tax are not expenses or income.',
      'Profit is sales minus costs and expenses; set aside a share, often 25–30%, for taxes each month.',
      'A weekly cash forecast counts only cash you really expect, on the day it comes, and finds the low week.',
      'Match your books to the bank statement every month.',
    ],
    words: [
      { term: 'category', means: 'The heading a transaction is filed under, like supplies or advertising.' },
      { term: 'cost of goods sold', means: 'What the things you sold cost you to make or buy.' },
      { term: 'owner’s draw', means: 'Money a sole proprietor or LLC owner takes out of the business for personal use.' },
      { term: 'tax set-aside', means: 'Part of profit moved to a separate account to pay taxes later.' },
      { term: 'cash forecast', means: 'A week-by-week estimate of the money in the bank, from expected money in and out.' },
    ],
    homework: {
      deed: 'Build a four-week cash forecast in a spreadsheet',
      how: '1. Open a free spreadsheet (Google Sheets or similar). 2. Make columns for weeks 1 to 4 and rows for start, money in, money out, and end. 3. Use your own household money, or an invented small business. 4. Add one one-time bill. 5. Mark the lowest week and write one sentence on what you would change. Save the file.',
      link: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ent304-8',
    title: 'Practice: workers, contracts and the sales funnel',
    minutes: 14,
    goals: [
      'Classify a worker using the IRS’s three kinds of control',
      'Find the five key terms in a short service contract',
      'Count an outreach funnel and fix its weakest step',
    ],
    steps: [
      {
        say: 'Welcome back. Today: people and promises. You will sort workers where the line is blurry, read a contract, and count a real week of outreach.',
        board: {
          title: 'ENT 304 · Practice: people and promises',
          lines: [
            'Employee or contractor: weigh three kinds of control',
            'A contract: find its five key terms',
            'A week of outreach, counted step by step',
          ],
        },
      },
      { say: 'In lesson 4 you learned the difference between an employee and a contractor. Real cases are blurrier, so we weigh several facts together.' },
      {
        say: 'The IRS looks at three kinds of control. No one fact decides it; you weigh them all.',
        board: {
          title: 'The IRS’s three kinds of control',
          lines: [
            'Behavioral: do you control how and when the work is done?',
            'Financial: who pays for tools; can they profit or lose?',
            'Relationship: benefits, a written deal, core ongoing work?',
            'Some states use a stricter “ABC” test: check your state',
          ],
        },
      },
      { say: 'When you set the hours, train the person and supply the tools, that looks like an employee, however few the hours.' },
      {
        lab: {
          title: 'Who is the employee?',
          at: 1,
          intro: 'Come to the market stalls. Lena has a stall here now, and two people help her. Sort them out with me.',
          steps: [
            {
              do: 'Read Kofi’s card',
              ask: 'Kofi designs Lena’s labels in his own studio, on his own software, for a fixed $300 fee. Which is he most likely?',
              replies: ['A contractor', 'An employee', 'A partner'],
              right: 0,
              why: 'He controls how and when he works, uses his own tools and sets his fee. All three kinds of control point to a contractor.',
            },
            {
              do: 'Read Mia’s card',
              ask: 'Mia works Lena’s stall every Saturday 8 to 2, in Lena’s apron, trained by Lena, paid by the hour. Which is she most likely?',
              replies: ['A contractor, because it is part-time', 'An employee', 'A partner'],
              right: 1,
              why: 'Lena controls when and how Mia works and supplies everything. Part-time hours do not make someone a contractor.',
            },
            {
              do: 'Sort the paperwork',
              see: 'For Kofi: a Form W-9 now, and a 1099-NEC in January if she paid him past the IRS threshold. For Mia: a W-4, an I-9, payroll and workers’ comp.',
            },
          ],
          record: 'In your own words: which facts made Mia an employee?',
          after: 'Control decides it, not the hours and not what the two of them call it.',
        },
      },
      { say: 'Misclassifying an employee can bring back taxes, penalties and back pay. When in doubt, ask your state labor department or an employment lawyer.' },
      { say: 'The 1099-NEC threshold was $600 a year for decades. A 2025 law raised it to $2,000 for payments made from 2026 on. Check irs.gov for the current year.' },
      {
        check: {
          ask: 'Lena calls Mia a contractor to skip payroll, and Mia signs a paper agreeing. Does that make Mia a contractor?',
          replies: [
            'Yes, a signed agreement settles it',
            'No: the facts of control decide it, not the label',
            'Yes, if Mia works under 10 hours',
            'Only in the first year',
          ],
          right: 1,
          why: 'The IRS and the states look at how the work is really done. A label or a signature cannot turn an employee into a contractor.',
        },
      },
      {
        say: 'Now contracts. Before you sign or send one, find five terms. If any is missing, the contract is weaker than it looks.',
        board: {
          title: 'Five terms to find',
          lines: [
            'Scope: exactly what will be delivered, and what is not',
            'Price and payment: amount, due date, late fee',
            'Timeline: start, deadlines, what happens if it slips',
            'Ownership: who owns the work and the files',
            'Ending it: how either side can end it',
          ],
        },
      },
      { say: 'Kofi’s draft says “labels as needed, payment on completion.” “As needed” has no end, and “completion” has no date. Both invite an argument.' },
      {
        check: {
          ask: 'Which scope line makes Kofi’s contract clearest?',
          replies: [
            'Labels as needed',
            'Three label designs, two rounds of changes, final files by June 1',
            'Whatever Lena wants',
            'Excellent labels',
          ],
          right: 1,
          why: 'A count, a limit on changes and a date make it plain when the job is done and what extra work would cost.',
        },
      },
      { say: 'Free templates from SCORE or the SBA are a start. For big money or real risk, pay a lawyer to read it. That is cheap next to a lawsuit.' },
      {
        say: 'Last, the funnel. Lena wants fifteen cafés to stock her cookies. She tracks every step of her outreach in a sheet.',
        board: {
          title: 'Lena’s outreach so far',
          lines: [
            'Cafés contacted: 40',
            'Replies: 10 (25% of those contacted)',
            'Tastings held: 5 (half of the replies)',
            'Accounts won: 2 (40% of tastings)',
          ],
        },
      },
      {
        solve: {
          title: 'How many cafés to contact',
          prompt: 'From the board, 2 of every 40 cafés contacted became accounts. Lena wants 15 accounts. At the same rates, how many cafés must she contact?',
          answer: 300,
          unit: 'cafés',
          hints: [
            '2 of 40 is a 5% rate from first contact to account.',
            'Accounts wanted ÷ the rate.',
            '15 ÷ 0.05.',
          ],
          solution: 'Overall rate = 2 ÷ 40 = 5%. Cafés needed = 15 ÷ 0.05 = 300.',
          after: 'Three hundred. That is a lot of cafés for one baker.',
        },
      },
      { say: 'So she fixes the weakest step, not just the volume. More tastings from the same replies would cut the cafés she needs. Find the step that leaks.' },
      { say: 'Track it weekly: one row a café, a column for each step, and the date of the next follow-up. Most sales come from the second or third message.' },
      { pause: 'Questions about workers, contracts or the funnel? That ends the practice unit. Next we go on the job.' },
      {
        note: {
          prompt: 'For your own idea, write who might help you and whether each would be an employee or a contractor, with the fact that decides it.',
          example: 'A designer for my logo: contractor, own tools, fixed fee. A weekend helper at my booth: employee, my hours.',
        },
      },
    ],
    recap: [
      'Weigh behavioral, financial and relationship control; part-time hours or a signed label do not make a contractor.',
      'Contractors give a W-9 and may get a 1099-NEC; employees mean a W-4, an I-9, payroll and usually workers’ comp.',
      'A contract needs scope, price and payment, timeline, ownership and how to end it.',
      'Count your funnel step by step and fix the step that leaks most.',
    ],
    words: [
      { term: 'Form W-9', means: 'An IRS form a contractor gives you with their name and taxpayer ID number.' },
      { term: 'Form 1099-NEC', means: 'An IRS form reporting what you paid a contractor in a year, once it passes the threshold.' },
      { term: 'misclassification', means: 'Treating a worker who is legally an employee as a contractor.' },
      { term: 'ABC test', means: 'A stricter test some states use: a worker is an employee unless three conditions are all met.' },
      { term: 'scope of work', means: 'The part of a contract saying exactly what will be delivered.' },
      { term: 'conversion rate', means: 'The share of people at one step of a funnel who move to the next.' },
    ],
    homework: {
      deed: 'Mark up a sample service contract for its five key terms',
      how: '1. Find a free sample service or freelance contract (SCORE, the SBA or a freelancers’ union site). 2. Print it or open it in a document. 3. Find and highlight the scope, the price and payment, the timeline, ownership and how it ends. 4. Note any term that is missing or vague and rewrite it in one line. Keep the marked copy. This is practice, not legal advice.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ent304-9',
    title: 'On the job: a client’s launch checklist',
    minutes: 14,
    goals: [
      'Turn a client’s situation into an ordered launch checklist',
      'Know where free, expert help for small businesses is found',
      'Write a clear handoff email that stays within your role',
    ],
    steps: [
      {
        say: 'Welcome to the on-the-job unit. For four lessons you work real-looking cases the way advisers, bookkeepers and owners do today.',
        board: {
          title: 'ENT 304 · On the job: a launch checklist',
          lines: [
            'The client: Marisol, a mobile dog groomer',
            'The job: her first 30 days, in order',
            'The result: a checklist and a handoff email',
          ],
        },
      },
      { say: 'Picture yourself as a student adviser at a Small Business Development Center, an SBDC. These centers give owners free, confidential advice.' },
      { say: 'Marisol has groomed dogs at a salon for six years. She bought a used van and wants to groom in customers’ driveways, starting next month.' },
      {
        say: 'Before any advice, listen and write down the facts. An adviser who skips this gives the right answer to the wrong question.',
        board: {
          title: 'Marisol’s intake notes',
          lines: [
            'One owner, no investors; savings of $6,000',
            'Works on other people’s dogs at their homes',
            'Drives a van to every job',
            'Wants 25 regular customers by spring',
          ],
        },
      },
      {
        check: {
          ask: 'From the intake, which risk stands out most for Marisol?',
          replies: [
            'A dog hurt in her care, or an accident in her van',
            'Foreign currency losses',
            'Too many investors',
            'Running out of grooming ideas',
          ],
          right: 0,
          why: 'She works with animals that are not hers and drives to every job. Those two facts drive her structure and her insurance.',
        },
      },
      {
        say: 'Now the checklist. It follows what you practiced, in order, each line with a date and the office or site that handles it.',
        board: {
          title: 'Marisol’s first 30 days',
          lines: [
            'Week 1: name search; file the LLC; free EIN; bank account',
            'Week 2: city business license; ask about sales tax',
            'Week 2: insurance quotes: liability, animals, the van',
            'Week 3: books set up; tax savings account; price list',
            'Week 4: first ten customers from her old clients',
          ],
        },
      },
      { say: 'Look at what she already has: six years of skill and a list of loyal salon clients. Those clients are her first ten customers.' },
      { say: 'Two items need a specialist. Her personal auto policy may not cover the van for business, and liability policies differ on animals in her care.' },
      { say: 'Grooming in her care calls for what agents often call care, custody and control coverage. Say so, and send her to a licensed insurance agent.' },
      { say: 'Sales tax on grooming depends on the state. Some tax pet grooming as a service, many do not. Her state revenue department decides, not you.' },
      {
        check: {
          ask: 'Marisol asks you, the student adviser, whether her contract with a client would hold up in court. What do you do?',
          replies: [
            'Tell her yes, so she feels confident',
            'Say that is a legal question, and point her to a lawyer or the SBDC’s legal referral',
            'Rewrite the contract yourself and promise it is fine',
            'Ignore the question',
          ],
          right: 1,
          why: 'Advisers help owners organize and find answers. Legal advice is for a licensed attorney. Saying where your role ends is part of doing it well.',
        },
      },
      {
        solve: {
          title: 'Marisol’s paperwork budget',
          prompt: 'Her costs in a sample state: LLC filing $125, city business license $60, and insurance that starts at $85 a month, paid monthly. What does she pay in the first month for these three?',
          answer: 270,
          unit: 'dollars',
          accept: ['$270'],
          hints: [
            'The filing and license are paid once, up front.',
            'Insurance is one month’s payment.',
            '$125 + $60 + $85.',
          ],
          solution: '$125 + $60 + $85 = $270 in the first month; then $85 a month for insurance.',
          after: 'Under $300 to be legal and covered, out of $6,000 of savings. She can afford to do it right.',
        },
      },
      {
        say: 'Where do you find free expert help? These are real, and every owner should know them.',
        board: {
          title: 'Free help for U.S. small businesses',
          lines: [
            'SBDC: Small Business Development Centers, free advising',
            'SCORE: free volunteer mentors, many retired owners',
            'Women’s Business Centers and Veterans Business Outreach',
            'Your state’s business portal and the SBA’s website',
          ],
        },
      },
      { say: 'Now you tell her. The job is not done when the checklist is right. It is done when she understands it and knows her next step.' },
      { say: 'A good handoff email is short: a greeting, the next three steps with dates, what you could not answer and who can, and an offer to meet again.' },
      { pause: 'Questions about the checklist or where your role ends? Now write Marisol the email.' },
      {
        code: {
          title: 'The handoff email to Marisol',
          kind: 'write',
          prompt: 'Write Marisol a short email after your meeting. Give her next three steps with when to do them, name one question she should take to a licensed professional, and offer a follow-up.',
          starter: 'Hi Marisol,\n\nThanks for meeting today.',
          tests: [
            { name: 'Greets her by name', uses: 'Marisol' },
            { name: 'Gives a step about the LLC, EIN or bank', uses: 'LLC|EIN|bank', flags: 'i' },
            { name: 'Puts a time on the steps', uses: 'week|today|tomorrow|Monday|Tuesday|Wednesday|Thursday|Friday|by ', flags: 'i' },
            { name: 'Sends one question to a professional', uses: 'agent|lawyer|attorney|accountant|CPA', flags: 'i' },
            { name: 'Offers a follow-up', uses: 'follow|meet again|check in|next meeting', flags: 'i' },
            { name: 'Between 70 and 180 words', words: [70, 180] },
          ],
          hints: [
            'List the steps with numbers: 1, 2, 3, each with a day or a week.',
            'Name the insurance question for a licensed agent, then offer to meet again in two weeks.',
          ],
          solution: 'Hi Marisol,\n\nThanks for meeting today. Here are your next three steps.\n\n1. This week: search your business name on the state site and file your LLC.\n2. The same week: get your free EIN at irs.gov, then open a business bank account.\n3. Next week: apply for your city business license and ask the state revenue department whether grooming is taxable.\n\nOne question is for a licensed insurance agent: whether your auto policy covers the van for work, and how to cover dogs in your care. I can send you the names of two local agents.\n\nCan we meet again in two weeks to check in on your progress?\n\nBest,\nSam',
          review: 'The professor looks for three dated steps in the right order, one question honestly handed to a professional, and a clear offer to follow up.',
          after: 'Short, ordered and honest about your role. Clients come back to advisers who write like that.',
        },
      },
      {
        note: {
          prompt: 'Which free help center is nearest you: an SBDC, a SCORE chapter or another? Write its name and one thing you would ask it.',
          example: 'The SBDC at the community college. I would ask about home business rules in my city.',
        },
      },
    ],
    recap: [
      'Listen first: write the client’s facts before giving any advice.',
      'A launch checklist runs in order, each step with a date and the office that handles it.',
      'SBDCs, SCORE and the SBA give owners free help; lawyers, agents and CPAs answer what is beyond your role.',
      'The job ends with a short handoff: next steps with dates, what is open, and a follow-up.',
    ],
    words: [
      { term: 'SBDC', means: 'Small Business Development Center: a free, confidential advising center for small businesses, backed by the SBA.' },
      { term: 'SCORE', means: 'A nonprofit of volunteer mentors, many of them experienced owners, offering free advice.' },
      { term: 'intake', means: 'The first meeting where an adviser gathers a client’s facts before advising.' },
      { term: 'handoff', means: 'Passing work or next steps to someone else, clearly enough that they can act.' },
      { term: 'care, custody and control', means: 'Insurance coverage for property, such as a pet, that belongs to someone else but is in your care.' },
    ],
    homework: {
      deed: 'Find your nearest SBDC or SCORE chapter and note what it offers',
      how: '1. Use the SBA’s local assistance finder. 2. Find your nearest SBDC and SCORE chapter. 3. Write down their addresses or websites, what services are free, and how to book a meeting. 4. Write one question you would bring them about your own idea. Keep the page; you may use it in your project.',
      link: 'https://www.sba.gov/local-assistance',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ent304-10',
    title: 'On the job: the month-end close for a bakery',
    minutes: 14,
    goals: [
      'Reconcile a business bank account to the books',
      'Work out a quarterly estimated tax payment with the safe harbor',
      'Know how long to keep records and how to report the close',
    ],
    steps: [
      {
        say: 'Today you are a part-time bookkeeper. Dario owns a small bakery and wants his books closed for March before he pays his April taxes.',
        board: {
          title: 'ENT 304 · On the job: the month-end close',
          lines: [
            'Gather: statements, receipts, the sales report',
            'Reconcile the bank account to the books',
            'Set the quarterly tax payment, then report',
          ],
        },
      },
      { say: 'Most small businesses keep books in software: QuickBooks Online, Xero, Wave, or a careful spreadsheet. Bank feeds pull in every transaction.' },
      {
        say: 'A month-end close is a checklist. Bookkeepers run the same one every month, so nothing is missed.',
        board: {
          title: 'A month-end close checklist',
          lines: [
            'Every transaction categorized; receipts attached',
            'Bank and card accounts reconciled to statements',
            'Sales tax collected matched to the sales report',
            'Profit and loss reviewed for anything odd',
            'Tax set-aside moved; a short note to the owner',
          ],
        },
      },
      { say: 'Reconciling means proving the books match the bank. They rarely match at first, because of timing: checks not cashed and deposits not yet counted.' },
      {
        say: 'Start from the bank’s ending balance and adjust for the timing items. Then fix the books for anything the bank knew first, like a fee.',
        board: {
          title: 'Reconciling, step by step',
          lines: [
            'Bank balance + deposits in transit − uncashed checks',
            '= the adjusted bank balance',
            'Book balance − bank fees + bank interest = adjusted books',
            'The two must match to the cent',
          ],
        },
      },
      {
        lab: {
          title: 'Reconciling Dario’s March',
          at: 0,
          intro: 'Come to the demonstration table. Dario’s March bank statement and his ledger are side by side. Let’s make them agree.',
          steps: [
            {
              do: 'Read the bank statement',
              see: 'The bank says $8,420 on March 31. It shows a $15 monthly fee that Dario never entered in his books.',
            },
            {
              do: 'Tick off the ledger',
              see: 'Check #1043 for $310 to the flour supplier has not cleared yet. A $560 deposit made on March 31 does not appear until April.',
            },
            {
              do: 'Adjust the bank balance',
              ask: 'What is the adjusted bank balance?',
              replies: ['$8,670', '$8,170', '$9,290'],
              right: 0,
              why: '$8,420 + $560 deposit in transit − $310 uncashed check = $8,670.',
            },
            {
              do: 'Adjust the books',
              ask: 'The ledger shows $8,685. After recording the bank fee, do the books match?',
              replies: ['Yes: $8,685 − $15 = $8,670', 'No, they are $15 apart', 'No, they are $560 apart'],
              right: 0,
              why: 'Recording the $15 fee brings the books to $8,670, the same as the adjusted bank balance. Reconciled.',
            },
          ],
          record: 'In your own words: why do the bank and the books disagree at first, even when nobody made a mistake?',
          after: 'Matched to the cent. If they had not matched, you would hunt for the difference before closing.',
        },
      },
      {
        check: {
          ask: 'After all the timing items, the books are still $90 higher than the bank. What do you do?',
          replies: [
            'Enter a $90 “adjustment” and close the month',
            'Find the cause: a missing expense, a typo or a double entry',
            'Ignore it; $90 is small',
            'Change the bank statement',
          ],
          right: 1,
          why: 'A plug hides the problem, and it might be theft or a missed bill. Look for a transposed number, a duplicate, or a charge never entered.',
        },
      },
      { say: 'Now taxes. Dario is a sole proprietor, so no one withholds his tax. He pays estimated tax four times a year with Form 1040-ES.' },
      {
        say: 'He avoids an underpayment penalty if he pays enough, by a rule called the safe harbor. He picks the easier target.',
        board: {
          title: 'The safe harbor, simplified',
          lines: [
            'Pay at least 90% of this year’s tax, or',
            '100% of last year’s tax, in four equal payments',
            '110% of last year’s if income was over $150,000',
            'Check irs.gov each year; a tax pro can confirm',
          ],
        },
      },
      {
        solve: {
          title: 'Dario’s quarterly payment',
          prompt: 'Last year Dario’s total tax was $8,000, and his income was under $150,000. Using 100% of last year’s tax, paid in four equal payments, how much is each quarterly payment?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '2,000'],
          hints: [
            'The target is 100% of last year’s tax.',
            'Split it into four equal payments.',
            '$8,000 ÷ 4.',
          ],
          solution: '100% × $8,000 = $8,000 for the year. $8,000 ÷ 4 = $2,000 each quarter.',
          after: 'Two thousand each quarter. His set-aside account should hold at least that by mid-April.',
        },
      },
      { say: 'Notice the safe harbor uses last year’s number, which Dario already knows. That is why small owners like it: no guessing.' },
      { say: 'Records. The IRS generally wants records kept at least three years after you file, longer in some cases, and employment tax records at least four.' },
      { say: 'Many bookkeepers keep everything seven years to be safe. Scan receipts into the software, and keep the files backed up.' },
      {
        check: {
          ask: 'Dario asks you to record his family vacation as a business expense “to save tax.” What do you say?',
          replies: [
            'Fine, if he pays by business card',
            'No: personal costs are not business expenses, and recording them falsely is a tax problem',
            'Yes, if he takes one photo of the bakery',
            'Only half of it',
          ],
          right: 1,
          why: 'Business expenses must be ordinary and necessary for the business. A bookkeeper who records false expenses shares the trouble.',
        },
      },
      { say: 'Last, the report. Owners are busy. Three lines tell Dario what he needs: March profit, the cash he holds, and the tax to pay and when.' },
      { say: 'If you saw something odd, say so plainly. Sales down 20%, a supplier bill doubled. You report the facts; he decides what to do.' },
      { pause: 'Questions on reconciling, the safe harbor or records? Next: insurance and a contract that asks for proof of it.' },
      {
        explain: {
          ask: 'Explain to Dario, in plain words, what reconciling his bank account proves and why it is done every month.',
          look: ['match', 'bank', 'books', 'timing', 'mistake'],
          model: 'It proves the books match what the bank says, after timing items like uncashed checks. Doing it every month catches mistakes, missing bills or theft while they are small and easy to find.',
        },
      },
    ],
    recap: [
      'A month-end close is the same checklist every month: categorize, reconcile, match sales tax, review, report.',
      'Reconcile by adjusting the bank for timing items and the books for fees; they must match to the cent.',
      'Pay estimated tax quarterly; 100% of last year’s tax in four payments is a common safe harbor.',
      'Keep records at least three years (many keep seven), and never record personal costs as business ones.',
    ],
    words: [
      { term: 'month-end close', means: 'The routine of finishing and checking a month’s books before reporting on it.' },
      { term: 'bank reconciliation', means: 'Proving the book balance matches the bank statement after timing differences.' },
      { term: 'deposit in transit', means: 'Money deposited but not yet shown on the bank statement.' },
      { term: 'outstanding check', means: 'A check written and recorded but not yet cashed by the bank.' },
      { term: 'Form 1040-ES', means: 'The IRS form and worksheet for paying estimated income tax by the quarter.' },
      { term: 'safe harbor', means: 'A rule that protects you from a penalty if you meet it, such as paying 100% of last year’s tax.' },
    ],
    homework: {
      deed: 'Reconcile one month of your own bank or card account',
      how: '1. Download last month’s statement for a bank or card account you own. 2. List your own record of that month (a budget app, a notebook or receipts). 3. Tick off every item that matches. 4. Write down anything not yet cleared, and any fee you did not record. 5. Adjust both sides until they match, and note the final figure. Keep the page; black out account numbers.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ent304-11',
    title: 'On the job: insurance proof and a contract review',
    minutes: 14,
    goals: [
      'Read a client’s insurance requirements and what a certificate of insurance shows',
      'Work out what a policy pays after the deductible',
      'Answer a client’s contract terms by email, honestly and clearly',
    ],
    steps: [
      {
        say: 'Today’s case: Ray runs a landscaping crew of three. A homeowners’ association wants to hire him, and its contract asks for proof of insurance.',
        board: {
          title: 'ENT 304 · On the job: insurance and contracts',
          lines: [
            'The client: Ray’s landscaping crew',
            'The ask: a contract with insurance terms',
            'The result: the right proof, and a clear reply',
          ],
        },
      },
      {
        say: 'Here is what the association’s contract requires. Terms like these are common in commercial work.',
        board: {
          title: 'The HOA’s requirements',
          lines: [
            'General liability: $1 million each occurrence',
            '$2 million aggregate, the most paid in a policy year',
            'Workers’ compensation as the state requires',
            'Commercial auto for the trucks',
            'The HOA named as an additional insured',
          ],
        },
      },
      { say: 'Per occurrence is the most paid for one event. Aggregate is the most paid for all events in the policy year. Read both numbers.' },
      { say: 'Additional insured means the HOA is covered by Ray’s policy if it is sued over his work. His agent adds it, often with an endorsement.' },
      {
        say: 'Proof comes as a certificate of insurance, often on the industry’s standard ACORD 25 form. Ray’s agent issues it; Ray never fills it in.',
        board: {
          title: 'A certificate of insurance shows',
          lines: [
            'The insurers, policy numbers and dates',
            'The limits of each policy',
            'The certificate holder: who asked for it',
            'It is a summary: the policy itself rules',
          ],
        },
      },
      {
        check: {
          ask: 'Ray’s certificate shows $500,000 each occurrence. The HOA requires $1 million. What should he do?',
          replies: [
            'Change the number on the certificate himself',
            'Ask his agent to raise the limit, or ask the HOA to accept less',
            'Sign the contract and hope nothing happens',
            'Send last year’s certificate',
          ],
          right: 1,
          why: 'Only the agent or insurer can change coverage. Altering a certificate is fraud and can void the deal and the coverage.',
        },
      },
      { say: 'Many small firms buy a business owner’s policy, a BOP. It bundles general liability and property coverage, often for less than buying them apart.' },
      { say: 'A homeowners policy usually does not cover a business. That surprises people who work from home. Ask your agent in writing.' },
      {
        say: 'Now the deductible: the part of each claim you pay before the insurer pays. A higher deductible lowers the premium but costs you more per claim.',
        board: {
          title: 'How a claim is paid',
          lines: [
            'The insurer pays the loss minus the deductible',
            '…up to the policy’s limit',
            'Higher deductible: lower premium, more out of pocket',
            'Keep cash on hand to cover one deductible',
          ],
        },
      },
      {
        solve: {
          title: 'A broken window',
          prompt: 'Ray’s mower throws a stone through a client’s large picture window. The repair costs $6,000. His general liability deductible is $1,000. How much does the insurer pay?',
          answer: 5000,
          unit: 'dollars',
          accept: ['$5,000', '5,000'],
          hints: [
            'Ray pays the deductible; the insurer pays the rest.',
            '$6,000 − $1,000.',
          ],
          solution: 'The insurer pays the loss minus the deductible: $6,000 − $1,000 = $5,000, well under the policy limit.',
          after: 'Ray pays $1,000. That is why a business keeps one deductible in cash.',
        },
      },
      { say: 'Back to the contract. Beyond insurance, it has an indemnification clause: Ray agrees to cover the HOA’s losses caused by his work.' },
      {
        check: {
          ask: 'The indemnification clause makes Ray cover the HOA’s losses “from any cause,” even the HOA’s own mistakes. What is the wise step?',
          replies: [
            'Sign it; contracts can’t be changed',
            'Ask a lawyer to review it, and ask to limit it to losses his own work caused',
            'Cross it out without telling anyone',
            'Refuse every contract with any clause',
          ],
          right: 1,
          why: 'Broad indemnity can cost more than the job pays. Asking to narrow it is normal. A lawyer’s review is worth it on a big contract.',
        },
      },
      { say: 'Ask for changes before you sign, not after. Once signed, the clause binds you, whatever you meant.' },
      { say: 'Payment terms: “net 30” means paid within 30 days of the invoice. Ray’s cash forecast must cover a month of wages before the first check lands.' },
      { say: 'Ray’s reply to the HOA manager should be short: what he can provide, when, what he would like changed, and a friendly close.' },
      { pause: 'Questions on certificates, deductibles or indemnity? Now write Ray’s reply.' },
      {
        code: {
          title: 'Ray’s reply to the HOA',
          kind: 'write',
          prompt: 'Write Ray’s email to the HOA manager, Ms. Okoye. Say he will send a certificate from his agent with the HOA as additional insured, give a date, ask to limit the indemnity clause to his own work, and close warmly.',
          starter: 'Dear Ms. Okoye,',
          tests: [
            { name: 'Addresses the manager', uses: 'Okoye' },
            { name: 'Promises the certificate', uses: 'certificate', flags: 'i' },
            { name: 'Names the HOA as additional insured', uses: 'additional insured', flags: 'i' },
            { name: 'Gives a date or day', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|by |within', flags: 'i' },
            { name: 'Asks about the indemnity clause', uses: 'indemn', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'First the good news: the certificate, from his agent, with the HOA named, by a day.',
            'Then one polite request: limit indemnity to losses caused by his crew’s work. End with thanks.',
          ],
          solution: 'Dear Ms. Okoye,\n\nThank you for choosing our crew. My insurance agent will send you a certificate of insurance by Friday, showing $1 million per occurrence and naming the association as an additional insured. Workers’ compensation and commercial auto will be listed too.\n\nOne request on the contract: could we limit the indemnification clause to losses caused by our own work? That is standard, and it keeps the agreement fair to both sides.\n\nWe look forward to starting in May. Please call me with any questions.\n\nBest regards,\nRay Delgado',
          review: 'The professor looks for a clear promise with a date, the certificate coming from the agent, a polite and specific request about indemnity, and a warm close.',
          after: 'Clear and polite, and it asks for a fair change. That reply wins work and keeps it.',
        },
      },
      {
        note: {
          prompt: 'For your own idea, write which two insurance policies you would ask an agent about first, and one question about each.',
          example: 'General liability: does it cover clients’ homes? Commercial auto: is my car covered for deliveries?',
        },
      },
    ],
    recap: [
      'Read limits per occurrence and in aggregate; additional insured extends your policy to the client.',
      'A certificate of insurance comes from your agent; altering one is fraud.',
      'The insurer pays the loss minus the deductible, up to the limit; keep one deductible in cash.',
      'Ask to narrow a broad indemnity clause, and have a lawyer read big contracts.',
    ],
    words: [
      { term: 'certificate of insurance', means: 'A one-page summary, issued by an agent or insurer, proving what coverage a business has.' },
      { term: 'additional insured', means: 'Another party, such as a client, added to your policy for claims arising from your work.' },
      { term: 'per occurrence limit', means: 'The most a policy pays for one event.' },
      { term: 'aggregate limit', means: 'The most a policy pays for all claims in one policy period.' },
      { term: 'deductible', means: 'The part of a claim you pay before the insurer pays.' },
      { term: 'indemnification', means: 'A promise to cover another party’s losses, often in a contract.' },
      { term: 'BOP', means: 'Business owner’s policy: a bundle of liability and property insurance for small businesses.' },
    ],
    homework: {
      deed: 'Read a sample certificate of insurance and list what it proves',
      how: '1. Search for a sample ACORD 25 certificate of insurance image or PDF. 2. On paper, list the insured, the insurers, the policy types, the limits, the dates and the certificate holder. 3. Write two lines on what it does not prove. 4. Write the two policies your own idea would need. Keep the page. Do not buy anything.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/get-business-insurance',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ent304-12',
    title: 'On the job: hiring the first employee',
    minutes: 14,
    goals: [
      'List the U.S. paperwork for a first hire, with its deadlines',
      'Work out what an employee really costs the business',
      'Run an interview with lawful, fair questions',
    ],
    steps: [
      {
        say: 'Today Lena hires her first employee, Mia, for her market stall. You run the hire the way a small business, or its payroll service, does it today.',
        board: {
          title: 'ENT 304 · On the job: the first hire',
          lines: [
            'Before: the job, the pay, a fair interview',
            'Day one: the forms, on time',
            'After: payroll, filings and the real cost',
          ],
        },
      },
      { say: 'Start with the job: what Mia will do, the hours and the pay. It must meet the minimum wage: federal is $7.25, and many states and cities set higher.' },
      { say: 'Lena must pay the highest of the federal, state and local minimums that apply. Her state labor department’s site lists them.' },
      {
        say: 'Interviews have legal limits. Ask about the job and the person’s ability to do it, never about protected traits.',
        board: {
          title: 'Fair interview questions',
          lines: [
            'Ask: can you work Saturdays 8 to 2?',
            'Ask: tell me about a time you handled a hard customer',
            'Never ask: age, religion, pregnancy or family plans',
            'Never ask: national origin, disability or marital status',
          ],
        },
      },
      {
        lab: {
          title: 'An interview on the pitch stage',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic will play the candidate. You are Lena. Pick each question as you go.',
          steps: [
            {
              do: 'Open the interview',
              ask: 'Which opening question is lawful and useful?',
              replies: [
                'Can you lift a 30-pound crate and work outdoors on Saturdays?',
                'How old are you?',
                'Are you planning to have children soon?',
              ],
              right: 0,
              why: 'It asks about the duties of the job. Age and family plans are protected areas and must not drive a hiring decision.',
            },
            {
              do: 'Ask about experience',
              see: 'Alderic tells a story about calming an angry customer at a fruit stand. You write down what he did and what happened.',
            },
            {
              do: 'Check availability',
              ask: 'He mentions he goes to church Sunday mornings. What do you do with that?',
              replies: [
                'Nothing: the job is Saturdays, and religion must not affect the decision',
                'Ask which church',
                'Note it as a reason not to hire',
              ],
              right: 0,
              why: 'Religion is protected. The only question is whether he can work the job’s hours, which he can.',
            },
            {
              do: 'Close the interview',
              see: 'You tell him when he will hear back, and you score every candidate on the same three points: reliability, customer skill, availability.',
            },
          ],
          record: 'In your own words: how does scoring every candidate on the same points keep a hire fair?',
          after: 'The same questions and the same scores for everyone. That is fair, and it is your best defense too.',
        },
      },
      {
        say: 'Mia accepts. Now the paperwork. The I-9 and W-4 are federal; the new-hire report and comp follow state law.',
        board: {
          title: 'First-hire paperwork',
          lines: [
            'Form I-9: she fills Section 1 by day one',
            'You check her documents within 3 business days',
            'Form W-4: her federal withholding choices',
            'State new-hire report: within 20 days, often sooner',
            'Workers’ comp in place before she starts',
          ],
        },
      },
      { say: 'The I-9 proves she may work in the U.S. Keep it on file, not with payroll. A state withholding form and a workers’ comp notice may be needed too.' },
      {
        check: {
          ask: 'Mia starts on a Saturday. By when must Lena finish Section 2 of the I-9?',
          replies: [
            'Within 3 business days of her first day of work',
            'Within a year',
            'Only if she is audited',
            'Before the interview',
          ],
          right: 0,
          why: 'The employee completes Section 1 by the first day; the employer examines her documents and completes Section 2 within three business days.',
        },
      },
      { say: 'Most small employers use a payroll service, like Gusto, ADP or QuickBooks Payroll. It withholds taxes, pays them and files the forms on time.' },
      {
        say: 'Here is what the business pays on top of wages, beyond what it withholds from Mia’s pay.',
        board: {
          title: 'The employer’s share',
          lines: [
            'FICA: 7.65% of wages (6.2% Social Security + 1.45% Medicare)',
            'FUTA: about 0.6% on the first $7,000 of wages a year',
            'State unemployment tax: a rate set by your state',
            'Workers’ comp premium; filings: Form 941 quarterly, W-2',
          ],
        },
      },
      {
        solve: {
          title: 'Mia’s real yearly cost',
          prompt: 'Mia earns $16 an hour for 6 hours a week, 52 weeks a year. Add employer FICA of 7.65% and FUTA of 0.6% on her wages (all under $7,000). What does she cost Lena in a year, to the cent? Leave out state taxes and comp.',
          answer: 5403.84,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['$5,403.84', '5403.84'],
          hints: [
            'Wages first: $16 × 6 × 52.',
            'Wages are $4,992. Employer taxes are 7.65% + 0.6% = 8.25% of that.',
            '$4,992 × 1.0825.',
          ],
          solution: 'Wages = $16 × 6 × 52 = $4,992. FICA 7.65% = $381.89. FUTA 0.6% = $29.95. Total = $4,992 + $381.89 + $29.95 = $5,403.84.',
          after: 'About 8% over wages before state taxes and comp. Price your goods with that in mind.',
        },
      },
      { say: 'Lena also gives Mia a Form W-2 by January 31 each year. The payroll service usually prepares it, but the duty is still Lena’s.' },
      {
        check: {
          ask: 'Why do so many first-time employers use a payroll service?',
          replies: [
            'It removes the need for workers’ comp',
            'It withholds, pays and files the taxes on time, which is easy to get wrong alone',
            'It makes employees into contractors',
            'The law requires one',
          ],
          right: 1,
          why: 'Payroll has many deadlines and penalties. A service is not required, but for a monthly fee it keeps you on time and files the forms for you.',
        },
      },
      { say: 'Keep each employee’s payroll records at least four years, the IRS’s rule for employment taxes.' },
      { say: 'Ethics matter here. Pay on time, pay for every hour worked, and keep the workplace safe. A first employee remembers how you treated her.' },
      { say: 'Finish with a short welcome note: her start date, hours, pay, who to call, and what to bring. Clear beginnings prevent most problems.' },
      { pause: 'Questions on the interview, the forms or the cost? That ends the on-the-job unit. Next: your own project.' },
      {
        note: {
          prompt: 'If you hired one person for your idea, what would they do, how many hours, and what would a year cost with 8.25% on top of wages?',
          example: 'A helper, 5 hours a week at $15: $3,900 + 8.25% = about $4,222 a year.',
        },
      },
    ],
    recap: [
      'Pay at least the highest minimum wage that applies, and ask only lawful, job-related interview questions.',
      'Form I-9 (Section 2 within 3 business days), W-4, a state new-hire report and workers’ comp come first.',
      'Employer taxes add about 8% to wages (FICA 7.65%, FUTA up to $42), plus state unemployment tax and comp.',
      'A payroll service files Form 941 and the W-2 on time; the duty stays the employer’s.',
    ],
    words: [
      { term: 'Form I-9', means: 'The federal form verifying a new employee’s identity and right to work in the U.S.' },
      { term: 'Form W-4', means: 'The form an employee fills in so the employer withholds the right federal income tax.' },
      { term: 'new-hire report', means: 'A required report of each new employee to the state, used for child support enforcement.' },
      { term: 'FUTA', means: 'Federal unemployment tax, paid by the employer on the first $7,000 of each employee’s wages.' },
      { term: 'Form 941', means: 'The employer’s quarterly federal tax return for withheld income tax and FICA.' },
      { term: 'protected trait', means: 'A trait like age, religion or disability that the law forbids using in hiring decisions.' },
    ],
    homework: {
      deed: 'Write a job post and five lawful interview questions for a first hire',
      how: '1. Pick a role your idea would need, even part-time. 2. Look up your state’s minimum wage on its labor department site. 3. Write a short job post: duties, hours, pay at or above that minimum. 4. Write five interview questions about the job only. 5. Check each against the fair list from class. Keep the page.',
      link: 'https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ent304-13',
    title: 'Your project: plan your launch file',
    minutes: 13,
    goals: [
      'Choose a small, legal business you could really run',
      'Lay out the six sections of a launch file for your city and state',
      'Write a plan page with a time for each section',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you build one real thing: a launch file for a small business you could start, in your own city and state.',
        board: {
          title: 'ENT 304 · Your project: plan it',
          lines: [
            '13 Plan it · 14 Do it · 15 Check it · 16 Show it',
            'One business, your own city and state',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The finished file is a few pages: structure, registrations and permits, sales tax, books and taxes, insurance, and your first ten customers.' },
      { say: 'You do not have to launch for this class, or spend a cent. If you launch later, the file is your checklist, already researched.' },
      {
        say: 'Choose the business first. It should be small, legal, and something you could really run.',
        board: {
          title: 'A good project business',
          lines: [
            'A service or product you could start within a month',
            'Run by you alone, from home, online or at a market',
            'Nothing that needs a professional license',
            'Low risk: no childcare, medical or financial advice',
          ],
        },
      },
      { say: 'Good examples: tutoring, résumé editing, pet sitting, lawn care, clothing repairs, handmade goods. If you already run a side business, use it.' },
      {
        check: {
          ask: 'Which business fits this project best?',
          replies: [
            'Tutoring high school math at the public library',
            'Selling homemade medicine',
            'Giving paid investment advice',
            'Running a daycare without a license',
          ],
          right: 0,
          why: 'Tutoring is legal, low-risk and needs no professional license. The others need licenses or carry risks no class project should take.',
        },
      },
      {
        say: 'Here are the six sections. Each one is a lesson from this class, put to work for your own business.',
        board: {
          title: 'The launch file: six sections',
          lines: [
            '1 Structure and name · 2 Registrations and permits',
            '3 Sales tax · 4 Books and taxes',
            '5 Insurance · 6 Your first ten customers',
            'Plus a one-page summary on top',
          ],
        },
      },
      { say: 'Each section answers three things: what is required, which office or site handles it, and what it costs. Unknowns are fine; write them as questions.' },
      {
        lab: {
          title: 'Sizing the project',
          at: 0,
          intro: 'Come to the demonstration table. Alderic has a stack of business cards. Draw two, and see where the hard research hides.',
          steps: [
            {
              do: 'Draw the first card',
              ask: 'It says “reselling vintage clothes online.” Which section will take the most research?',
              replies: [
                'Sales tax: goods sold online, perhaps into other states',
                'Hiring',
                'The business name',
              ],
              right: 0,
              why: 'Goods are usually taxable, and online sales can reach other states’ thresholds. Marketplaces may collect some of it, but not your direct sales.',
            },
            {
              do: 'Draw the second card',
              ask: 'It says “math tutoring at the library.” Which is most likely true?',
              replies: [
                'Many states do not tax tutoring, but you must check yours',
                'Tutoring needs a federal license',
                'It needs a cottage food permit',
              ],
              right: 0,
              why: 'Most states tax few services like tutoring, but the rules vary. The check goes in section 3, with the source.',
            },
            {
              do: 'Write your own card',
              see: 'You write your business on a blank card, with your city and state under it. Alderic pins it to the board: “That is your file now.”',
            },
          ],
          record: 'In your own words: which section of your own file will take the most research, and why?',
          after: 'Know where the hard part is before you start. Then you can give it the most time.',
        },
      },
      { say: 'Your card is the start. Write it at the top of a page tonight, because everything else hangs from it.' },
      { say: 'Now the plan page. It fits on one sheet: the business in one sentence, your city and state, the six sections, and a day for each.' },
      {
        solve: {
          title: 'Planning the time',
          prompt: 'You expect each of the six sections to take about 25 minutes of research, and the one-page summary 30 minutes. How many minutes in all?',
          answer: 180,
          unit: 'minutes',
          hints: [
            'Six sections at 25 minutes each, plus the summary.',
            '6 × 25 = 150. Add 30.',
          ],
          solution: '6 × 25 = 150 minutes for the sections, plus 30 for the summary = 180 minutes, or three hours.',
          after: 'Three hours, spread over two homework sessions. Planning the time is part of the plan.',
        },
      },
      { say: 'Put the hardest section first, while you are fresh. It is the one most likely to run long.' },
      {
        say: 'Here are the project mistakes I see each term. Avoid them now and the next three lessons go smoothly.',
        board: {
          title: 'Project mistakes to avoid',
          lines: [
            'A business too big to research in a week',
            'Researching a state other than your own',
            'Guessing a fee instead of finding the page',
            'Leaving the customers section to the end',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find whether your city needs a home occupation permit. What goes in your file?',
          replies: [
            'Leave it out',
            'Guess “no”',
            'An open question, with the office you will call',
            'An invented fee',
          ],
          right: 2,
          why: 'An honest open question, with who will answer it, keeps the file useful and true. A guess can turn into a fine.',
        },
      },
      { say: 'Check your plan page: could someone else pick it up and know what you are doing, where, and by when? If yes, it is a good plan.' },
      { pause: 'Questions about choosing a business or the sections? Now write your plan page.' },
      {
        code: {
          title: 'Your plan page',
          kind: 'write',
          prompt: 'Write your plan page: your business in one sentence, your city and state, the six sections, and when you will do them.',
          starter: 'Business:\nCity and state:\n',
          tests: [
            { name: 'Names the structure section', uses: 'structure', flags: 'i' },
            { name: 'Names permits or licenses', uses: 'permit|license', flags: 'i' },
            { name: 'Names sales tax', uses: 'sales tax', flags: 'i' },
            { name: 'Names insurance', uses: 'insurance', flags: 'i' },
            { name: 'Names the customers section', uses: 'customer', flags: 'i' },
            { name: 'Puts days on the work', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|day', flags: 'i' },
            { name: 'Between 60 and 200 words', words: [60, 200] },
          ],
          hints: [
            'Start with one sentence: what you sell, to whom, and where.',
            'Then list the six sections, each with the day you will research it, and add the summary at the end.',
          ],
          solution: 'Business: math tutoring for high school students, one hour sessions at the public library.\nCity and state: Lansing, Michigan.\n\nPlan:\n1. Structure and name: sole proprietor or LLC, the state fees, and a name search. Monday.\n2. Registrations and permits: city business license and any library rules. Monday.\n3. Sales tax: whether tutoring is taxable in my state. Tuesday.\n4. Books and taxes: a books sheet and a four-week cash forecast. Wednesday.\n5. Insurance: general liability questions for an agent. Thursday.\n6. First ten customers: names, a message and the funnel. Thursday.\nSummary: one page, written Saturday.',
          review: 'The professor looks for one clear business, a real city and state, all six sections, and a day for each, small enough to finish.',
          after: 'That is a plan someone else could follow. Now it is yours to carry out.',
        },
      },
      {
        note: {
          prompt: 'Why did you choose this business? Write one reason it is realistic for you, and one thing about it that worries you.',
          example: 'I tutored my cousin all year. I worry the library may not allow paid sessions.',
        },
      },
    ],
    recap: [
      'Choose a small, legal, low-risk business you could really run, in your own city and state.',
      'The launch file has six sections and a one-page summary on top.',
      'Each section answers what is required, which office handles it and what it costs; unknowns become questions.',
      'A plan page names the business, the place, the sections and a day for each.',
    ],
    words: [
      { term: 'launch file', means: 'A set of pages that lists everything a business needs to start legally, with sources and costs.' },
      { term: 'plan page', means: 'A one-sheet plan for a project: what, where, and when each part will be done.' },
      { term: 'open question', means: 'Something not yet known, written down with who will answer it.' },
      { term: 'scope', means: 'How big a project is: what it includes and what it leaves out.' },
    ],
    homework: {
      deed: 'Write the plan page for your launch file',
      how: '1. Choose a small, legal business you could run, in your own city and state. 2. Write it in one sentence at the top of a page or document. 3. List the six sections and the summary. 4. Give each a day in the next week. 5. Note which section will take the most research. Keep the page; it is the first page of your file.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ent304-14',
    title: 'Your project: research and build the file',
    minutes: 14,
    goals: [
      'Research each section from official sources, with dates',
      'Set up a working books sheet and a startup budget',
      'Name your first ten customers and write one outreach message',
    ],
    steps: [
      {
        say: 'Today you do the work. Section by section, you fill your launch file, the way you practiced in units 2 and 3.',
        board: {
          title: 'ENT 304 · Your project: do it',
          lines: [
            'Research each section from real sources',
            'Write the requirement, the office and the cost',
            'Build the books sheet and the customer list',
          ],
        },
      },
      { say: 'Work from official sources first. They are free, current and the ones an inspector will hold you to.' },
      {
        say: 'Here is the order of trust. Start at the top and go down only when you need to.',
        board: {
          title: 'Official sources, in order of trust',
          lines: [
            'Your state’s secretary of state and revenue sites',
            'Your city or county’s business license page',
            'irs.gov and sba.gov',
            'Then an SBDC adviser or SCORE mentor to confirm',
          ],
        },
      },
      { say: 'A blog can point you somewhere, but it may be years out of date. Every fee in your file comes from an official page, with the date you read it.' },
      {
        check: {
          ask: 'A blog says your state’s LLC fee is $50. The state’s own site says $70. What goes in your file?',
          replies: [
            '$50, because you found it first',
            '$70, with the state’s page and the date you checked',
            'The average, $60',
            'Leave it blank',
          ],
          right: 1,
          why: 'The state sets its own fee, so its page wins. The date shows when it was true, because fees change.',
        },
      },
      { say: 'Section 1: your structure and why, the filing fee, the annual report fee, and whether your name is free in the state’s business search.' },
      { say: 'Sections 2 and 3: every permit with its office and fee, and whether what you sell is taxable in your state, and at what rate.' },
      {
        say: 'Section 4 is a working tool, not just research. Set up a simple books sheet now, and use it from your first sale.',
        board: {
          title: 'Your books sheet',
          lines: [
            'Columns: date, description, category, in, out',
            'Categories: sales, supplies, fees, advertising, draws',
            'A tab for the four-week cash forecast',
            'A cell for the tax set-aside: 25% of profit',
          ],
        },
      },
      {
        solve: {
          title: 'Your startup budget',
          prompt: 'A tutor’s startup costs in a sample state: LLC filing $70, city business license $45, a domain and simple website $30, business cards $25, and the first month of insurance $40. What is the total?',
          answer: 210,
          unit: 'dollars',
          accept: ['$210'],
          hints: [
            'Add all five costs.',
            '70 + 45 + 30 + 25 + 40.',
          ],
          solution: '$70 + $45 + $30 + $25 + $40 = $210.',
          after: 'Two hundred and ten dollars. Write your own total the same way, each line with its source.',
        },
      },
      { say: 'Compare that total with the profit on one sale. It tells you how many sales pay for the launch. We check that number next time.' },
      { say: 'Section 5: the policies you would ask an agent about, and why. You may ask for a free quote, but buy nothing for this class.' },
      {
        say: 'Section 6, your first ten customers. Names, not guesses.',
        board: {
          title: 'Your first-ten list',
          lines: [
            'Ten real people or businesses who might buy',
            'How you would reach each one',
            'One outreach message, written and ready',
            'The funnel rates you expect',
          ],
        },
      },
      {
        lab: {
          title: 'Testing an outreach message',
          at: 1,
          intro: 'Come over to the market stalls. Sunniva gets messages from new sellers every week. Let’s see which ones she would answer.',
          steps: [
            {
              do: 'Read message A',
              see: '“Hi! I started a business. Check it out!” Sunniva shrugs. “It doesn’t say what it is, or why I would care.”',
            },
            {
              do: 'Read message B',
              ask: '“Hi Ana, I’m tutoring algebra this fall at the library on Tuesdays. Would your son like a free first session?” Why does it work?',
              replies: [
                'It names the person, the offer, when, and one easy next step',
                'It is very long',
                'It uses many exclamation marks',
              ],
              right: 0,
              why: 'A good first message is personal, specific and easy to say yes to. Message B is all three in two sentences.',
            },
            {
              do: 'Rewrite your own',
              see: 'You write yours in the same shape: their name, what you offer, why it fits them, and one easy yes. Sunniva reads it and says she would answer.',
            },
          ],
          record: 'Copy your outreach message here, and note who you will send it to first.',
          after: 'Personal, specific and easy to answer. Now your list needs ten names to send it to.',
        },
      },
      {
        check: {
          ask: 'You expect 1 in 4 messages to turn into a customer. How many messages do you need for ten customers?',
          replies: ['10', '14', '40', '100'],
          right: 2,
          why: '10 ÷ (1/4) = 40 messages. Write that number in section 6; it tells you how many names you really need.',
        },
      },
      { say: 'If you can name only four people, that is a finding, not a failure. Note it: your file then needs a channel to reach more, like a library flyer.' },
      { say: 'Check as you go: every number with a source and a date, every unknown written as a question. That is how a real file looks.' },
      { pause: 'Questions about sources, the books sheet or your list? Your homework is the research itself.' },
      {
        note: {
          prompt: 'Which section of your file was hardest to research, and what is the open question you still could not answer?',
          example: 'Permits. Open: does my city need a home occupation permit for online sales? Call the clerk.',
        },
      },
    ],
    recap: [
      'Research from official sources first, and date every fee and rule you write down.',
      'Set up a books sheet with categories, a cash forecast and a tax set-aside before the first sale.',
      'Total the startup costs, each with its source.',
      'Name real customers, write one personal message, and count how many messages the funnel needs.',
    ],
    words: [
      { term: 'official source', means: 'A government or agency site that sets or enforces a rule or fee.' },
      { term: 'startup costs', means: 'The one-time costs of getting a business ready to sell.' },
      { term: 'outreach message', means: 'A first message to a possible customer, offering something and asking for a reply.' },
      { term: 'books sheet', means: 'A simple spreadsheet that records every sale and expense by category.' },
    ],
    homework: {
      deed: 'Research and fill all six sections of your launch file',
      how: '1. Use your plan page’s days. 2. For each section, write the requirement, the office or site, the cost and the date you checked, from official sources. 3. Set up a free spreadsheet books sheet with a cash forecast tab. 4. Total your startup costs. 5. List ten real possible customers and write one outreach message. Do not file or pay for anything.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ent304-15',
    title: 'Your project: check and improve the file',
    minutes: 13,
    goals: [
      'Check your launch file against a reviewer’s checklist',
      'Test that the numbers tie out, including sales to cover startup costs',
      'Get feedback from another person and keep a change log',
    ],
    steps: [
      {
        say: 'Your file has a draft of every section. A draft is not a file yet. Today you check it three ways and make it better.',
        board: {
          title: 'ENT 304 · Your project: check it',
          lines: [
            'Check it against the reviewer’s checklist',
            'Test the numbers: do they tie out?',
            'Get a second pair of eyes, then improve it',
          ],
        },
      },
      { say: 'Last time you built the file. Today you are first its reviewer, and then you hand it to someone else who will be harder on it than you are.' },
      {
        say: 'Use the same checklist a reviewer at an SBDC would. Mark each line done, open or missing.',
        board: {
          title: 'The reviewer’s checklist',
          lines: [
            'Every section has a requirement, an office and a cost',
            'Every number has a source and a date',
            'Open questions name who will answer them',
            'The order makes sense: form, EIN, bank, permits',
            'Ten named customers and a ready message',
          ],
        },
      },
      { say: 'Fix what is missing first, then work on the open questions. A missing section hides a problem; an open question at least names one.' },
      { say: 'Read slowly, out loud if you can. Your eye skips over a gap that your ear will catch.' },
      {
        check: {
          ask: 'Your file lists “get EIN” before “form the LLC.” What is wrong?',
          replies: [
            'Nothing; the order does not matter',
            'Form the LLC first, so the EIN is issued to the LLC',
            'EINs are only for corporations',
            'The bank account must come first',
          ],
          right: 1,
          why: 'The EIN belongs to the business entity. Apply before the LLC exists and you will likely need a new EIN for the LLC.',
        },
      },
      {
        say: 'Next, the numbers. A launch file must tie out, like Dario’s books did.',
        board: {
          title: 'Do the numbers tie out?',
          lines: [
            'The startup costs add up to the total you wrote',
            'Price minus the cost of each sale is positive',
            'Sales needed to cover the startup costs',
            'The cash forecast never falls below zero',
          ],
        },
      },
      {
        solve: {
          title: 'Sales to cover the launch',
          prompt: 'Startup costs are $210. Each tutoring session is $30, and each costs you $9 in travel and materials. How many sessions until their contribution covers the startup costs?',
          answer: 10,
          tolerance: 0,
          unit: 'sessions',
          hints: [
            'Contribution per session = price − cost of the session.',
            '$30 − $9 = $21 a session.',
            '$210 ÷ $21.',
          ],
          solution: 'Contribution = $30 − $9 = $21 a session. $210 ÷ $21 = 10 sessions to cover the startup costs.',
          after: 'Ten sessions. If that would take six months, you would rethink the price or the costs first.',
        },
      },
      { say: 'That is what checking is for. A number that looks wrong now costs you a pencil. The same number found after launch costs you money.' },
      {
        lab: {
          title: 'A review with a mentor',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic reviews launch files for the SBDC on Saturdays. Hand him yours.',
          steps: [
            {
              do: 'Hand Alderic your file',
              see: 'He reads in silence for two minutes, then circles three things: a fee with no date, a permit marked “probably not,” and only six customers.',
            },
            {
              do: 'Answer his first question',
              ask: 'He asks, “Probably not? Says who?” What is the best reply?',
              replies: [
                'Fair point. I will call the city clerk and write down the answer and the date.',
                'It is fine; nobody checks',
                'I will delete that line',
              ],
              right: 0,
              why: 'Turn a guess into a sourced answer. If the clerk is unsure, ask for the rule in writing.',
            },
            {
              do: 'Rank his feedback',
              ask: 'Which of his three points matters most before you launch?',
              replies: [
                'The permit: launching without a required permit can bring fines',
                'The missing date on a fee',
                'Having six customers instead of ten',
              ],
              right: 0,
              why: 'All three are worth fixing, but a missing permit can stop the business. Fix the legal risk first.',
            },
            {
              do: 'Write the fixes',
              see: 'You list the three fixes with a date beside each. Alderic nods. “Now it is a plan, not a hope.”',
            },
          ],
          record: 'Write the three biggest fixes your own file needs, most important first.',
          after: 'Feedback is only useful if it changes the file. Write each fix with a date.',
        },
      },
      {
        say: 'Outside eyes find what you cannot. Ask an SBDC adviser, a SCORE mentor, a business owner you know, or a classmate. Ask them to be blunt.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Send the file and one clear question',
            'Ask: what would stop this from launching?',
            'Listen and take notes; do not defend',
            'Thank them, and tell them what you changed',
          ],
        },
      },
      {
        check: {
          ask: 'A reviewer says your price is too low to cover your costs. What is the best response?',
          replies: [
            'Explain why they are wrong',
            'Lower the price further to win customers',
            'Ignore it; it is your business',
            'Thank them, and rework the numbers to check',
          ],
          right: 3,
          why: 'They may be right, and the numbers will show it. Thank them either way; a reviewer who is thanked will help again.',
        },
      },
      { say: 'Feedback can sting. That is normal. Wait an hour before you answer, and answer the point, not the feeling.' },
      { say: 'Then improve. Fix what is missing, answer what you can, and keep a short change log: what you changed and why. Reviewers love a change log.' },
      { say: 'Some questions will stay open. That is honest. Mark each one clearly with who will answer it, and the file is still useful.' },
      { say: 'Last, read the whole file once as the city clerk, then once as a customer. Each will see different gaps.' },
      { pause: 'Questions about the checklist, the numbers or feedback? Your homework is a real review.' },
      {
        note: {
          prompt: 'Who will review your file, and what is the one question you will ask them?',
          example: 'Ms. Ruiz, who runs the bakery. “What would stop this from launching?”',
        },
      },
    ],
    recap: [
      'Check the file against a reviewer’s checklist: requirement, office, cost, source and date for each item.',
      'Make the numbers tie out: startup costs ÷ contribution per sale = sales to cover the launch.',
      'Ask someone blunt for feedback, listen without defending, and fix the legal risks first.',
      'Keep a change log, and mark the questions that stay open with who will answer them.',
    ],
    words: [
      { term: 'reviewer’s checklist', means: 'The list of points a reviewer checks a document against.' },
      { term: 'change log', means: 'A short record of what was changed in a document, when and why.' },
      { term: 'tie out', means: 'When totals and details agree, so the numbers check against each other.' },
      { term: 'feedback', means: 'Another person’s honest reaction to your work, used to improve it.' },
    ],
    homework: {
      deed: 'Get one person to review your launch file, and log your changes',
      how: '1. Check your file against the reviewer’s checklist and fix what is missing. 2. Work out the sales needed to cover your startup costs. 3. Send the file to one person: an SBDC adviser, a SCORE mentor, a business owner or a classmate, with one clear question. 4. Make the changes and write a change log of at least three lines. Keep their reply and your log.',
      link: 'https://www.score.org/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ent304-16',
    title: 'Your project: finish, pitch and show it',
    minutes: 14,
    goals: [
      'Write a one-page summary on top of your launch file',
      'Pitch your launch plan in two minutes with a clear ask',
      'Name the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Today you finish. A file nobody reads is half done. You will write a one-page summary, give a two-minute pitch, and learn to name the work.',
        board: {
          title: 'ENT 304 · Your project: finish and show it',
          lines: [
            'A one-page summary on top of the file',
            'A two-minute pitch of your launch plan',
            'How to name it, and what to learn next',
          ],
        },
      },
      {
        say: 'The summary goes on top. A banker, a mentor or a partner reads it first, and reads the sections only if the summary earns it.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The business in one sentence; the city and state',
            'Structure, and the steps to register, in order',
            'Startup costs, and sales to cover them',
            'Insurance and taxes in two lines',
            'First customers, and the date you could launch',
          ],
        },
      },
      { say: 'Keep it to one page. If something will not fit, it belongs in a section, not the summary. Short is a sign you understand it.' },
      {
        code: {
          title: 'The top of your summary',
          kind: 'write',
          prompt: 'Write the top paragraph of your summary: the business in one sentence, the structure, the startup costs with a dollar figure, the sales needed to cover them, and the date you could launch.',
          starter: '',
          tests: [
            { name: 'Names a structure', uses: 'LLC|sole propriet', flags: 'i' },
            { name: 'Gives startup costs in dollars', uses: '\\$\\d' },
            { name: 'Says the sales needed to cover them', uses: 'sales|sessions|orders|customers|jobs', flags: 'i' },
            { name: 'Gives a launch date or month', uses: 'launch', flags: 'i' },
            { name: 'Between 50 and 150 words', words: [50, 150] },
          ],
          hints: [
            'Start with what you sell, to whom and where. Then the structure.',
            'Then the costs and the break-even in one sentence, and the launch month in the last.',
          ],
          solution: 'Brightpath Tutoring offers one-hour algebra sessions for high school students at the Lansing public library. I will form a single-member LLC, because I work with families’ children and want my savings kept apart. Startup costs are $210: the LLC filing, a city business license, a simple website, cards and the first month of insurance. Each $30 session costs me $9, so ten sessions cover the startup costs. Tutoring is not taxed in my state, and I will set aside 25% of profit each month for taxes. I could launch in September, starting with six families I already know.',
          review: 'The professor looks for a clear business, a structure with a reason, the costs and break-even with numbers, and a realistic launch date.',
          after: 'Anyone can read that in thirty seconds and know whether to read on. That is the job of a summary.',
        },
      },
      { say: 'Now the pitch. Two minutes, standing, to someone who could help: a mentor, a lender, or a first customer.' },
      { say: 'A pitch is not the file read aloud. It is the file’s shape: who it serves, what you offer, how you will run it, and what you need.' },
      {
        lab: {
          title: 'Two minutes on the pitch stage',
          at: 2,
          intro: 'Up to the pitch stage. Alderic is your audience. Two minutes on your launch plan, and end with an ask.',
          steps: [
            {
              do: 'Open with the customer',
              see: 'You begin: “Parents in my town want a math tutor they can trust, close to home.” Alderic looks up from his notes.',
            },
            {
              do: 'Give the plan',
              ask: 'What comes next in a launch pitch?',
              replies: [
                'The offer, the structure and the costs, a sentence each',
                'Every fee in your file, read aloud',
                'Your whole life story',
              ],
              right: 0,
              why: 'A pitch gives the shape of the plan. The details are in the file, ready if they ask.',
            },
            {
              do: 'Make the ask',
              ask: 'Which ask is clearest?',
              replies: [
                'Could you introduce me to two parents who might want a first session?',
                'Let me know if you ever hear of anything',
                'Please help me somehow',
              ],
              right: 0,
              why: 'A clear ask is small and specific. People say yes to what they can do this week.',
            },
            {
              do: 'Take a question',
              see: 'Alderic asks how you will handle taxes. You answer: 25% set aside each month, paid quarterly. He says, “You have done the work.”',
            },
          ],
          record: 'Write your pitch’s one-sentence opening and your ask.',
          after: 'Customer, plan, ask, and calm answers. That is a pitch people remember.',
        },
      },
      {
        check: {
          ask: 'In a two-minute launch pitch, which belongs?',
          replies: [
            'Every permit fee, line by line',
            'An apology for being new',
            'The customer, the offer, the plan in brief and one clear ask',
            'A promise of guaranteed profit',
          ],
          right: 2,
          why: 'Two minutes holds the customer, the offer, a short plan and one ask. Details wait for questions, and nobody can honestly guarantee profit.',
        },
      },
      {
        say: 'Next, name the work on a résumé. Say what you did and what it produced, with a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Researched and wrote a launch plan for a tutoring business',
            'Costed startup at $210; break-even at 10 sessions',
            'Built a books sheet and a four-week cash forecast',
            'List it under Projects, or under the business itself',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the business, what you had to find out, one hard question you answered, and what you would do next.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Did a business project',
            'Wrote a launch plan for a tutoring business: costs $210, break-even at 10 sessions',
            'Am a natural entrepreneur',
            'Learned many things about business',
          ],
          right: 1,
          why: 'It says what you did and what it produced, with real numbers. The others could be written by anyone.',
        },
      },
      { say: 'Never claim more than you did. If you did not launch, say “launch plan.” If you did, say what sold. Honest numbers impress more anyway.' },
      { say: 'Keep the file somewhere safe. Fees and rules change, so date the cover and check it again before you use it.' },
      {
        say: 'Here is where to go from here.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENT 303: when and how to borrow or raise money',
            'A free SBDC or SCORE session on your file',
            'If you launch: books monthly, taxes quarterly',
            'Revisit the file every year as the rules change',
          ],
        },
      },
      { say: 'If you do launch, start small: the cheapest legal setup that fits your risk, ten customers, clean books. Grow the paperwork as the business grows.' },
      { say: 'You began this class with my checklist. You end it with your own, for your own city and state. Few founders start that well prepared.' },
      { pause: 'Any last questions about the file, the pitch or what comes next? Thank you. It has been a pleasure working beside you.' },
      {
        note: {
          prompt: 'Write your résumé line for this project, and the first thing you would do if you launched next month.',
          example: 'Wrote a launch plan for a tutoring business; break-even at 10 sessions. First: check the library’s rules.',
        },
      },
    ],
    recap: [
      'A one-page summary on top lets a reader decide in thirty seconds whether to read on.',
      'A two-minute pitch gives the customer, the offer, the plan in brief and one clear ask.',
      'Name the project with what you did and what it produced, honestly, with numbers.',
      'Date the file, revisit it as rules change, and get free help from an SBDC or SCORE.',
    ],
    words: [
      { term: 'one-page summary', means: 'The short overview on top of a plan that tells a reader its main points.' },
      { term: 'pitch', means: 'A short spoken case for a plan, ending with a request.' },
      { term: 'the ask', means: 'The specific thing you request at the end of a pitch.' },
      { term: 'portfolio', means: 'A collection of your finished work that you can show to others.' },
    ],
    homework: {
      deed: 'Finish your launch file’s summary and record a two-minute pitch',
      how: '1. Write the one-page summary and put it on top of your file. 2. Practice your pitch aloud three times. 3. Record it on your phone, under two minutes, ending with a clear ask. 4. Write your résumé line for the project. 5. Save the file, the recording and the line together, dated.',
      link: 'https://www.sba.gov/local-assistance',
    },
  },
];

export const EXAM = [
  {
    ask: 'A freelancer starts selling photography under her own name and never files anything. What structure does she legally have in the U.S.?',
    replies: ['An LLC', 'A C corporation', 'A sole proprietorship', 'An S corporation'],
    right: 2,
    why: 'Selling as an individual makes her a sole proprietor automatically. An LLC or corporation exists only after filing.',
  },
  {
    ask: 'A two-member LLC owned 70% and 30% earns $80,000 of profit. By default, how much is reported on the 30% member’s personal return?',
    replies: ['$0', '$80,000', '$56,000', '$24,000'],
    right: 3,
    why: 'Pass-through taxation reports profit by ownership share, whether or not it was paid out: 30% × $80,000 = $24,000.',
  },
  {
    ask: 'Which action most threatens the personal-liability protection an LLC gives its owner?',
    replies: [
      'Filing an annual report on time',
      'Paying personal bills from the business account',
      'Naming a registered agent',
      'Writing an operating agreement',
    ],
    right: 1,
    why: 'Mixing personal and business money lets a court treat them as one. A separate business account is the fix.',
  },
  {
    ask: 'A founder has just filed her LLC. What is the best next step toward opening a business bank account?',
    replies: [
      'Apply for a free EIN at irs.gov',
      'Pay a website $200 to “file” an EIN',
      'Wait for her first sale',
      'Hire an employee',
    ],
    right: 0,
    why: 'An EIN is free from the IRS and banks ask for it. Sites that charge for it add nothing.',
  },
  {
    ask: 'A shop’s register holds $2,160, which includes 8% sales tax on all sales. How much sales tax does the shop owe the state?',
    replies: ['$172.80', '$216', '$160', '$200'],
    right: 2,
    why: 'Price × 1.08 = $2,160, so the price is $2,000 and the tax is $160. Taking 8% of $2,160 gives the wrong $172.80.',
  },
  {
    ask: 'A business invoices a customer $4,000 due in 30 days, and pays $2,500 for supplies today. It had $3,000 in the bank. What is its cash today?',
    replies: ['$500', '$4,500', '$1,500', '$2,500'],
    right: 0,
    why: 'Cash only moves when money does: $3,000 − $2,500 = $500. The $4,000 is owed to the business, not yet in the bank. Profit on paper is higher than cash.',
  },
  {
    ask: 'A sole proprietor’s net profit is $50,000. Using net profit × 0.9235 × 15.3%, about how much self-employment tax does she owe?',
    replies: ['$2,300', '$7,650', '$11,300', '$7,065'],
    right: 3,
    why: '$50,000 × 0.9235 = $46,175. × 0.153 = $7,064.78, about $7,065. (Straight 15.3% of $50,000, $7,650, skips the adjustment.)',
  },
  {
    ask: 'A freelancer has no tax withheld and expects to owe $5,000 this year. Which due dates apply for estimated payments?',
    replies: [
      'Only April 15',
      'Jan 15, Apr 15, Jul 15 and Oct 15',
      'Apr 15, Jun 15, Sep 15 and Jan 15',
      'Every month on the 1st',
    ],
    right: 2,
    why: 'Quarterly estimated taxes are due about April 15, June 15, September 15 and January 15, moving to the next business day on weekends or holidays.',
  },
  {
    ask: 'A bakery hires one worker, and a customer slips on a wet floor in the shop. Which two policies are most directly relevant?',
    replies: [
      'Cyber insurance and flood insurance',
      'General liability and workers’ compensation',
      'Professional liability and life insurance',
      'Only a home policy',
    ],
    right: 1,
    why: 'General liability covers the customer’s injury; workers’ comp covers an employee hurt at work and is required in most states for employers.',
  },
  {
    ask: 'You need 12 customers. One in four conversations ends in a sale, and one in three messages starts a conversation. About how many messages do you send?',
    replies: ['36', '48', '12', '144'],
    right: 3,
    why: 'Conversations needed = 12 ÷ 0.25 = 48. Messages needed = 48 ÷ (1/3) = 144.',
  },
  {
    ask: 'A shop’s May gross sales are $12,000, of which $2,000 were sales to a store with a valid resale certificate. The rate is 6%. How much sales tax is due?',
    replies: ['$600', '$720', '$660', '$120'],
    right: 0,
    why: 'Taxable sales = $12,000 − $2,000 = $10,000. $10,000 × 6% = $600. Take out exempt sales before applying the rate.',
  },
  {
    ask: 'Two equal owners of an LLC keep deadlocking on big decisions. What in their operating agreement would help most?',
    replies: [
      'A longer company name',
      'A written tie-break rule',
      'An S corporation election',
      'A second registered agent',
    ],
    right: 1,
    why: 'Fifty-fifty owners can deadlock. A tie-break rule, agreed before the fight, keeps the business moving.',
  },
  {
    ask: 'In a month a home baker had sales of $3,000, ingredients of $900, fees of $200, and took a $700 owner’s draw. What was her profit?',
    replies: ['$1,200', '$2,100', '$1,900', '$2,800'],
    right: 2,
    why: '$3,000 − $900 − $200 = $1,900. An owner’s draw is not an expense; it comes out of profit after.',
  },
  {
    ask: 'Using the IRS’s three kinds of control, which worker is most likely an employee?',
    replies: [
      'A designer with her own studio, paid a flat fee per project',
      'A plumber who serves many clients and sets his own hours',
      'An accountant who prepares your return once a year',
      'A helper who works your set hours, wears your apron and uses your tools',
    ],
    right: 3,
    why: 'You control when and how the helper works and supply the tools. That control, not the hours or a label, points to an employee.',
  },
  {
    ask: 'A bank statement shows $5,000. A $400 deposit is in transit and a $250 check is still outstanding. What is the adjusted bank balance?',
    replies: ['$5,150', '$4,850', '$5,650', '$5,250'],
    right: 0,
    why: '$5,000 + $400 deposit in transit − $250 outstanding check = $5,150.',
  },
  {
    ask: 'Last year a sole proprietor’s total tax was $10,000, on income under $150,000. Using the 100%-of-last-year safe harbor, what is each of four equal estimated payments?',
    replies: ['$2,000', '$2,500', '$2,750', '$10,000'],
    right: 1,
    why: '100% of $10,000, split into four equal payments, is $2,500 a quarter.',
  },
  {
    ask: 'A client’s contract requires $1 million of general liability per occurrence. Your certificate of insurance shows $500,000. What should you do?',
    replies: [
      'Change the number on the certificate yourself',
      'Sign the contract and hope nothing happens',
      'Ask your agent to raise the limit, or ask the client to accept less',
      'Send last year’s certificate instead',
    ],
    right: 2,
    why: 'Only your agent or insurer can change coverage. Altering a certificate is fraud.',
  },
  {
    ask: 'A covered claim is $9,000. The deductible is $2,500 and the limit is $1 million. How much does the insurer pay?',
    replies: ['$9,000', '$2,500', '$11,500', '$6,500'],
    right: 3,
    why: 'The insurer pays the loss minus the deductible, up to the limit: $9,000 − $2,500 = $6,500.',
  },
  {
    ask: 'A new employee starts work on a Monday. Which deadline is correct under federal rules?',
    replies: [
      'Give her a Form W-2 within 3 business days',
      'File a state new-hire report within a year',
      'File Form 941 on her first day',
      'Complete Section 2 of her Form I-9 within 3 business days of her start',
    ],
    right: 3,
    why: 'The employer examines her documents and completes I-9 Section 2 within three business days. W-2s are due by January 31; new-hire reports within 20 days.',
  },
  {
    ask: 'A founder’s startup costs are $300. She charges $40 a sale, and each sale costs her $15. How many sales cover the startup costs?',
    replies: ['8', '20', '12', '30'],
    right: 2,
    why: 'Contribution = $40 − $15 = $25 a sale. $300 ÷ $25 = 12 sales.',
  },
];
