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
];
