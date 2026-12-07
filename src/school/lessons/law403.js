// LAW 403 — Family, Wills & Estates. Professor Gideon Vanterpool, the Deed
// Room in the Chancery at Gavelrock (stations: the demonstration table, the
// signing table; Rosalind the notary; the bundle of sticks). Marriage, divorce
// and dividing property; children, custody and support; wills and intestacy;
// trusts, probate and planning ahead. American law, as it is today: family law
// and probate are STATE law, so every lesson says where states differ and the
// Uniform Probate Code is used only as a common pattern. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law403-1',
    title: 'Marriage, divorce and dividing property',
    minutes: 14,
    goals: [
      'Say what makes a valid marriage and how a divorce ends it',
      'Sort property into marital and separate, and say how states divide it',
      'Explain what spousal support is for and what a prenup does',
    ],
    steps: [
      {
        say: 'Welcome to LAW 403. I’m Professor Vanterpool. Family law is mostly state law, so “check your state” is my most common advice. First, marriage.',
        board: {
          title: 'LAW 403 · Lesson 1: Marriage and Divorce',
          lines: [
            'Marriage: a legal status, made by license and ceremony',
            'Divorce: a court ends it',
            'Property: marital or separate?',
            'Support: spousal support, or alimony',
          ],
        },
      },
      { say: 'Marriage is both a promise and a legal status. It changes who inherits, who may decide medical care, who owes whom support and how property is held.' },
      { say: 'To marry, people need capacity: old enough, of sound mind, not already married and not close kin. States also want a license and a ceremony.' },
      { say: 'A handful of states recognize common-law marriage, with no license, if a couple agrees to be married and lives as spouses. Cohabiting isn’t enough.' },
      { say: 'Now the end. Every state allows no-fault divorce: neither spouse must prove the other did wrong. After a residency period, a court ends the marriage.' },
      {
        say: 'A divorce decree usually settles four things. Some, like custody, wait for next lesson. Property and support are today’s.',
        board: {
          title: 'What a divorce settles',
          lines: [
            '1. The marriage itself: ended',
            '2. Property: who gets what, and who owes what',
            '3. Spousal support: if any, how much, how long',
            '4. Children: custody and support (next lesson)',
          ],
        },
      },
      { say: 'Property first. The big sorting question is what is marital and what is separate. Separate property stays with its owner. Marital property is divided.' },
      {
        say: 'In general, what either spouse earns or buys during the marriage is marital. What one had before, or receives as a gift or inheritance, is separate.',
        board: {
          title: 'Marital vs separate',
          lines: [
            'Marital: earned or bought during the marriage',
            '  (wages, a home bought together, retirement savings built)',
            'Separate: owned before; gifts to one; inheritances',
            'Mixing them (commingling) can turn separate into marital',
          ],
        },
      },
      { say: 'Say Priya inherits $50,000 and keeps it in her own account. It stays separate. Poured into a joint account, it may become marital.' },
      {
        check: {
          ask: 'Marco owned a car before marrying. He kept it in his name and paid its upkeep only from savings he had before the wedding. Is it likely marital?',
          replies: ['Yes — everything in a marriage is shared', 'Yes — he drove it daily', 'No — premarital and kept separate, so it is likely his separate property', 'It cannot be classified'],
          right: 2,
          why: 'Property owned before marriage and kept separate generally stays separate. Mixing funds or putting the other spouse on the title could change that, but nothing here did.',
        },
      },
      {
        say: 'Then the split. Nine states, like California and Arizona, use community property: generally half and half. Most others use equitable distribution.',
        board: {
          title: 'Dividing marital property',
          lines: [
            'Community property states (nine): generally 50 / 50',
            'Equitable distribution (the rest): fair, not always equal',
            'Factors: length of marriage, each side’s income and needs,',
            '  contributions (including homemaking), who has the children',
          ],
        },
      },
      { say: 'Equitable means fair, not necessarily equal. A judge looks at the whole picture: a ten-year and a two-year marriage can end very differently.' },
      { say: 'Spousal support, once called alimony, is money one spouse pays the other. Courts weigh the marriage’s length, incomes, need and ability to pay.' },
      { say: 'Some support is for a set time, to let someone retrain. After a long marriage it may last longer. Rules and amounts vary a great deal by state.' },
      { say: 'A prenuptial agreement, signed before the wedding, sets property and support in a divorce. Courts enforce one signed freely, with full disclosure.' },
      {
        check: {
          ask: 'After a short marriage, both spouses work and earn about the same. Is long-term spousal support likely?',
          replies: ['Yes — support always lasts for life', 'Probably not — the marriage was short and neither needs support', 'Yes — in every state support is automatic', 'No — a court cannot order support at all'],
          right: 1,
          why: 'Courts look at length, need and ability to pay. A short marriage between two earners rarely produces long-term support. Judges decide by facts, and states differ.',
        },
      },
      {
        lab: {
          title: 'Sorting the estate on the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has labeled the couple’s papers. You sort what is marital and what is separate.',
          steps: [
            {
              do: 'Read the house deed',
              ask: 'A home bought during the marriage, with wages from both spouses, in both names. Marital or separate?',
              replies: ['Marital — bought during the marriage with earnings', 'Separate — it has a deed', 'Whoever lives there'],
              right: 0,
              why: 'Purchased during the marriage with marital earnings, it is marital. Even a deed in one name would not change that in most states.',
            },
            {
              do: 'Read the inheritance letter',
              ask: 'Priya’s aunt left her $50,000 in her own name. Priya kept it in a separate account. Marital or separate?',
              replies: ['Marital — she is married', 'Separate — an inheritance kept apart', 'Half and half'],
              right: 1,
              why: 'An inheritance to one spouse is separate property, especially when it is kept apart. Mixing it into joint funds would put that at risk.',
            },
            {
              do: 'Ask Rosalind about a prenuptial agreement',
              see: 'Rosalind taps a paper. “A prenup is a contract signed before the wedding. It says how property and support go if the marriage ends. A judge may still refuse terms that are unfair or hidden.”',
            },
            {
              do: 'Read the retirement statement',
              ask: 'His 401(k) grew by $80,000 from his paychecks during the marriage. Marital or separate?',
              replies: ['Separate — it is in his name', 'Marital — built during the marriage, though a special order may split it', 'Neither'],
              right: 1,
              why: 'Savings built from wages during the marriage are marital, whoever’s name is on the account. Splitting a retirement plan usually takes a special court order.',
            },
          ],
          record: 'In your own words: why does it matter whether property is separate or marital?',
          after: 'Sorting comes first, dividing second. A good lawyer, or paralegal, begins every divorce with that list.',
        },
      },
      {
        solve: {
          title: 'Splitting the marital estate',
          prompt: 'In a community property state: a $300,000 house bought during the marriage, his $10,000 car from before it, her $50,000 inheritance, and $80,000 in retirement savings built during the marriage. How much does each spouse get from the marital estate, split 50 / 50?',
          answer: 190000,
          unit: 'dollars',
          hints: [
            'Add only the marital items. The car and the inheritance are separate and stay with their owners.',
            '$300,000 + $80,000 = $380,000. Half of that goes to each spouse.',
          ],
          solution: 'Marital: the house ($300,000) and the retirement savings ($80,000) = $380,000. The car and the inheritance are separate. Half of $380,000 is $190,000 each.',
          after: 'Real cases get messier: debts, mortgages and growth in value. Sorting the pieces first is the same each time.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend is divorcing and says, “She gets half of everything, right?” What do you tell him?',
          look: ['state', 'marital', 'separate', 'equitable', 'community'],
          model: 'It depends on the state and the property. Marital property, earned during the marriage, is divided: generally half and half in community property states, fairly (not always equally) in the rest. Separate property, like a premarital asset or an inheritance, usually stays with its owner.',
        },
      },
    ],
    recap: [
      'A valid marriage needs capacity and, in most states, a license and ceremony. Every state allows no-fault divorce.',
      'Marital property, earned or bought during the marriage, is divided. Separate property, owned before or by gift or inheritance, usually is not.',
      'Community property states generally split marital property half and half; the rest divide it fairly, not always equally. Support depends on need.',
    ],
    words: [
      { term: 'no-fault divorce', means: 'a divorce granted without proving that either spouse did wrong' },
      { term: 'marital property', means: 'property earned or acquired during the marriage, subject to division' },
      { term: 'separate property', means: 'property owned before marriage, or received as a gift or inheritance' },
      { term: 'commingling', means: 'mixing separate and marital funds so they are hard to tell apart' },
      { term: 'community property', means: 'a system that generally splits marital property half and half' },
      { term: 'equitable distribution', means: 'a system that divides marital property fairly, not always equally' },
      { term: 'spousal support', means: 'money one spouse pays the other after divorce; also called alimony' },
      { term: 'prenuptial agreement', means: 'a contract signed before marriage about property and support' },
    ],
    homework: {
      deed: 'Look up your state’s rules for dividing property in divorce',
      how: 'Find your state’s court self-help site. Write down whether it uses community property or equitable distribution, and how it treats gifts and inheritances. Three lines. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law403-2',
    title: 'Children: custody, support and best interests',
    minutes: 14,
    goals: [
      'Tell legal custody from physical custody',
      'Apply the best-interests-of-the-child standard to a case',
      'Explain how child support is figured and why parents cannot waive it',
    ],
    steps: [
      {
        say: 'Last time we divided property. Children are not property. The law asks what is best for the child, not what is fair to the parents.',
        board: {
          title: 'LAW 403 · Lesson 2: Children',
          lines: [
            'Who is a legal parent?',
            'Custody: legal and physical',
            'The best interests of the child',
            'Child support',
          ],
        },
      },
      { say: 'First, who is a legal parent? A birth mother is, and so, presumptively, is her spouse. An unmarried father can sign an acknowledgment of paternity.' },
      { say: 'Where it is disputed, DNA testing settles it. Legal parenthood brings rights, such as custody, and duties, such as support.' },
      {
        say: 'Custody has two parts, and people mix them up.',
        board: {
          title: 'Two kinds of custody',
          lines: [
            'Legal custody: the right to make big decisions',
            '  (schooling, medical care, religion)',
            'Physical custody: where the child lives',
            'Each can be sole or joint',
          ],
        },
      },
      { say: 'Parents may share legal custody while the child lives mostly with one. The other parent’s schedule is called parenting time or visitation.' },
      { say: 'Courts prefer that parents agree. Most plans are settled by agreement or mediation. If they can’t, a judge decides under one standard.' },
      {
        say: 'That standard is the best interests of the child. It is a list of factors, not a formula, and states word it a little differently.',
        board: {
          title: 'Best interests: typical factors',
          lines: [
            'The child’s needs, age and ties to home and school',
            'Each parent’s ability to care and provide',
            'Stability, and each parent’s history of caregiving',
            'Any abuse or violence in the home; the child’s own wishes',
            'Willingness to support the child’s bond with the other parent',
          ],
        },
      },
      { say: 'Notice what is not on it: which parent earns more, or who is the nicer person. Money matters for support, not for who gets the child.' },
      {
        check: {
          ask: 'At a custody hearing, a parent argues, “I should win because I make twice as much money.” How should the court treat that?',
          replies: ['It decides the case', 'It is the first factor', 'It is not the test — the question is the child’s best interests, and support covers money', 'It is forbidden to mention'],
          right: 2,
          why: 'The standard is the child’s best interests, with factors like stability, care and safety. Income matters for what a parent can provide, but it does not decide custody. Support evens out money.',
        },
      },
      { say: 'A judge may hear from the child, usually in private, and may appoint a guardian ad litem, someone who looks into the child’s interests and reports.' },
      { say: 'Two practical rules. A custody order can be changed if things change a lot. Moving far away usually needs the other parent’s consent or a court’s.' },
      { say: 'Which state’s court decides? The uniform UCCJEA law says the child’s home state: where the child lived with a parent for six months before the case.' },
      {
        say: 'Now money. Both parents owe a duty to support their child, whether or not they were married or have custody. Support is set by state formula.',
        board: {
          title: 'Child support',
          lines: [
            'Most states: the income shares model',
            '  combine both parents’ incomes, find the basic cost of a child',
            '  from the state’s table; each pays a share by income',
            'Add-ons: health insurance, child care, extra needs',
            'It belongs to the child: parents cannot waive it',
          ],
        },
      },
      { say: 'The parent with less parenting time usually pays support to the other. The court can adjust the formula’s number if it would be unjust.' },
      {
        check: {
          ask: 'At divorce, two parents agree in writing that neither will ever pay child support. Will a court simply approve that?',
          replies: ['Yes — parents may agree to anything', 'Yes, if it is notarized', 'No — support is the child’s right, so the court will not be bound by a waiver', 'Only if both earn the same'],
          right: 2,
          why: 'Child support belongs to the child, so parents can’t bargain it away. The court can set support by the state guidelines and change it later when circumstances change.',
        },
      },
      {
        lab: {
          title: 'The custody file on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A custody file is open. Read each page and weigh it as a judge would, by the child’s best interests.',
          steps: [
            {
              do: 'Read the child’s record',
              ask: 'Ellie, 8, has always lived in one home and gone to one school. Parent A would keep her there; Parent B plans a move two states away. What favors A?',
              replies: ['Stability and ties to home and school', 'Higher income', 'Which parent filed first'],
              right: 0,
              why: 'A child’s settled home, school and friends weigh heavily. Moving the child far away is a big change, and courts look at whether it serves the child.',
            },
            {
              do: 'Read the safety report',
              ask: 'The file shows that Parent B was found to have been violent with Parent A in front of Ellie. How does a court treat that?',
              replies: ['It is a major factor that can limit B’s custody or require supervision', 'It is ignored as unrelated', 'It only affects spousal support'],
              right: 0,
              why: 'Courts treat abuse and violence in the home as serious, often decisive factors. They can restrict custody or order supervised visits to protect the child.',
            },
            {
              do: 'Ask Rosalind what a notary can do here',
              see: 'Rosalind shakes her head. “I can witness a parent’s signature on an affidavit or a parenting plan. I cannot make it binding on the court. A judge must still approve a plan as being in the child’s best interests.”',
            },
            {
              do: 'Read the support worksheet',
              ask: 'Parent A earns $6,000 a month and Parent B $4,000. In an income-shares state, whose share of the child’s basic cost is larger?',
              replies: ['Parent A’s, in proportion to income', 'Equal', 'Parent B’s, because they live apart'],
              right: 0,
              why: 'Income shares assigns the cost in proportion to income. A earns 60% of the combined income, so A’s share is 60%. B’s is 40%.',
            },
          ],
          record: 'In your own words: why do judges ask “what is best for the child” and not “what is fair to the parents”?',
          after: 'Best interests, then support by formula. That is the shape of nearly every custody order.',
        },
      },
      {
        solve: {
          title: 'The support share',
          prompt: 'A state’s table says the basic support for one child at these incomes is $1,500 a month. Parent A earns $6,000 a month and Parent B $4,000. In an income-shares state, how much of the $1,500 is Parent A’s share?',
          answer: 900,
          unit: 'dollars a month',
          hints: [
            'Find A’s share of the combined income: $6,000 out of $10,000 total.',
            'A’s share is 60%. Take 60% of the $1,500.',
          ],
          solution: 'Combined income is $6,000 + $4,000 = $10,000. A earns 60% of it. A’s share of $1,500 is 0.60 × $1,500 = $900 a month. B’s is $600. (The $1,500 is a made-up table amount; real tables vary by state.)',
          after: 'If the child lives with B, B is treated as spending B’s share directly, so A pays A’s $900 to B.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what is the difference between legal custody and physical custody?',
          example: 'Legal custody is the right to make big decisions about the child. Physical custody is where the child lives.',
        },
      },
    ],
    recap: [
      'Legal custody is the right to decide big matters; physical custody is where the child lives. Either can be sole or joint.',
      'Judges decide disputed custody by the child’s best interests: needs, stability, care, safety and the child’s wishes. Money isn’t the test.',
      'Child support is set by state guidelines, most often income shares. It is the child’s right, so parents can’t waive it, and it can be modified.',
    ],
    words: [
      { term: 'legal custody', means: 'the right to make major decisions about a child’s schooling, health and upbringing' },
      { term: 'physical custody', means: 'where the child lives and who has daily care' },
      { term: 'best interests of the child', means: 'the standard courts use to decide custody' },
      { term: 'guardian ad litem', means: 'a person a court appoints to look into what is best for a child' },
      { term: 'acknowledgment of paternity', means: 'a signed form by which an unmarried father is legally recognized' },
      { term: 'UCCJEA', means: 'the uniform law that says which state’s court decides custody, usually the child’s home state' },
      { term: 'income shares', means: 'a method that splits the child’s basic cost between parents in proportion to income' },
      { term: 'modification', means: 'a later change to a custody or support order after circumstances change' },
    ],
    homework: {
      deed: 'Read a real state parenting-plan form and note five choices it asks for',
      how: 'Search “[your state] parenting plan form” on a court website. List five decisions it asks the parents to make, such as holidays, school and transport. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law403-3',
    title: 'Wills, and what happens without one',
    minutes: 14,
    goals: [
      'Say what makes a will valid and how one is revoked',
      'Say who inherits when someone dies without a will',
      'Divide an estate by intestacy, including per stirpes',
    ],
    steps: [
      {
        say: 'Now a hard subject, and an important one: what happens to your things when you die. A will lets you decide. Without one, the state decides for you.',
        board: {
          title: 'LAW 403 · Lesson 3: Wills',
          lines: [
            'A will: your written plan, effective at death',
            'Valid will: capacity, intent, formalities',
            'Revoking and changing a will',
            'No will: intestacy',
          ],
        },
      },
      { say: 'A will is a document, effective only at death, that says who gets your property and who will handle your estate. You can change it until you die.' },
      { say: 'The person who makes it is the testator. A person who inherits by will is a beneficiary. The one named to carry out the will is the executor.' },
      {
        say: 'Courts ask three questions before they honor a will. They also look for fraud or pressure on the testator.',
        board: {
          title: 'A valid will',
          lines: [
            'Capacity: an adult who understands what he owns,',
            '  who his family is, and what the will does',
            'Intent: he meant this paper to be his will',
            'Formalities: in writing, signed, with two witnesses',
            'Also: no fraud, duress or undue influence',
          ],
        },
      },
      { say: 'Formalities matter, because the one who could clear up a doubt is gone. A typical rule: written, signed by the testator, witnessed by two people.' },
      { say: 'Most states allow a notarized self-proving affidavit, so witnesses needn’t come to court later. Some accept a handwritten, signed holographic will.' },
      { say: 'Rules differ. Missing a formality can sink a will, so a person should check state law. That’s why Rosalind’s stamp and a lawyer both help.' },
      {
        check: {
          ask: 'Sam types a will at home and signs it; no one witnesses. His state requires two witnesses and bars holographic wills. Is it likely valid?',
          replies: ['Yes — his signature is enough', 'Yes — typed wills are always valid', 'No — it lacks the required witnesses, so a court may refuse it', 'Yes, if he later notarizes it'],
          right: 2,
          why: 'Formalities are strict. Without the required witnesses, a court may refuse the whole will, and his property then passes by intestacy. A notary’s stamp alone can’t fix that.',
        },
      },
      { say: 'A will can be revoked by a new will, by a signed statement of revocation, or by a physical act like burning or tearing it, meant to revoke.' },
      { say: 'To change a small part, a person can sign a codicil, an amendment with the same formalities. Many people just write a new will.' },
      { say: 'There are limits. In many states a spouse can claim an elective share, a set portion, instead of the will’s gift. A child can usually be disinherited.' },
      {
        say: 'Suppose there is no will. That is intestacy, and state statutes say who gets the property. The patterns are similar everywhere; the details differ.',
        board: {
          title: 'Intestacy: the usual order',
          lines: [
            'Spouse and descendants (children, grandchildren) first',
            'If none: parents, then brothers and sisters and their children',
            'Then more distant relatives',
            'If no relative at all: the state (escheat)',
            'Unmarried partners and friends get nothing by default',
          ],
        },
      },
      { say: 'How a spouse’s share is split with children varies by state. In many, the spouse takes all if every child is also the spouse’s.' },
      {
        say: 'When a child has died, their children take that child’s share. Per stirpes means “by the branch”: each branch of the family gets an equal start.',
        board: {
          title: 'Per stirpes: by the branch',
          lines: [
            'Estate: $300,000 · no spouse · 3 children',
            'One child has died, leaving 2 children',
            'Each living child: $100,000',
            'The dead child’s branch: $100,000, split by her 2 children',
            '  = $50,000 each',
          ],
        },
      },
      {
        check: {
          ask: 'Dana dies with no will, no spouse, and no children. Her parents are both alive. Who inherits in most states?',
          replies: ['The state', 'Her friends', 'Her cousins', 'Her parents'],
          right: 3,
          why: 'When there is no spouse or descendant, parents usually come next. Friends and partners get nothing by default, which is one reason to write a will.',
        },
      },
      {
        lab: {
          title: 'Rosalind witnesses a will',
          at: 1,
          intro: 'Come to the signing table. A will is waiting for signatures. Rosalind will notarize it, but you must say whether it is done right.',
          steps: [
            {
              do: 'Read the first will',
              ask: 'Kai signs his will in front of two adult friends, who watch and sign as witnesses. The will gives everything to his sister. Valid in the usual way?',
              replies: ['Yes — signed, witnessed and with intent', 'No — a lawyer must be present', 'No — a will may not name a sister'],
              right: 0,
              why: 'Signed by the testator, witnessed by two adults who watched him sign, with capacity and intent: the standard formalities are met. A lawyer is not required.',
            },
            {
              do: 'Read the second will',
              ask: 'Mina, in the early stages of dementia and confused about her family and property, signs a will. What problem might this raise?',
              replies: ['Capacity — she may not have understood what she was doing', 'Nothing — a signature is enough', 'Witness count only'],
              right: 0,
              why: 'A testator must have capacity: understand her property, her family and the will. A person with dementia can sign during a clear stretch, but a doubt invites a challenge.',
            },
            {
              do: 'Ask Rosalind what notarizing adds',
              see: 'Rosalind presses the stamp. “I notarize the sworn statement of Kai and his witnesses. That makes a will self-proving, so the court needs no witnesses. I don’t judge whether it is a good will, or advise on it.”',
            },
            {
              do: 'Read the third will',
              ask: 'Kai later signs a new will before two witnesses, “I revoke all earlier wills,” leaving all to his cousin. What happens to the first will?',
              replies: ['It still controls', 'It is revoked by the new will', 'Both are valid and split the estate'],
              right: 1,
              why: 'A later valid will that revokes the earlier one replaces it. The cousin takes. People should destroy old copies and keep one current will.',
            },
          ],
          record: 'In your own words: why are the formalities of a will so strict?',
          after: 'Capacity, intent, formalities. A will that skips one can fall, and the state’s plan takes over.',
        },
      },
      {
        solve: {
          title: 'No will, three children',
          prompt: 'Lou dies with no will and no spouse. His estate is $300,000. He had three children. One, Ann, died earlier, leaving two children. By per stirpes, how much does each of Ann’s children get?',
          answer: 50000,
          unit: 'dollars',
          hints: [
            'With no spouse, the estate goes to the descendants. Divide it into three branches, one for each child of Lou.',
            'Ann’s branch gets one third, $100,000. Her two children split that equally.',
          ],
          solution: 'Three branches, one per child: $300,000 ÷ 3 = $100,000 a branch. Ann’s branch is split between her two children: $100,000 ÷ 2 = $50,000 each.',
          after: 'Other states use per capita at each generation, which splits some family trees differently. Check your state’s intestacy statute.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend, 24 and single, says he doesn’t need a will since he doesn’t own much. What do you say?',
          look: ['intestacy', 'state', 'decide', 'parents', 'executor'],
          model: 'Without a will, state law decides who inherits, usually his parents or other relatives, so a partner or friend gets nothing by default. A short will can also name an executor. It costs little and is worth writing.',
        },
      },
    ],
    recap: [
      'A valid will needs capacity, intent and the formalities: usually in writing, signed, with two witnesses. A self-proving affidavit helps in court.',
      'A will is revoked by a new will or statement, or by a physical act with intent. In many states a spouse may claim an elective share.',
      'Without a will, intestacy passes property to a spouse and descendants, then parents and siblings. Per stirpes divides by family branch.',
    ],
    words: [
      { term: 'testator', means: 'a person who makes a will' },
      { term: 'executor', means: 'the person named in a will to carry it out; also called a personal representative' },
      { term: 'holographic will', means: 'a handwritten, signed will that some states accept without witnesses' },
      { term: 'self-proving affidavit', means: 'a sworn statement of the witnesses, notarized, that lets a court accept the will without them' },
      { term: 'codicil', means: 'a signed amendment to an existing will' },
      { term: 'intestacy', means: 'the law that decides who inherits when there is no valid will' },
      { term: 'per stirpes', means: 'dividing an estate by family branch, so a dead child’s children share that child’s portion' },
      { term: 'elective share', means: 'a portion a surviving spouse may claim in place of what the will gives' },
    ],
    homework: {
      deed: 'Draft who gets what and who would handle it, on one page',
      how: 'Write a one-page plan for your own things: who you would want to inherit, who should carry it out, and who would care for any dependents. Then look up your state’s will rules. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law403-4',
    title: 'Trusts, probate and planning ahead',
    minutes: 14,
    goals: [
      'Tell a trust from a will and name the roles in a trust',
      'Say what probate does and which assets skip it',
      'List the parts of a basic estate plan',
    ],
    steps: [
      {
        say: 'Last time, wills. Today, the rest of planning ahead: trusts, the court process called probate, and the simple documents that spare a family trouble.',
        board: {
          title: 'LAW 403 · Lesson 4: Planning Ahead',
          lines: [
            'Trusts: property held by a trustee for others',
            'Probate: the court process after a death',
            'Assets that skip probate',
            'A basic plan: will, powers of attorney, directives',
          ],
        },
      },
      {
        say: 'A trust is an arrangement where one person holds property for another’s benefit. It has three roles, and the same person may hold more than one.',
        board: {
          title: 'The three roles of a trust',
          lines: [
            'Settlor (or grantor): creates it and puts property in',
            'Trustee: holds the property and manages it',
            'Beneficiary: gets the benefit',
            'The trustee is a fiduciary, bound by care and loyalty',
          ],
        },
      },
      { say: 'The key idea: legal title is in the trustee’s name, but the property is held for the beneficiary. The trustee must follow the trust’s terms.' },
      {
        say: 'Two big kinds: revocable and irrevocable. A revocable living trust can be changed or ended by the settlor, who often serves as trustee while alive.',
        board: {
          title: 'Revocable vs irrevocable',
          lines: [
            'Revocable (living) trust: the settlor can change or end it',
            '  assets in it skip probate at death',
            'Irrevocable trust: generally cannot be changed',
            '  used for tax and asset planning, special-needs support',
            'A will alone does not avoid probate',
          ],
        },
      },
      { say: 'A trust can also manage property for a child until an age the settlor picks, or for a person with disabilities without losing needs-based benefits.' },
      {
        check: {
          ask: 'Ruth creates a revocable living trust and moves her house into it, naming herself trustee and her daughter beneficiary at death. Which is true?',
          replies: ['She cannot change it', 'The house likely avoids probate, and she can still change the trust', 'The trust avoids all taxes', 'She is no longer in control'],
          right: 1,
          why: 'Because it is revocable, Ruth keeps control and can change it. The house is titled in the trust, so at her death it passes under the trust without probate. It does not erase taxes.',
        },
      },
      { say: 'Now probate: the court-supervised process of settling an estate after a death. It proves the will and sees that debts are paid before heirs are.' },
      {
        say: 'Roughly, here is what happens. The details and the time it takes vary by state and by how simple the estate is.',
        board: {
          title: 'Probate, step by step',
          lines: [
            '1. File the will; the court validates it',
            '2. Appoint the executor (or an administrator, if no will)',
            '3. Inventory the assets; notify creditors',
            '4. Pay debts, taxes and expenses',
            '5. Distribute what is left to the beneficiaries or heirs',
          ],
        },
      },
      { say: 'Probate is public and can be slow and costly. Many states have a simple procedure for small estates, so a family can skip much of it.' },
      { say: 'A lot of property never goes through probate. It passes outside the will by its own rules, so many wills control less than people think.' },
      {
        say: 'What skips probate is anything that passes by its own terms to a named person.',
        board: {
          title: 'Nonprobate assets',
          lines: [
            'Life insurance and retirement accounts: beneficiary designation',
            'Joint tenancy with right of survivorship: the survivor owns it',
            'Payable-on-death and transfer-on-death accounts',
            'Assets titled in a living trust',
            'These follow their own forms, not the will',
          ],
        },
      },
      {
        check: {
          ask: 'Omar’s will leaves everything to his brother. His life insurance names his wife as beneficiary. Who gets the insurance money?',
          replies: ['His brother, since the will says everything', 'His wife, as the named beneficiary', 'It is split equally', 'The state'],
          right: 1,
          why: 'Insurance passes by beneficiary designation, not by the will. That is why people should check beneficiary forms whenever life changes, like a marriage or divorce.',
        },
      },
      {
        say: 'A basic plan has more than a will. Two documents plan for being alive but unable to decide: a power of attorney and a health care directive.',
        board: {
          title: 'A basic estate plan',
          lines: [
            'Will: who gets what, who is executor, who is guardian for kids',
            'Durable power of attorney: someone to handle money if you can’t',
            'Health care directive: your wishes, and a medical agent',
            'Beneficiary forms kept current',
            'Maybe a trust, for larger or more complicated estates',
          ],
        },
      },
      { say: 'For parents, the most important line in a will may be the guardian: who would raise a minor child if both parents died. Without one, a court chooses.' },
      {
        lab: {
          title: 'Whose asset is it?',
          at: 1,
          intro: 'Come to the signing table. Rosalind has set out an estate’s papers. Decide what goes through probate and what passes outside it.',
          steps: [
            {
              do: 'Read the deed to the house',
              ask: 'A house in the deceased’s name alone, no trust and no co-owner. Probate or not?',
              replies: ['Probate — it passes under the will, through the court', 'Skips probate — real estate always does', 'It belongs to the bank'],
              right: 0,
              why: 'Property in one person’s name with no beneficiary form goes through probate and passes by the will or intestacy. Joint ownership or a trust would change that.',
            },
            {
              do: 'Read the bank letter',
              ask: 'A joint account with a sibling, with right of survivorship. At death, the sibling:',
              replies: ['Owns it by survivorship, outside the will', 'Needs the will’s permission', 'Splits it with the state'],
              right: 0,
              why: 'With survivorship, the survivor takes the account at the other’s death. It passes outside the will and skips probate.',
            },
            {
              do: 'Ask Rosalind about a health care directive',
              see: 'Rosalind lays out a form. “In many states this one needs a notary or two witnesses; check yours. It names who speaks for you if you cannot, and what care you want. It works while you are alive, unlike a will.”',
            },
            {
              do: 'Read the insurance policy',
              ask: 'A $100,000 life insurance policy naming a spouse. Probate or not?',
              replies: ['Probate — all assets are', 'Not probate — the beneficiary form controls', 'Only if over $50,000'],
              right: 1,
              why: 'Life insurance goes to the named beneficiary directly. It skips probate and the will.',
            },
          ],
          record: 'In your own words: why can a will control less property than a person thinks?',
          after: 'Know how each asset is titled and who is named on each form. That one list shows what a will can reach.',
        },
      },
      {
        solve: {
          title: 'What goes through probate?',
          prompt: 'Jo’s assets: a house in her sole name ($300,000); a joint account with her sister, with survivorship ($50,000); life insurance naming her husband ($100,000); a brokerage account in her sole name with no beneficiary ($40,000). How much is the probate estate?',
          answer: 340000,
          unit: 'dollars',
          hints: [
            'Probate covers only assets in her sole name with no beneficiary or survivor. Check each one.',
            'The house and the brokerage account are sole-name; the joint account and the insurance pass outside the will.',
          ],
          solution: 'The house ($300,000) and the brokerage account ($40,000) are in her sole name, so they go through probate: $340,000. The joint account and the insurance pass directly to the sister and the husband.',
          after: 'Her will governs only that $340,000, even if it says “everything.” Forms and titles control the rest.',
        },
      },
      {
        code: {
          title: 'A letter to a friend',
          kind: 'write',
          prompt: 'Your friend Tess, 30, has a house and a new baby but no will. In three to five sentences, tell her what a will does and one other document she should consider.',
          starter: 'Tess, you probably do not need anything yet.',
          tests: [
            { name: 'Says who gets her property', uses: 'property|inherit|gets|assets', flags: 'i' },
            { name: 'Mentions naming a guardian for the baby', uses: 'guardian|raise|care for', flags: 'i' },
            { name: 'Mentions an executor or someone to handle things', uses: 'executor|personal representative|handle|carry out', flags: 'i' },
            { name: 'Mentions another document', uses: 'power of attorney|directive|health care|trust|beneficiary', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 130 words', words: [35, 130] },
          ],
          hints: [
            'Say what the will lets her do: choose who gets her house and savings, who carries it out, and who raises the baby.',
            'Then add one more document: a power of attorney, a health care directive, or current beneficiary forms.',
          ],
          solution: 'Tess, a will lets you choose who gets your house and savings, and who will carry it out as your executor. For you it matters most because you can name a guardian to raise your baby; without one, a court decides. You should also consider a durable power of attorney and a health care directive, so someone you trust can act if you are ever unable to. A lawyer or a state form can help.',
          review: 'A good answer says what a will does (who gets property, an executor, a guardian) and adds one more document: power of attorney, health care directive, or checking beneficiary forms. Bonus for noting state rules.',
          after: 'That is the advice a good friend, or a good paralegal, gives. It is short, specific and kind.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “My will says everything goes to my kids, so my life insurance will too.” What do you tell him?',
          look: ['beneficiary', 'insurance', 'form', 'will', 'probate'],
          model: 'Life insurance goes to whoever is named on the beneficiary form, not under the will. If the form names his ex-wife, she may get it. He should check and update the beneficiary forms on insurance and retirement accounts.',
        },
      },
    ],
    recap: [
      'A trust has a settlor, a trustee and a beneficiary. A revocable living trust can be changed, and assets titled in it skip probate.',
      'Probate is the court process of proving a will, paying debts and distributing what is left. Insurance, survivorship and TOD assets skip it.',
      'A basic plan is a will (executor, guardian), a power of attorney, a health care directive and beneficiary forms kept current.',
    ],
    words: [
      { term: 'trust', means: 'an arrangement in which a trustee holds property for a beneficiary' },
      { term: 'settlor', means: 'the person who creates a trust and puts property in it; also called a grantor' },
      { term: 'trustee', means: 'the person or firm that holds and manages a trust’s property as a fiduciary' },
      { term: 'revocable living trust', means: 'a trust the settlor can change or end during life' },
      { term: 'probate', means: 'the court process of validating a will, paying debts and distributing property' },
      { term: 'nonprobate asset', means: 'property that passes by its own form or title, outside the will' },
      { term: 'power of attorney', means: 'a document naming someone to handle money or affairs for you' },
      { term: 'health care directive', means: 'a document stating your medical wishes and naming someone to speak for you' },
    ],
    homework: {
      deed: 'List your assets and check who is named on each form',
      how: 'Write down your accounts, any insurance and retirement plans, and who is named beneficiary on each. Note anything with no named person. Then look up your state’s free will form. 20 minutes.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law403-5',
    title: 'Practice: tracing and splitting a real marital estate',
    minutes: 13,
    goals: [
      'Value each asset at its equity and count the debts against it',
      'Trace separate money through a commingled account',
      'Work out an equal split and the equalizing payment that makes it',
    ],
    steps: [
      {
        say: 'Unit one taught the rules. Unit two is practice on messy facts. Today: a real-looking divorce estate, with a mortgage, debts and mixed money.',
        board: {
          title: 'LAW 403 · Lesson 5: The balance sheet',
          lines: [
            '1. List every asset and every debt',
            '2. Label each: marital or separate',
            '3. Value each at net equity, as of a set date',
            '4. Total the marital column, then divide',
          ],
        },
      },
      { say: 'Lawyers and paralegals do this on a spreadsheet: one row an item, columns for value, debt, net, and whose. Courts call it a marital balance sheet.' },
      { say: 'Value means net equity, not the price paid. A house worth $400,000 with a $160,000 mortgage puts $240,000 of equity on the sheet.' },
      { say: 'States pick different dates to value things: the day of separation, the day of filing, or the day of trial. Check your state, and use one date.' },
      {
        say: 'Debts are divided too. A car loan or a credit card run up for the family during the marriage is usually a marital debt.',
        board: {
          title: 'The Lees: a worked example',
          lines: [
            'House $400,000, mortgage $160,000: equity $240,000',
            'Joint savings $30,000 · his 401(k), marital part $70,000',
            'Car loan $20,000 · credit card $10,000 (both marital)',
            'Her $25,000 inheritance, kept apart: separate',
          ],
        },
      },
      { say: 'Watch the order. Marital assets: $240,000 + $30,000 + $70,000 = $340,000. Minus marital debts of $30,000 leaves a net marital estate of $310,000.' },
      {
        solve: {
          title: 'The Lees’ equal shares',
          prompt: 'The Lees live in a community property state. Their net marital estate is $340,000 of marital assets less $30,000 of marital debts. Her $25,000 inheritance is separate. How many dollars is each spouse’s equal share of the marital estate?',
          answer: 155000,
          unit: 'dollars',
          hints: [
            'Leave the inheritance out entirely. It is separate property.',
            '$340,000 − $30,000 = $310,000. Half of that is each share.',
          ],
          solution: 'Net marital estate: $340,000 − $30,000 = $310,000. Half each: $155,000. The $25,000 inheritance stays with her, on top of her share.',
        },
      },
      { say: 'Now the hard part: who takes what. Families rarely sell everything. One spouse keeps the house, and the other is paid the difference.' },
      { say: 'A judge cares that the shares come out right, not that each spouse gets half of every single item. Watch how the payment closes the gap.' },
      {
        solve: {
          title: 'The equalizing payment',
          prompt: 'From the Lees’ $310,000 net marital estate, she keeps the house ($240,000 of equity). He keeps the savings ($30,000) and the 401(k) ($70,000) and takes on both debts ($30,000). How many dollars must she pay him so each ends with $155,000?',
          answer: 85000,
          unit: 'dollars',
          hints: [
            'Add up his side: $30,000 + $70,000 − $30,000.',
            'His side is $70,000. He should have $155,000. The gap is the payment.',
          ],
          solution: 'His side: $30,000 + $70,000 − $30,000 = $70,000. He is owed $155,000, so she pays $155,000 − $70,000 = $85,000. Her side: $240,000 − $85,000 = $155,000. Both columns now match.',
          after: 'That last line is the check: both sides must come out equal. If they don’t, something was counted twice or left out.',
        },
      },
      {
        say: 'Next, tracing. Money mixed into a joint account may lose its separate label. But if records show where it went, it can often be traced back out.',
        board: {
          title: 'Tracing separate money',
          lines: [
            'Find the deposit: where did the separate money go?',
            'Follow the statements, month by month',
            'Traceable to an asset still here? Often still separate',
            'No records, all mixed and spent? Often treated as marital',
            'The spouse claiming “separate” must prove it',
          ],
        },
      },
      {
        check: {
          ask: 'Ana put a $40,000 inheritance in a joint account, then a month later used exactly $40,000 from it as the down payment on a house. What helps her most?',
          replies: ['Saying it was hers', 'Bank statements tracing the money into the house', 'The house being in both names', 'Nothing can help her'],
          right: 1,
          why: 'The spouse claiming separate property must prove it, and statements are the proof. How much credit a court gives a traced down payment depends on state law and title.',
        },
      },
      {
        say: 'Four slips show up again and again. Catch them in your own sheet before anyone else does.',
        board: {
          title: 'Four common slips',
          lines: [
            'Using the price paid instead of today’s net equity',
            'Leaving out debts, or a retirement account',
            'Thinking the name on the title decides the label',
            'Two different valuation dates on one sheet',
          ],
        },
      },
      {
        check: {
          ask: 'A sheet lists the house at $310,000, “what we paid in 2015.” It is worth $420,000 now, with a $150,000 mortgage. What figure belongs there?',
          replies: ['$310,000', '$420,000', '$270,000 of net equity, at the state’s valuation date', '$160,000'],
          right: 2,
          why: 'The sheet uses value now (as of the chosen date) minus what is owed: $420,000 − $150,000 = $270,000. The purchase price matters only for tracing and taxes.',
        },
      },
      { say: 'Check your work the way a judge will. Does every item appear once? Does every row have a label?' },
      { say: 'And do the two sides of the split add back to the total? If both columns match, you can hand the sheet to the lawyer with confidence.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would turn a box of a couple’s statements into a fair split, step by step.',
          look: ['list', 'marital', 'separate', 'equity', 'debts', 'equal'],
          model: 'List every asset and debt. Label each marital or separate, tracing any separate money with statements. Value each at net equity on one date. Total the marital column less marital debts, divide by the state’s rule, and use an equalizing payment so both sides come out right.',
        },
      },
    ],
    recap: [
      'A marital balance sheet lists every asset and debt, labels each, and values it at net equity as of one date.',
      'Marital debts are divided as well as assets. Net marital estate = marital assets − marital debts.',
      'An equalizing payment lets one spouse keep a house while both shares still come out equal.',
      'Separate money in a mixed account can often be traced back out — with statements. The spouse claiming it must prove it.',
    ],
    words: [
      { term: 'marital balance sheet', means: 'a table of every asset and debt, labeled and valued, used to divide an estate' },
      { term: 'net equity', means: 'what an asset is worth minus what is still owed on it' },
      { term: 'valuation date', means: 'the date a state uses to put a value on marital property' },
      { term: 'tracing', means: 'following separate money through accounts to show where it went' },
      { term: 'equalizing payment', means: 'money one spouse pays the other so their shares of the estate come out right' },
      { term: 'marital debt', means: 'a debt taken on during the marriage, usually for the family, divided at divorce' },
    ],
    homework: {
      deed: 'Build a sample marital balance sheet in a spreadsheet',
      how: '1. Open a free spreadsheet (Google Sheets or similar). 2. Make columns: item, value, debt, net, marital or separate. 3. Enter the Lees’ items from class plus two you invent. 4. Add formulas for the net and the marital total. 5. Add a row that checks both sides of the split are equal. Save it. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law403-6',
    title: 'Practice: schedules, overnights and support numbers',
    minutes: 13,
    goals: [
      'Count a parenting schedule’s overnights and turn them into a percentage',
      'Work an income-shares support figure with add-ons',
      'Spot when support can and cannot be changed',
    ],
    steps: [
      {
        say: 'Last time was property. Today we practice the two numbers that matter most in a custody case: overnights, and the support figure.',
        board: {
          title: 'LAW 403 · Lesson 6: The numbers',
          lines: [
            'Overnights: how many nights a year with each parent',
            'Income shares: each parent’s part of the child’s cost',
            'Add-ons: child care, health insurance, extra needs',
            'Changing support: a court order, not a handshake',
          ],
        },
      },
      { say: 'Many state formulas count overnights, not hours. A parent with many overnights may pay less, since he already feeds and houses the child.' },
      { say: 'So a paralegal counts them exactly. A guess of “about a third” can move a support figure by hundreds of dollars a month.' },
      {
        say: 'Common schedules have names. Learn them; you will see them on every parenting plan.',
        board: {
          title: 'Common schedules (each over 14 days)',
          lines: [
            'Alternating weeks: 7 and 7',
            '2-2-5-5: Mon–Tue, Wed–Thu, Fri–Sun, then swap: 7 and 7',
            'Every other weekend (Fri, Sat nights): 2 and 12',
            'Every other weekend + one midweek night a week: 4 and 10',
          ],
        },
      },
      { say: 'To count a year, count one cycle and multiply. Every other weekend, Friday and Saturday nights, is 2 nights in 14 days: 26 cycles, 52 nights a year.' },
      {
        solve: {
          title: 'Dad’s share of the overnights',
          prompt: 'Dad has every other weekend (Friday and Saturday nights) plus every Wednesday night, all year. In a 365-night year, what percent of the overnights are his? Round to one decimal place.',
          answer: 28.5,
          tolerance: 0.15,
          unit: 'percent',
          hints: [
            'Weekends: 2 nights every 14 days, 26 times a year. Wednesdays: 52 a year.',
            '52 + 52 = 104 nights. Divide by 365 and multiply by 100.',
          ],
          solution: 'Weekends: 26 × 2 = 52. Wednesdays: 52. Total 104. 104 ÷ 365 = 0.2849, about 28.5%.',
          after: 'In some states a share like that crosses a shared-parenting line and lowers support. The thresholds differ: check your state’s guidelines.',
        },
      },
      {
        say: 'Now support, by the income shares model most states use. A worked example, with a made-up table figure.',
        board: {
          title: 'Income shares: the Parks',
          lines: [
            'Mom $3,000 a month, Dad $5,000: combined $8,000',
            'Shares: Mom 37.5%, Dad 62.5%',
            'State table, one child at $8,000: say $1,200 a month',
            'Add child care $400: total $1,600',
            'The child lives mostly with Mom, so Dad pays his share',
          ],
        },
      },
      {
        solve: {
          title: 'Dad’s support payment',
          prompt: 'In the Parks’ example: combined need is the $1,200 table figure plus $400 of child care. Dad earns $5,000 of the $8,000 combined income. How many dollars a month is his share?',
          answer: 1000,
          unit: 'dollars a month',
          accept: ['1,000'],
          hints: [
            'His share is $5,000 ÷ $8,000 = 62.5%.',
            'Total need is $1,600. Take 62.5% of it.',
          ],
          solution: 'Dad’s share: 5,000 ÷ 8,000 = 62.5%. Need: $1,200 + $400 = $1,600. 0.625 × $1,600 = $1,000 a month. Mom’s $600 share is spent directly on the child in her home.',
        },
      },
      { say: 'Notice what happened to Mom’s $600 share. She is not paid it; she spends it on the child directly, at home. That is the idea behind the model.' },
      { say: 'States differ on details: some use gross income, some net; some count a new spouse’s income, most don’t. Always use your state’s worksheet and table.' },
      {
        check: {
          ask: 'A parent works part time on purpose to lower support, though he could earn much more. What may a court do?',
          replies: ['Nothing — income is income', 'Impute income: figure support on what he could earn', 'Jail him at once', 'Lower support further'],
          right: 1,
          why: 'Courts can impute income to a parent who is voluntarily unemployed or underemployed, and set support on what he could reasonably earn.',
        },
      },
      {
        say: 'Support can change, but only by a court order, and usually only on a substantial change in circumstances.',
        board: {
          title: 'Changing support',
          lines: [
            'A big change: job loss, a large raise, new needs',
            'File a motion to modify — a handshake changes nothing',
            'Past-due support cannot be cut retroactively (federal law)',
            'Changes usually reach back only to the filing date',
          ],
        },
      },
      { say: 'That federal rule is called the Bradley Amendment. A parent who lost his job in March and files in June still owes the full amount for April and May.' },
      {
        check: {
          ask: 'Two parents agree by text that Dad may pay half support while he is out of work. He never files anything. Later Mom sues for the rest. Likely result?',
          replies: ['The text changed the order', 'Dad owes the full amount as ordered; past-due support can’t be cut back', 'Mom loses because she agreed', 'The court splits the difference'],
          right: 1,
          why: 'Only a court can change a support order, and past-due installments cannot be reduced retroactively. He should have filed a motion to modify when the job ended.',
        },
      },
      { say: 'Check your own numbers: do the two shares add to 100 percent, did you include every add-on, and does the parenting time match the plan itself?' },
      { say: 'Next time we leave the family court for the probate court, and read a will for the trouble hiding in it.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three steps of an income-shares figure in your own words, and one reason a judge might move away from the number.',
          example: '1. Add incomes, find each share. 2. Look up the table and add child care. 3. The payer pays his share. A judge may deviate if…',
        },
      },
    ],
    recap: [
      'Count overnights over one cycle, multiply out to a year, and divide by 365. Many formulas turn on that share.',
      'Income shares: combine incomes, find each parent’s percentage, apply it to the table figure plus add-ons.',
      'A court can impute income to a parent who earns less on purpose.',
      'Only a court order changes support, usually back only to the filing date. Past-due support can’t be cut retroactively.',
    ],
    words: [
      { term: 'overnights', means: 'the nights a child spends with each parent, counted for support and schedules' },
      { term: 'parenting schedule', means: 'the calendar of when a child is with each parent' },
      { term: 'imputed income', means: 'income a court assigns to a parent who could earn more but chooses not to' },
      { term: 'motion to modify', means: 'a request asking the court to change an existing order' },
      { term: 'arrears', means: 'support that was due and not paid' },
      { term: 'Bradley Amendment', means: 'the federal rule that past-due child support cannot be reduced retroactively' },
    ],
    homework: {
      deed: 'Work your state’s child support worksheet for a made-up family',
      how: '1. Find your state’s official child support guidelines or calculator (search “[state] child support calculator”). 2. Invent two parents’ incomes and a schedule. 3. Run the numbers, then change the overnights and run them again. 4. Write two lines on what changed and why. Save it. 30 minutes. Use made-up figures only.',
      link: 'https://www.acf.hhs.gov/css',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law403-7',
    title: 'Practice: reading a will for trouble',
    minutes: 14,
    goals: [
      'Check a will’s signing against a list of formalities',
      'Spot lapse, ademption and a gift to an ex-spouse',
      'Work a spouse’s elective share against what the will gave',
    ],
    steps: [
      {
        say: 'Lesson three taught what makes a will valid. Now we read one the way a probate paralegal does: line by line, looking for what will go wrong.',
        board: {
          title: 'LAW 403 · Lesson 7: Reading a will',
          lines: [
            '1. Was it signed and witnessed as the state requires?',
            '2. Is every person named still alive, and still married?',
            '3. Does the estate still own each thing given?',
            '4. Is anyone left out who the law protects?',
          ],
        },
      },
      { say: 'Start at the end of the will. Look for the signature, the date, the witnesses’ signatures, and often a self-proving affidavit with a notary’s seal.' },
      { say: 'A self-proving affidavit is a sworn statement by the witnesses, made before a notary. Usually the witnesses then need not testify later.' },
      {
        say: 'Here is the checklist I keep beside every will I read. Most states follow this pattern; the details are your state’s.',
        board: {
          title: 'The signing checklist',
          lines: [
            'Signed by the will-maker (or for him, at his direction)',
            'Dated, with every page present and in order',
            'Two witnesses who watched, and signed themselves',
            'Witnesses who take nothing under the will',
            'A self-proving affidavit, notarized',
          ],
        },
      },
      { say: 'A missing page or an interested witness is not always fatal. Many states forgive small slips. But each one is a fight in court you would rather avoid.' },
      {
        say: 'Next, the people. A gift to someone who died before the will-maker usually fails. Lawyers call that a lapse.',
        board: {
          title: 'Gifts that fail or change',
          lines: [
            'Lapse: the beneficiary died first, so the gift fails',
            'Anti-lapse: for close kin, it passes to their children',
            'Ademption: a specific item no longer owned; gift fails',
            'Divorce: most states cancel gifts to the ex-spouse',
          ],
        },
      },
      { say: 'Anti-lapse statutes save many gifts. If the will gave to a child or grandchild who died first, most states pass it to that person’s descendants.' },
      { say: 'Ademption: “my 2019 Honda to Leo.” If she sold the Honda before death, Leo usually gets nothing in its place. Specific gifts follow the thing.' },
      { say: 'A general gift is different. “$5,000 to Leo” is paid from the estate’s money, so it cannot adeem. It can only shrink if the estate runs short.' },
      {
        check: {
          ask: 'Rita’s will gives “my diamond ring to my niece Jo.” Rita sold the ring two years before she died. What does Jo likely get?',
          replies: ['The ring’s value in cash', 'Nothing — the gift adeemed when the ring was sold', 'The whole estate', 'Another ring of the same kind'],
          right: 1,
          why: 'A specific gift of an item the estate no longer owns is adeemed by extinction in most states: it simply fails. Some states soften this in narrow cases, so check yours.',
        },
      },
      {
        say: 'Last, the people the law protects even against the will. A surviving spouse can usually claim an elective share instead of what the will gives.',
        board: {
          title: 'Who the law protects',
          lines: [
            'Spouse: an elective share, often about one-third',
            '  (states differ; the UPC uses a sliding scale)',
            'Community property states: half the community already',
            'A child born after the will may take a share',
            'Children in general may be left out on purpose',
          ],
        },
      },
      {
        solve: {
          title: 'The spouse elects',
          prompt: 'Grace dies leaving a $600,000 probate estate. Her will leaves her husband $60,000 and the rest to a charity. Her state gives a surviving spouse an elective share of one-third of the estate. How many MORE dollars does he receive if he elects?',
          answer: 140000,
          unit: 'dollars',
          hints: [
            'One-third of $600,000 is his elective share.',
            '$200,000 − $60,000 = the extra he gains by electing.',
          ],
          solution: 'Elective share: $600,000 ÷ 3 = $200,000. The will gave $60,000. Electing gains $200,000 − $60,000 = $140,000, which comes out of what would have gone to the charity.',
          after: 'Real elective shares often reach assets outside probate too. Many states count an “augmented estate”. Check your state’s statute.',
        },
      },
      { say: 'Why? A spouse helped build the estate, and a will cannot simply cut that partner out. Children, though, generally can be left out.' },
      { say: 'Now try it yourself on a real-looking will. Read every gift, then check it against what the file says happened afterward.' },
      {
        lab: {
          title: 'Reading the Hale will at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Arthur Hale’s will is laid open, with his death certificate and a file of notes. Read it the way I showed you.',
          steps: [
            {
              do: 'Read the signature page',
              see: 'Arthur’s signature, dated 2019, two witnesses’ signatures, and a self-proving affidavit with a notary’s seal and stamp.',
            },
            {
              do: 'Read gift one',
              ask: '“My boat to my friend Sal.” The file says Sal died in 2022, before Arthur. Sal was not a relative. What happens to the gift?',
              replies: ['It lapses and falls into the residue', 'It goes to Sal’s children by anti-lapse', 'It goes to the state'],
              right: 0,
              why: 'Sal died first, so the gift lapses. Most anti-lapse statutes cover only relatives, so it falls into the residue — the “everything else” clause.',
            },
            {
              do: 'Read gift two',
              ask: '“$20,000 to my daughter Nell.” Nell died in 2023, leaving a son, Theo. Under a typical anti-lapse statute, who takes?',
              replies: ['No one — it lapses', 'Theo, Nell’s son', 'Arthur’s other children'],
              right: 1,
              why: 'Nell was Arthur’s descendant, so a typical anti-lapse statute passes her gift to her own descendants: Theo. A will can say otherwise, and this one did not.',
            },
            {
              do: 'Read the residue clause',
              ask: '“The rest to my wife, June.” The file shows Arthur and June divorced in 2024. In most states, what happens to that gift?',
              replies: ['June still takes it', 'It is revoked by the divorce and passes as if June had died first', 'The will is wholly void'],
              right: 1,
              why: 'Most states, following the UPC, revoke gifts to a former spouse on divorce. The rest of the will stands, read as if the ex-spouse had died first.',
            },
          ],
          record: 'In your own words: why does a paralegal check every name in a will against what happened after it was signed?',
          after: 'Three gifts, three different outcomes. That is why a will should be reviewed after every death, divorce or sale in the family.',
        },
      },
      {
        check: {
          ask: 'A will made in 2015 leaves “everything to my husband, Ray.” They divorced in 2021 and she never changed it. In most states, does Ray inherit?',
          replies: ['Yes — the will names him', 'No — divorce revokes gifts to a former spouse in most states', 'Only half', 'Only if he remarried'],
          right: 1,
          why: 'Most states revoke will gifts to an ex-spouse automatically on divorce. Beneficiary forms on some accounts may not follow the same rule — another reason to update them.',
        },
      },
      { say: 'One caution on that answer. Federal law governs many employer retirement plans, and there the plan’s beneficiary form can beat a state’s divorce rule.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A client’s mother left a will. Explain the four questions you would ask while reading it.',
          look: ['witnesses', 'alive', 'owned', 'spouse', 'lapse'],
          model: 'Was it signed and witnessed as the state requires, ideally with a self-proving affidavit? Is everyone named still alive and still married to her — or does a gift lapse or fail by divorce? Does the estate still own each item given, or has a gift adeemed? And is anyone protected, like a spouse with an elective share?',
        },
      },
    ],
    recap: [
      'Read a will for four things: proper signing, people still living and married, things still owned, and people the law protects.',
      'A gift to someone who died first lapses, unless an anti-lapse statute passes it to a relative’s descendants.',
      'A specific gift of something no longer owned adeems. Divorce cancels gifts to the ex-spouse in most states.',
      'A surviving spouse can often take an elective share instead of what the will gives. The size depends on the state.',
    ],
    words: [
      { term: 'self-proving affidavit', means: 'a sworn, notarized statement by the witnesses, attached to a will, so they need not testify later' },
      { term: 'lapse', means: 'the failure of a gift because the beneficiary died before the will-maker' },
      { term: 'anti-lapse statute', means: 'a law passing a lapsed gift to a relative’s descendants' },
      { term: 'ademption', means: 'the failure of a gift of a specific item the estate no longer owns' },
      { term: 'residue', means: 'everything left in an estate after the specific and general gifts; the “rest”' },
      { term: 'elective share', means: 'the part of an estate a surviving spouse may claim instead of what the will gives' },
    ],
    homework: {
      deed: 'Read a published sample will and mark its four checkpoints',
      how: '1. Find a sample will on a state bar or court self-help site (a few states, such as California and Michigan, publish a statutory will form). 2. Print or open it. 3. Mark where it is signed and witnessed, its specific gifts, its residue clause, and any clause about a beneficiary who dies first. 4. Write one line on each. 25 minutes.',
      link: 'https://www.uniformlaws.org/acts/catalog/current',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law403-8',
    title: 'Practice: the probate estate and who takes it',
    minutes: 13,
    goals: [
      'Separate probate from nonprobate assets and net out the debts',
      'Divide an estate per stirpes and per capita at each generation',
      'Catch the mistakes people make in estate math',
    ],
    steps: [
      {
        say: 'Our last practice lesson ties the unit together. Before anyone takes a share, you must know how big the probate estate really is.',
        board: {
          title: 'LAW 403 · Lesson 8: The estate, in order',
          lines: [
            '1. Pull out nonprobate assets: they pass on their own',
            '2. Total what is left in the person’s name alone',
            '3. Subtract debts, funeral and administration costs',
            '4. Divide the net by the will, or by intestacy',
          ],
        },
      },
      { say: 'Life insurance, payable-on-death accounts, retirement plans with a named beneficiary and survivorship property all skip probate.' },
      {
        say: 'You met those in lesson four. Here is the sorting in one table, as a probate paralegal sets it up.',
        board: {
          title: 'Sort first, then add',
          lines: [
            'Nonprobate: insurance, POD and TOD, retirement plans,',
            '  joint with survivorship, trust assets',
            'Probate: in the person’s name alone, no beneficiary',
            'Off the top of probate: debts, funeral, costs, taxes',
          ],
        },
      },
      { say: 'What is left — a house in one name, a car, a checking account with no named beneficiary — is the probate estate. Debts are paid from it first.' },
      {
        solve: {
          title: 'The net probate estate',
          prompt: 'At death Hal owned, in his name alone, a $500,000 house and a $40,000 checking account. A $200,000 life policy names his wife; a $30,000 savings account is payable on death to his son. Debts were $25,000, the funeral $10,000 and court and lawyer costs $15,000. How many dollars is the net probate estate?',
          answer: 490000,
          unit: 'dollars',
          hints: [
            'Leave out the insurance and the payable-on-death account. They pass outside probate.',
            '$500,000 + $40,000 = $540,000. Then subtract $25,000 + $10,000 + $15,000.',
          ],
          solution: 'Probate assets: $500,000 + $40,000 = $540,000. Costs and debts: $25,000 + $10,000 + $15,000 = $50,000. Net probate estate: $540,000 − $50,000 = $490,000.',
          after: 'The wife still gets the $200,000 policy and the son the $30,000 — outside the will, and outside this number.',
        },
      },
      { say: 'If there is a spouse, the spouse comes first. In many states a spouse takes it all when every child is the couple’s own. Check your state.' },
      {
        say: 'Now dividing among descendants when some children have died. There are two common methods, and they can give different answers.',
        board: {
          title: 'One family, two methods',
          lines: [
            'Children: Ada (alive), Ben (died: 2 kids), Cal (died: 1 kid)',
            'Per stirpes: split at the children: thirds',
            '  Ada 1/3 · Ben’s kids 1/6 each · Cal’s kid 1/3',
            'Per capita at each generation (UPC): Ada 1/3,',
            '  then pool the rest: each grandchild 2/9',
          ],
        },
      },
      { say: 'Per stirpes follows each branch. Per capita at each generation treats cousins equally. A will can choose either one.' },
      { say: 'Without a will, the state’s statute decides. Many states, and the Uniform Probate Code, use per capita at each generation. Others use per stirpes.' },
      {
        solve: {
          title: 'Per capita at each generation',
          prompt: 'The family on the board, a $900,000 net estate, no spouse, no will, in a state that uses per capita at each generation. Ada takes one-third. The other two-thirds are pooled and split equally among the three grandchildren. How many dollars does each grandchild get?',
          answer: 200000,
          unit: 'dollars',
          hints: [
            'Ada: $900,000 ÷ 3 = $300,000. That leaves $600,000.',
            '$600,000 split equally among three grandchildren.',
          ],
          solution: 'Ada: $300,000. Pool: $900,000 − $300,000 = $600,000. Three grandchildren: $600,000 ÷ 3 = $200,000 each. (Per stirpes, Ben’s two would get $150,000 each and Cal’s one $300,000.)',
        },
      },
      {
        check: {
          ask: 'Under per stirpes in the board’s family, why does Cal’s only child get more than each of Ben’s children?',
          replies: ['Because she is older', 'Because each branch takes a third, and Ben’s third is split two ways', 'Because Cal died first', 'Because the court favored her'],
          right: 1,
          why: 'Per stirpes divides at the children’s level, one share a branch. Cal’s branch has one child, Ben’s has two, so Ben’s third is halved.',
        },
      },
      {
        say: 'Mistakes in estate math cost families real money and trust. Here are the ones I see most.',
        board: {
          title: 'Common estate-math slips',
          lines: [
            'Dividing life insurance or POD money under the will',
            'Dividing before paying debts and costs',
            'Forgetting the spouse’s share comes first',
            'Using per stirpes where the state uses another method',
          ],
        },
      },
      {
        check: {
          ask: 'A worksheet splits a $300,000 estate among three children, then pays $60,000 of debts out of one child’s share. What went wrong?',
          replies: ['Nothing — that is the method', 'Debts must be paid from the estate before it is divided', 'Children never share estates', 'Debts are forgiven at death'],
          right: 1,
          why: 'Debts and costs come off the top. The $240,000 net is what gets divided: $80,000 each. Charging one child alone shortchanges that child.',
        },
      },
      { say: 'Fix that worksheet and the numbers are simple: $300,000 less $60,000 is $240,000, and each child takes $80,000.' },
      { say: 'Check your estate math the same way each time: list what passed outside, show the net, and make the shares add back to the net exactly.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw the board’s family tree in your notebook and write each person’s fraction under both methods.',
          example: 'Ada 1/3 | 1/3. Ben’s kids 1/6 each | 2/9 each. Cal’s kid 1/3 | 2/9.',
        },
      },
      { say: 'Next unit: how this work is done on the job — a divorce intake, a parenting plan, a will signing and a probate case.' },
    ],
    recap: [
      'Pull out nonprobate assets first. They pass by their own form, outside the will and outside the estate’s math.',
      'Subtract debts, funeral and administration costs before dividing anything.',
      'Per stirpes splits by branch; per capita at each generation treats cousins equally. The will or the state chooses.',
      'Every estate sheet should add back to the net exactly. If it doesn’t, something was missed.',
    ],
    words: [
      { term: 'probate estate', means: 'the property that passes through the court, under a will or by intestacy' },
      { term: 'payable-on-death account', means: 'a bank account that goes straight to a named person at death (POD)' },
      { term: 'administration costs', means: 'court fees, lawyer and appraiser fees and other costs of settling an estate' },
      { term: 'per capita at each generation', means: 'a method that pools shares so each person in a generation takes equally' },
      { term: 'branch', means: 'one child of the deceased and all of that child’s descendants' },
    ],
    homework: {
      deed: 'Work two estate divisions on paper for a made-up family',
      how: '1. Draw a family tree of your own invention: four children, two of whom died leaving children. 2. Pick a net estate. 3. Work each person’s share per stirpes and per capita at each generation. 4. Check both sets add back to the estate. 5. Look up which method your state uses. Save the page. 30 minutes.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law403-9',
    title: 'On the job: the divorce intake',
    minutes: 14,
    goals: [
      'Run a divorce intake: conflict check, facts, documents and safety',
      'Stay inside a paralegal’s role and keep the client’s secrets',
      'Write a clear request for the client’s financial documents',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is done for pay. Today you are a paralegal at a small family law firm, and a new client is on the phone.',
        board: {
          title: 'LAW 403 · Lesson 9: The intake',
          lines: [
            'The case: Dana Ruiz wants a divorce from Marcus Ruiz',
            'Married 11 years · two children, 6 and 9',
            'She says: “He handles all the money. I don’t know much.”',
            'Your job: intake, for the lawyer to review',
          ],
        },
      },
      { say: 'First, before she tells you anything private: the conflict check. Search the firm’s records for both names, Dana and Marcus Ruiz.' },
      { say: 'If the firm ever represented Marcus, it may not be able to take Dana’s case. A lawyer owes loyalty to clients and must keep their secrets.' },
      {
        say: 'Second, safety. Every good intake asks, gently and privately, whether anyone in the home has been hurt or threatened.',
        board: {
          title: 'Safety comes first',
          lines: [
            'Ask privately: “Do you feel safe at home?”',
            'If not: the lawyer can seek a protective order',
            'National Domestic Violence Hotline: 1-800-799-7233',
            '  or text START to 88788 · in danger now: call 911',
            'Abuse can make mediation the wrong choice',
          ],
        },
      },
      { say: 'If the answer is yes, you don’t judge or investigate. You tell the lawyer at once, give the hotline, and note it carefully in the file.' },
      {
        check: {
          ask: 'During intake Dana says Marcus shoved her last week and she is afraid to go home. What should you do first?',
          replies: ['Finish the money questions, then mention it', 'Tell her she should press charges', 'Make sure she is safe now, give her the hotline and 911, and tell the lawyer at once', 'Call Marcus to hear his side'],
          right: 2,
          why: 'Safety before paperwork. Give her the hotline and 911 if she is in danger, and bring the lawyer in at once. The lawyer, not you, advises on a protective order.',
        },
      },
      {
        say: 'Third, the facts and the papers. Every state requires both spouses to disclose their finances, usually on a sworn form.',
        board: {
          title: 'The document list',
          lines: [
            'Tax returns, last three years · recent pay stubs',
            'Bank, credit card and retirement statements',
            'Mortgage, deeds, car titles and loan papers',
            'Insurance policies · any prenup',
            'Children: school, health, and a daily-care calendar',
          ],
        },
      },
      { say: 'The form has many names: a financial affidavit, a financial statement, a declaration of disclosure. It is signed under penalty of perjury.' },
      { say: 'Dana says Marcus handles the money. That is common. The lawyer can get his records later through discovery. Today, gather what she can reach legally.' },
      { say: 'Remind her of a hard rule: don’t hide, move or spend down money to win. Courts punish it, and some states freeze big transfers once a case is filed.' },
      {
        say: 'Fourth, your limits. A paralegal gathers, organizes and explains the process. Only a lawyer gives legal advice.',
        board: {
          title: 'Inside the paralegal’s role',
          lines: [
            'Yes: forms, documents, deadlines, scheduling',
            'Yes: explaining what a step in the process is',
            'No: “You’ll get the house,” “You should settle”',
            'No: setting fees, or taking the case',
            'Always: keep her secrets; never contact Marcus',
          ],
        },
      },
      {
        check: {
          ask: 'Dana asks, “Will I get to keep the house?” What is the right answer from a paralegal?',
          replies: ['“Yes, mothers always get the house.”', '“That depends on many things. I’ll make sure the attorney answers that with you.”', '“No, you will have to sell it.”', '“Look it up online.”'],
          right: 1,
          why: 'Predicting an outcome is legal advice, which only a lawyer may give. A paralegal can say it depends, and put the question in front of the attorney.',
        },
      },
      { say: 'Fifth, the handoff: a one-page intake summary for the lawyer, and a written list for the client of what to bring.' },
      { say: 'Put it in writing because clients under stress forget most of what was said on a phone call. An email they can reread is kinder.' },
      {
        code: {
          title: 'The document request email',
          kind: 'write',
          prompt: 'Write an email to Dana Ruiz listing the financial documents to gather, saying when to send them, and reminding her the firm keeps them confidential. Do not give legal advice.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Asks for tax returns', uses: 'tax return', flags: 'i' },
            { name: 'Asks for bank or account statements', uses: '(bank|account|retirement) statements?', flags: 'i' },
            { name: 'Gives a date or deadline', uses: '(by|before) (monday|tuesday|wednesday|thursday|friday|\\w+ \\d|the \\d|next)', flags: 'i' },
            { name: 'Says the documents are kept confidential', uses: 'confidential|private', flags: 'i' },
            { name: 'Does not predict the outcome', lacks: 'you will (get|keep|win)', flags: 'i' },
          ],
          hints: [
            'Open with a line of thanks, then give the list as short items: tax returns, pay stubs, statements, the mortgage.',
            'Close with a date (“by Friday, May 8”), a line that the firm keeps them confidential, and who to call with questions.',
          ],
          solution: 'Dear Ms. Ruiz,\n\nThank you for speaking with me today. To help the attorney prepare, please gather what you can of the following: your last three years of tax returns, your recent pay stubs, bank and retirement statements for the past twelve months, credit card statements, the mortgage statement and deed, car titles and loan papers, and any insurance policies.\n\nIf you cannot reach some of these, that is fine; just tell us which ones. Please send what you have by Friday, May 8, through the secure upload link I sent.\n\nEverything you share is kept confidential within the firm. If you have questions, call me at the office.\n\nBest regards,\nJordan Lee, Paralegal',
          review: 'Does it list the key financial documents, give a clear date, promise confidentiality, and stay away from predicting results or advising?',
          after: 'Clear list, a date, and no promises about the outcome. That is the email a supervising attorney is glad to see.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five parts of a divorce intake in your own words, in the order you would do them.',
          example: '1. Conflict check. 2. Safety. 3. Facts and documents. 4. Stay in my role. 5. Summary and a written list.',
        },
      },
    ],
    recap: [
      'A divorce intake starts with a conflict check on both spouses’ names, then a private, gentle safety question.',
      'If someone is in danger: 911, the National Domestic Violence Hotline (1-800-799-7233), and the lawyer at once.',
      'Both spouses must disclose their finances on a sworn form. Hiding or draining money is punished.',
      'A paralegal gathers, organizes and explains the process; only a lawyer predicts outcomes or advises.',
    ],
    words: [
      { term: 'intake', means: 'the first interview and paperwork when a new client contacts a firm' },
      { term: 'conflict check', means: 'a search of the firm’s records to be sure it can take a new client' },
      { term: 'financial affidavit', means: 'a sworn form listing a spouse’s income, expenses, assets and debts' },
      { term: 'protective order', means: 'a court order forbidding someone from contacting or harming another person' },
      { term: 'discovery', means: 'the formal ways each side gets information and documents from the other' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or doing a lawyer’s work without a license' },
    ],
    homework: {
      deed: 'Read your state’s divorce financial disclosure form and list its parts',
      how: '1. Find your state court’s self-help page for divorce. 2. Open the financial disclosure or financial affidavit form. 3. List its main sections and three documents a person would need to fill it in. 4. Note whether it is signed under penalty of perjury. Save one page. 20 minutes.',
      link: 'https://www.thehotline.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law403-10',
    title: 'On the job: the parenting plan and mediation',
    minutes: 14,
    goals: [
      'Name the sections of a working parenting plan',
      'Explain what a family mediator does, and does not do',
      'Turn a schedule into overnights and explain it to a parent',
    ],
    steps: [
      {
        say: 'Most custody cases never reach a judge. Parents settle them in a parenting plan, often with a mediator’s help. Today you help draft one.',
        board: {
          title: 'LAW 403 · Lesson 10: The parenting plan',
          lines: [
            'The case: Okafor and Lin, separating, one son, Eli, 7',
            'They both want a lot of time with him',
            'They have agreed to try mediation',
            'Your job: a draft plan the lawyer can review',
          ],
        },
      },
      { say: 'Many courts require mediation before a custody trial. A mediator is a trained neutral person who helps parents reach their own agreement.' },
      { say: 'A mediator does not decide, and does not advise either parent. Each parent can still have a lawyer who reviews the deal before anyone signs.' },
      { say: 'Courts screen for domestic violence first. Where one parent fears the other, mediation may be skipped or held with the parents in separate rooms.' },
      {
        say: 'A good plan answers every question the parents would otherwise fight about later. Most state forms cover these sections.',
        board: {
          title: 'Sections of a parenting plan',
          lines: [
            'Decision-making: who decides school, health, religion',
            'The regular schedule, and the summer',
            'Holidays and birthdays: who, which years',
            'Exchanges: where, when, who drives',
            'Communication, moves, and how to settle disputes',
          ],
        },
      },
      { say: 'Holidays override the regular schedule. A common pattern: Thanksgiving with one parent in even years and the other in odd years.' },
      {
        say: 'Schedules for a seven-year-old usually keep him in one school week to week. You met their names and how to count them in lesson six.',
        board: {
          title: 'Choosing a regular schedule',
          lines: [
            'Both parents near school, both hands-on: 2-2-5-5 or weeks',
            'One parent far away: long summers, holidays, video calls',
            'Young children: shorter, more frequent stretches',
            'Whatever is chosen: count the overnights exactly',
          ],
        },
      },
      { say: 'Exchanges cause many fights. Plans name a place, often school or a public spot, and a time. Some judges order exchanges at a police station lobby.' },
      {
        check: {
          ask: 'In mediation, Mr. Lin asks the mediator, “Should I accept this schedule?” What should the mediator say?',
          replies: ['“Yes, take it.”', '“No, hold out for more.”', '“I can’t advise either of you. You may want your own lawyer to review it.”', '“The judge will decide that.”'],
          right: 2,
          why: 'A mediator is neutral and does not give either side legal advice. Each parent may have a lawyer review the agreement before signing.',
        },
      },
      {
        say: 'Communication is its own section now. Many courts suggest co-parenting apps that keep a dated record of every message, swap and expense.',
        board: {
          title: 'Words that keep a plan working',
          lines: [
            'Specific: “Fridays at 5:00 p.m. at Lincoln School”',
            'Not: “reasonable visitation as agreed”',
            'A move over, say, 50 miles: written notice 60 days ahead',
            'Disputes: talk, then mediation, then court',
          ],
        },
      },
      { say: 'Vague words like “reasonable” only work while parents get along. When they stop, a plan with exact times and places is what a court can enforce.' },
      {
        lab: {
          title: 'Building Eli’s holiday chart',
          at: 0,
          intro: 'Come to the demonstration table. The parents’ notes and a blank year calendar are here. Let’s build the holidays the way a draft plan does.',
          steps: [
            {
              do: 'Read the parents’ notes',
              see: 'Both want Thanksgiving and the winter break. Mom wants Eli on Mother’s Day; Dad on Father’s Day. Both live in the same school district.',
            },
            {
              do: 'Place Thanksgiving',
              ask: 'Both want Thanksgiving every year. Which is the usual fair solution?',
              replies: ['Alternate: Mom in even years, Dad in odd years', 'Always the parent who earns more', 'Let Eli decide each year at seven'],
              right: 0,
              why: 'Alternating by year is the most common pattern. It is predictable, and each parent can plan family gatherings years ahead.',
            },
            {
              do: 'Place the winter break',
              ask: 'The two-week winter break. Which is a common, workable split?',
              replies: ['Whoever asks first', 'Split it in half, and switch which half each year', 'No one gets it'],
              right: 1,
              why: 'Splitting the break in halves, with the halves trading each year, gives both parents Christmas Eve or Day in turn.',
            },
            {
              do: 'Write the exchange line',
              see: 'You write: “Exchanges at the end of school on Fridays; when school is closed, at 5:00 p.m. at the public library on Main Street.”',
            },
          ],
          record: 'Write one rule from your draft that would stop a fight before it starts.',
          after: 'Exact, alternating, and written down. The parents can argue over the draft now instead of over Eli later.',
        },
      },
      {
        solve: {
          title: 'Dad’s share of the year',
          prompt: 'The draft gives Dad 5 overnights in every 14-day cycle all year, plus 14 extra overnights in the summer. In a 365-night year, what percent of the overnights are Dad’s? Round to one decimal place.',
          answer: 39.5,
          tolerance: 0.15,
          unit: 'percent',
          hints: [
            'A year has 26 two-week cycles: 26 × 5 nights.',
            '130 + 14 = 144. Divide by 365.',
          ],
          solution: 'Regular: 26 × 5 = 130. Summer: 14 more. Total 144. 144 ÷ 365 = 0.3945, about 39.5%.',
          after: 'That number goes into the support worksheet. Check that it matches the calendar exactly; lawyers on the other side will.',
        },
      },
      {
        check: {
          ask: 'Why do lawyers press for exact times and places in a parenting plan instead of “reasonable visitation”?',
          replies: ['Exact words are shorter', 'A court can enforce exact terms when the parents stop agreeing', 'Judges forbid the word “reasonable”', 'Exact plans avoid child support'],
          right: 1,
          why: '“Reasonable” works only while parents cooperate. Specific terms give each parent, and a court, a clear rule to follow and enforce.',
        },
      },
      { say: 'Before the draft leaves your desk, check it against the calendar day by day. A plan that gives both parents the same night will be caught by someone.' },
      { say: 'Last, telling the client. You send the draft to the lawyer, and after the lawyer reviews it, a plain summary goes to Ms. Okafor.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a parent what a mediator is, and why the plan you drafted uses exact days and places.',
          look: ['neutral', 'agreement', 'advice', 'specific', 'enforce'],
          model: 'A mediator is a neutral person who helps both parents reach their own agreement. She doesn’t decide or give either of you legal advice. The plan names exact days, times and places so everyone knows the rule, and so a court can enforce it if you ever disagree.',
        },
      },
    ],
    recap: [
      'Most parenting plans are settled by agreement, often in mediation. A mediator is neutral, and decides and advises no one.',
      'A plan covers decisions, the regular schedule, holidays, exchanges, communication, moves and disputes.',
      'Exact days, times and places can be enforced. “Reasonable visitation” cannot, once parents disagree.',
      'Courts screen for domestic violence before mediation, and may skip it or keep the parents apart.',
    ],
    words: [
      { term: 'parenting plan', means: 'a written agreement or order setting custody, schedules and how parents decide things' },
      { term: 'mediation', means: 'a meeting where a neutral person helps both sides reach their own agreement' },
      { term: 'mediator', means: 'the neutral person who runs mediation; decides nothing and advises no one' },
      { term: 'exchange', means: 'the handoff of a child from one parent to the other' },
      { term: 'relocation', means: 'a parent’s move far enough to change the schedule; plans usually require notice' },
      { term: 'co-parenting app', means: 'a program that keeps a dated record of parents’ messages, schedules and costs' },
    ],
    homework: {
      deed: 'Fill in a sample parenting plan form for an invented family',
      how: '1. Download your state court’s parenting plan form (or a sample from a court self-help site). 2. Invent a family with one child. 3. Fill in the schedule, two holidays and an exchange rule with exact days, times and places. 4. Count the overnights for each parent. Save it. 40 minutes. Use made-up names only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law403-11',
    title: 'On the job: the will signing',
    minutes: 14,
    goals: [
      'Run a will signing step by step, with witnesses and a notary',
      'Spot the red flags of undue influence and lack of capacity',
      'Name the documents signed alongside a will in a basic plan',
    ],
    steps: [
      {
        say: 'Today the firm has a signing. A will is only as good as the ceremony that made it, so firms run it like a checklist.',
        board: {
          title: 'LAW 403 · Lesson 11: The signing',
          lines: [
            'The client: Ruth Abara, 81, a widow',
            'Signing today: will, power of attorney,',
            '  health care directive, HIPAA release',
            'Her son Dev drove her and wants to come in',
          ],
        },
      },
      { say: 'First question: who is the client? Ruth. Not Dev, though he made the calls and may be paying. The lawyer’s duties run to Ruth alone.' },
      { say: 'So Dev waits outside. If a beneficiary sits in the room while a will is signed, it hands anyone who contests it an argument of undue influence.' },
      {
        say: 'Undue influence means someone overpowered the person’s free will. Courts look for a pattern of signs, not one fact alone.',
        board: {
          title: 'Red flags of undue influence',
          lines: [
            'A helper isolates the person and controls access',
            'That helper set up the will and is in the room',
            'A sudden change that favors the helper',
            'The person is weak, dependent or confused',
          ],
        },
      },
      { say: 'Capacity is the other test, and the bar is low. She must understand she is making a will, roughly what she owns, and who her family is.' },
      { say: 'That is why the lawyer talks with Ruth alone first, in plain questions: what is this paper, what do you own, who are your children?' },
      {
        check: {
          ask: 'Ruth has mild memory trouble but says what she owns, names her three children, and explains why her daughter gets the house. Capacity?',
          replies: ['No — any memory trouble ends capacity', 'Likely yes — she knows the act, her property and her family', 'Only if a doctor signs too', 'No one over 80 has capacity'],
          right: 1,
          why: 'Testamentary capacity is a low bar. Understanding the act, her property and her family is enough, even with some memory loss. A careful lawyer notes what she said.',
        },
      },
      {
        say: 'Then the ceremony itself. Many firms follow the same order every time, so it can be described in court years later if needed.',
        board: {
          title: 'The signing, in order',
          lines: [
            'Everyone in one room, together, start to finish',
            'She says aloud: this is my will, I want you to witness',
            'She signs; two disinterested witnesses sign',
            'All swear the self-proving affidavit before a notary',
            'The original goes to safe storage; she gets a copy',
          ],
        },
      },
      { say: 'Disinterested means the witnesses take nothing under the will. Firms usually use staff: today you and a clerk witness, and Rosalind notarizes.' },
      {
        lab: {
          title: 'Ruth signs at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind is the notary today, and a clerk will witness with you. Watch each step, and answer as you go.',
          steps: [
            {
              do: 'Ask Rosalind who should be in the room',
              ask: 'Dev, Ruth’s son and a beneficiary, asks to sit beside her for support. What does the firm do?',
              replies: ['Let him sit next to her', 'Politely ask him to wait outside until the signing is done', 'Have him sign as a witness'],
              right: 1,
              why: 'A beneficiary in the room is a classic undue-influence flag, and a beneficiary as witness can cause trouble too. He waits outside, kindly.',
            },
            {
              do: 'Listen to Ruth’s declaration',
              see: 'Ruth says, “This is my will. I have read it and it says what I want. Will you please witness my signature?” You and the clerk say yes.',
            },
            {
              do: 'Watch the signatures',
              see: 'Ruth initials each page and signs the last. You and the clerk sign as witnesses, each watching the others sign. Nobody leaves the room.',
            },
            {
              do: 'Watch Rosalind notarize',
              ask: 'Rosalind checks IDs, gives the oath, and stamps the self-proving affidavit. What does her stamp vouch for?',
              replies: ['That the will is fair', 'Who signed, and that they swore the statement', 'That Ruth has capacity'],
              right: 1,
              why: 'A notary vouches for identity and the oath, not for what the paper says or whether it is wise. Capacity is for the lawyer to assess.',
            },
            {
              do: 'Store the original',
              see: 'The signed original goes into the firm’s fireproof vault, logged by date. Ruth leaves with a copy marked COPY and a note saying where the original is.',
            },
          ],
          record: 'List the signing steps in order, and why each one matters if the will is ever contested.',
          after: 'Ten careful minutes today can save a family a year in court. That is what the ceremony is for.',
        },
      },
      {
        say: 'A will is one paper of four. Firms sign the others the same day, because a person can lose capacity before death.',
        board: {
          title: 'Signed the same day',
          lines: [
            'Will: who gets what at death; executor; guardian',
            'Durable power of attorney: money, during life',
            'Health care directive: wishes, and who speaks for her',
            'HIPAA release: doctors may talk to named people',
          ],
        },
      },
      { say: 'The other documents matter as much as the will. A durable power of attorney names who handles her money if she can no longer do it.' },
      { say: 'A health care directive names who speaks for her medical care and states her wishes. A HIPAA release lets doctors talk to the people she chooses.' },
      { say: 'Some states now allow electronic wills or witnessing over video, under rules that differ widely. Check your state before trusting either.' },
      {
        check: {
          ask: 'Which document lets a person name someone to manage her bank accounts if she becomes unable to?',
          replies: ['A will', 'A durable power of attorney', 'A HIPAA release', 'A deed'],
          right: 1,
          why: 'A will speaks only at death. A durable power of attorney works during life and continues if the person loses capacity, which is why “durable” matters.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a new paralegal why the client’s son waits outside during the signing.',
          look: ['client', 'beneficiary', 'undue influence', 'contest', 'free will'],
          model: 'The client is the mother, not the son. He is a beneficiary, and if he sits in the room while she signs, anyone who contests the will can argue he pressured her — undue influence. Keeping him outside protects her free choice and protects the will.',
        },
      },
    ],
    recap: [
      'The person making the will is the client, whoever drove or pays. Beneficiaries wait outside the signing.',
      'Capacity is a low bar: knowing the act, the property and the family. Undue influence is a pattern of control.',
      'A careful signing: one room, a declaration, two disinterested witnesses, a notarized self-proving affidavit, safe storage.',
      'A basic plan signs a durable power of attorney, a health care directive and a HIPAA release beside the will.',
    ],
    words: [
      { term: 'testamentary capacity', means: 'enough understanding to make a will: the act, one’s property and one’s family' },
      { term: 'undue influence', means: 'pressure that overpowers a person’s free will in making a will or gift' },
      { term: 'disinterested witness', means: 'a witness who receives nothing under the will' },
      { term: 'durable power of attorney', means: 'a power of attorney that keeps working if the person loses capacity' },
      { term: 'HIPAA release', means: 'a signed form letting doctors share health information with named people' },
      { term: 'will contest', means: 'a court challenge claiming a will is invalid' },
    ],
    homework: {
      deed: 'Write a one-page signing-day checklist for a law office',
      how: '1. Look up your state’s rules on will witnesses and self-proving affidavits (a state bar or court page). 2. Write a numbered checklist: before the client arrives, in the room, after. 3. Add one line on who must wait outside. 4. Save it as one page. 30 minutes.',
      link: 'https://www.americanbar.org/groups/real_property_trust_estate/resources/estate-planning/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law403-12',
    title: 'On the job: running a probate file',
    minutes: 14,
    goals: [
      'List the personal representative’s duties in order',
      'Keep an estate account and reconcile its balance',
      'Write a status letter to the beneficiaries',
    ],
    steps: [
      {
        say: 'Our last case of the unit: a probate file, from the funeral to the final check. You work for the lawyer who advises the executor.',
        board: {
          title: 'LAW 403 · Lesson 12: The probate file',
          lines: [
            'The estate of Harold Greene, died in March',
            'His will names his daughter Iris as executor',
            'Beneficiaries: Iris and her brother Paul, half each',
            'Your job: keep the file moving, and the records exact',
          ],
        },
      },
      { say: 'Iris is a fiduciary now. She must act for the estate and the beneficiaries, not herself, and keep careful records of every dollar.' },
      {
        say: 'Here is the usual path. The names and deadlines vary by state, but the shape is the same nearly everywhere.',
        board: {
          title: 'The probate path',
          lines: [
            '1. Certified death certificates; find the original will',
            '2. Petition the court; get letters testamentary',
            '3. Get an EIN from the IRS; open an estate account',
            '4. Notify creditors; inventory and value the assets',
            '5. Pay debts and taxes; account; distribute',
          ],
        },
      },
      { say: 'Letters testamentary are the court’s papers giving Iris authority. Banks won’t deal with her without them. With no will: letters of administration.' },
      { say: 'The estate is a taxpayer of its own. Iris gets it an EIN, a tax number, free on the IRS website, and opens a bank account under it.' },
      {
        say: 'Your tool for this is a ledger, usually a spreadsheet, kept from the first day. Courts expect one.',
        board: {
          title: 'The estate ledger',
          lines: [
            'Date · from or to whom · what for · in · out · balance',
            'Attach a receipt or statement to every line',
            'Reconcile with the bank statement each month',
            'Never: cash, or estate money in a personal account',
          ],
        },
      },
      { say: 'Every dollar in or out goes through that account. Never mix estate money with her own, and never pay herself back in cash without a record.' },
      {
        check: {
          ask: 'Iris deposits Harold’s final paycheck into her personal account “just for now.” What is the problem?',
          replies: ['None, if she means well', 'She has commingled estate money with her own, breaching her duty', 'Only the bank can object', 'The paycheck now belongs to her'],
          right: 1,
          why: 'A fiduciary must keep estate funds separate. Commingling invites mistakes and suspicion, and a court can remove her or make her repay losses.',
        },
      },
      { say: 'Creditors get notice, often by a newspaper notice and letters to known creditors. They then have a set time to make claims. Check your state’s period.' },
      { say: 'Debts are paid in an order the statute sets, with costs of the estate and the funeral near the top. Heirs don’t inherit debts beyond the estate.' },
      {
        say: 'Taxes, in plain terms. Most estates owe no federal estate tax at all; it reaches only very large estates.',
        board: {
          title: 'Taxes in a typical estate',
          lines: [
            'His final personal income tax return: Form 1040',
            'Estate income tax: Form 1041, if gross income ≥ $600',
            'Federal estate tax: only above the exemption',
            '  ($15 million a person in 2026)',
            'Some states have their own estate or inheritance tax',
          ],
        },
      },
      {
        solve: {
          title: 'Reconcile the estate account',
          prompt: 'The estate account opened with $85,000 from Harold’s bank. Iris then collected his $6,000 final paycheck and paid the funeral ($9,500), a credit card ($3,200), and court and publication fees ($1,800). What should the account balance be?',
          answer: 76500,
          unit: 'dollars',
          hints: [
            'Money in: $85,000 + $6,000. Money out: add the three payments.',
            '$91,000 − $14,500.',
          ],
          solution: 'In: $85,000 + $6,000 = $91,000. Out: $9,500 + $3,200 + $1,800 = $14,500. Balance: $91,000 − $14,500 = $76,500. If the bank statement says otherwise, find the difference before anything is paid out.',
          after: 'Courts call the full version an accounting: every dollar in, every dollar out, and the balance. Keep it current every month.',
        },
      },
      { say: 'Some estates can skip full probate. Most states have a small-estate affidavit or a simpler process below a dollar limit, which varies widely by state.' },
      { say: 'Beneficiaries wait months and worry. A short status letter every month or two prevents most angry calls, and most suits against executors.' },
      {
        check: {
          ask: 'Paul writes that he hasn’t heard anything in four months and asks if his sister is hiding money. What prevents this?',
          replies: ['Ignoring him until the end', 'Regular status letters with the account balance and next steps', 'Paying him early from Iris’s share', 'Closing the estate at once'],
          right: 1,
          why: 'Silence breeds suspicion. Regular, plain updates — what was done, the balance, what comes next — keep beneficiaries informed and the executor safe.',
        },
      },
      {
        code: {
          title: 'The status letter to the beneficiaries',
          kind: 'write',
          prompt: 'Write a short status letter from the firm to Iris and Paul Greene: what has been done, the estate account balance, what comes next, and when they will hear again.',
          starter: '',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Gives the account balance', uses: '\\$76,500' },
            { name: 'Says what has been done', uses: 'paid|filed|received|opened|collected', flags: 'i' },
            { name: 'Says what comes next', uses: '\\bnext\\b|will (file|send|pay|prepare)', flags: 'i' },
            { name: 'Says when they will hear again', uses: 'update|hear from|write again|another letter', flags: 'i' },
          ],
          hints: [
            'Start with what is done: letters testamentary received, estate account opened, the funeral and a debt paid.',
            'Give the balance, $76,500, then the next steps (creditor period, inventory, tax return) and a date for the next update.',
          ],
          solution: 'Dear Iris and Paul,\n\nHere is an update on your father’s estate. The court issued letters testamentary in April, and we opened an estate account. We collected his final paycheck and paid the funeral home, one credit card and the court and publication fees.\n\nThe estate account balance today is $76,500.\n\nNext, we will finish the inventory, wait out the period for creditor claims, and prepare his final income tax return. When those are done, we will send a full accounting before anything is distributed.\n\nWe will send another update by the end of next month. Please call with any questions.\n\nSincerely,\nJordan Lee, Paralegal, for the attorney',
          review: 'Does it state what was done, give the balance, say what comes next, and promise a date for the next update — plainly and without blame?',
          after: 'Plain facts, a number, a next step and a date. That letter stops a lawsuit before it starts.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five steps of the probate path in your own words, and one duty the executor owes at every step.',
          example: '1. Death certificates and the will. 2. Petition, letters. 3. EIN, account. 4. Creditors, inventory. 5. Pay, account, distribute. Duty: keep estate money separate.',
        },
      },
    ],
    recap: [
      'An executor is a fiduciary: she acts for the estate and keeps every dollar recorded and separate from her own.',
      'The path: death certificates, petition and letters, an EIN and estate account, notice to creditors and inventory, pay, account, distribute.',
      'Most estates owe no federal estate tax (the exemption is $15 million a person in 2026). Income tax returns are still due.',
      'Regular status letters with the balance and next steps keep beneficiaries informed and the executor safe.',
    ],
    words: [
      { term: 'personal representative', means: 'the person who settles an estate; an executor under a will, an administrator without one' },
      { term: 'letters testamentary', means: 'the court’s papers giving an executor authority to act' },
      { term: 'EIN', means: 'employer identification number: the IRS number an estate uses as a taxpayer' },
      { term: 'notice to creditors', means: 'the published and mailed notice that starts the time for claims against an estate' },
      { term: 'accounting', means: 'the full record of an estate’s money in, money out and balance' },
      { term: 'small-estate affidavit', means: 'a simpler way to collect a small estate’s assets without full probate' },
    ],
    homework: {
      deed: 'Map your county’s probate steps and the small-estate limit',
      how: '1. Find your state or county probate court’s self-help page. 2. List the steps and forms to open an estate. 3. Find the small-estate affidavit limit, if your state has one. 4. Write a five-line summary. Save it. 25 minutes.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/deceased-taxpayers-filing-the-estate-income-tax-return-form-1041',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law403-13',
    title: 'Your project, part 1: plan your family readiness file',
    minutes: 13,
    goals: [
      'Say what goes in a personal estate-planning file, and why',
      'Choose your people: an executor, agents and backups',
      'Write a project brief that says when the file is done',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four lessons: your own family readiness file. You build it for your own life, and you keep it.',
        board: {
          title: 'LAW 403 · Lesson 13: Your Project',
          lines: [
            'Your own family readiness file',
            '13 plan it · 14 build it · 15 check it · 16 show it',
            'Done in your own life, between lessons',
            'Yours to keep, and to update',
          ],
        },
      },
      { say: 'Ask yourself: if you were in a hospital tomorrow, could someone you trust find your accounts, know your wishes, and act for you? For most adults, no.' },
      { say: 'Surveys keep finding that fewer than half of American adults have a will. Fewer still have checked who is named on their accounts.' },
      { say: 'One firm line first. This file is your own. You may plan your own affairs. Drafting wills for other people is practicing law without a license.' },
      {
        say: 'The file has five parts. By lesson sixteen you will have all of them, on paper or in a folder on your computer.',
        board: {
          title: 'The five parts of the file',
          lines: [
            '1. An inventory: every asset and debt, and how it passes',
            '2. A beneficiary check of every account',
            '3. Your wishes for a will, written as a draft',
            '4. A health care directive on your state’s form',
            '5. A letter of instruction: where things are, whom to call',
          ],
        },
      },
      { say: 'The inventory is the backbone. You sorted an estate in lesson eight: probate or not. Now you sort your own, account by account.' },
      {
        check: {
          ask: 'Which part of the file is NOT a legal document, but a plain guide for your family?',
          replies: ['The health care directive', 'The letter of instruction', 'A will', 'A beneficiary designation form'],
          right: 1,
          why: 'A letter of instruction binds no one. It tells your people where things are and whom to call. The others are legal documents with signing rules of their own.',
        },
      },
      {
        say: 'Next, choose your people. Each role needs a different strength, and each needs a backup in case the first can’t serve.',
        board: {
          title: 'Choosing your people',
          lines: [
            'Executor: honest, organized, answers the mail',
            'Money agent (power of attorney): trusted with your bank',
            'Health care agent: knows your wishes, calm in a crisis',
            'Guardian for minor children, if you have them',
            'A backup for every role',
          ],
        },
      },
      {
        check: {
          ask: 'Sam wants to name his brother as health care agent. The brother lives nearby but says he could never refuse a treatment. Good choice?',
          replies: ['Yes, because he lives nearby', 'Not a good fit: the agent must be willing to carry out Sam’s wishes', 'Yes, family must always be chosen', 'It does not matter who is named'],
          right: 1,
          why: 'A health care agent speaks for you when you can’t. Pick someone who will follow your wishes even when it is hard, and ask before you name them.',
        },
      },
      {
        lab: {
          title: 'A sample readiness file at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. This is a sample file for Maya Ortiz, 29, a made-up client. Let’s see what a plan looks like before you start yours.',
          steps: [
            {
              do: 'Open Maya’s inventory page',
              see: 'A list: checking and savings, a 401(k) through work, a life insurance policy through work, a car in her name, a credit card balance. Each row has a blank “how it passes” column.',
            },
            {
              do: 'Pick the accounts to check first',
              ask: 'Which of her items surely have a beneficiary form she should check?',
              replies: ['The 401(k) and the life insurance', 'The car and the credit card', 'Only the checking account'],
              right: 0,
              why: 'Retirement plans and life insurance pass by the beneficiary named on the form, outside the will. Those forms are often filled in once, at hiring, and forgotten.',
            },
            {
              do: 'Look at her password page',
              ask: 'Maya wrote every password on a page in the file. What is the better way?',
              replies: ['Put them in her will', 'A password manager with an emergency access contact', 'Email them to her whole family'],
              right: 1,
              why: 'A will can become public in probate, and a page of passwords can be stolen. A password manager with emergency access, or each site’s legacy-contact tool, is safer.',
            },
            {
              do: 'Read her list of people',
              see: 'Executor: her sister Lucía, backup her friend Dan. Health care agent: Lucía, backup her father. Each name has a note: “asked, said yes.”',
            },
          ],
          record: 'List your own accounts from memory, and mark the ones you think have a beneficiary form.',
          after: 'Maya’s plan fits on two pages. Yours can too. The work is in the checking, which comes next week.',
        },
      },
      { say: 'Mind your privacy. Write only the last four digits of an account. Your people need to know the account exists, not to empty it.' },
      { say: 'Keep the file in a locked drawer or fireproof box, with an encrypted copy on your computer. Tell one or two people where it is.' },
      {
        say: 'Decide now what “done” means. Test your project against this list.',
        board: {
          title: 'The project is done when',
          lines: [
            'Every account is listed, with how it passes',
            'Every beneficiary form is checked and current',
            'A health care directive is filled in on your state form',
            'A letter of instruction is written, and your people told',
          ],
        },
      },
      { say: 'Keep it small enough to finish: about an hour a week for four weeks. A short file that is current beats a thick one that is out of date.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write one paragraph: what your readiness file will hold, the people you plan to name (by role), how you will keep it private, and when it will be done.',
          starter: 'I will make a file someday.',
          tests: [
            { name: 'Names the inventory', uses: 'inventory|list of (my )?accounts|assets', flags: 'i' },
            { name: 'Names a beneficiary check', uses: 'beneficiar', flags: 'i' },
            { name: 'Names a role', uses: 'executor|agent|guardian|power of attorney', flags: 'i' },
            { name: 'Says how it stays private', uses: 'private|privacy|last four|locked|encrypted|password manager', flags: 'i' },
            { name: 'Says when it is done', uses: 'done|finish|complete', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with the parts: an inventory, a beneficiary check, a draft of your wishes, a health care directive and a letter of instruction.',
            'Name your people by role, say you will use only the last four digits and a locked box, and give a date when it will be done.',
          ],
          solution: 'My readiness file will hold an inventory of my assets and debts, a check of every beneficiary form, a draft of my wishes for a will, my state’s health care directive and a letter of instruction. I plan to name my sister as executor and health care agent, with my friend Dan as backup. I will list only the last four digits of each account and keep the file in a locked box, with an encrypted copy. It will be done in four weeks, by the end of the month.',
          review: 'A good brief names the five parts, the people by role with backups, a plain privacy plan and a real finish date.',
          after: 'That paragraph goes at the top of your file. It is your plan.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the roles you need to fill, and the person and backup you have in mind for each.',
          example: 'Executor: my sister, backup Dan. Health care agent: my sister, backup Dad. Money agent: Dad, backup my sister.',
        },
      },
      { say: 'Homework is step one, done in real life: list your accounts, choose your people, and ask each of them if they are willing.' },
    ],
    recap: [
      'The project is your own family readiness file: an inventory, a beneficiary check, your wishes, a health care directive and a letter of instruction.',
      'Choose an executor, a money agent and a health care agent, each with a backup, and ask them first.',
      'Keep it private: last four digits only, passwords in a password manager, the file locked and its place known.',
      'Plan your own affairs freely, but drafting wills for others is practicing law without a license.',
    ],
    words: [
      { term: 'readiness file', means: 'a personal folder of the papers and lists your family would need if you were ill or died' },
      { term: 'letter of instruction', means: 'a plain, non-binding guide telling your people where things are and whom to call' },
      { term: 'health care agent', means: 'the person you name to make medical decisions when you can’t' },
      { term: 'backup', means: 'a second person named to serve if the first can’t; lawyers say “alternate” or “successor”' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or drafting legal papers for others without a law license' },
    ],
    homework: {
      deed: 'Start your readiness file: list your accounts and choose your people',
      how: '1. Make a folder (paper or a private computer folder). 2. List every account, policy, vehicle and debt you have, with last four digits only. 3. Write each role and your choice plus a backup. 4. Ask at least one of them if they are willing, and note the answer and date. 30–40 minutes.',
      link: 'https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law403-14',
    title: 'Your project, part 2: build the inventory and the forms',
    minutes: 14,
    goals: [
      'Build an inventory that shows how each asset passes at death',
      'Check and fix your beneficiary designations',
      'Fill in your state’s health care directive and sign it the right way',
    ],
    steps: [
      {
        say: 'Last week you planned the file. This week you build it. Most of the work is honest, careful checking.',
        board: {
          title: 'LAW 403 · Lesson 14: Build the File',
          lines: [
            'Inventory: every asset, every debt',
            'Beneficiary check: log in, look, fix',
            'Health care directive on your state’s form',
            'Letter of instruction: where, who, how',
          ],
        },
      },
      {
        say: 'Start with the inventory in a spreadsheet. Use the columns from lesson five, and add the one that matters most here: how it passes.',
        board: {
          title: 'The inventory columns',
          lines: [
            'Item · where held · last 4 digits · rough value',
            'Owner: you alone, joint, or in a trust',
            'How it passes: will, beneficiary, POD/TOD, survivorship',
            'Who is named now · date you checked',
          ],
        },
      },
      { say: 'Next, the beneficiary check. Log in to each retirement account, insurer and bank. Find the beneficiary page, and read what it really says.' },
      { say: 'Name a primary beneficiary and a contingent one, who takes if the first has died. A blank contingent is one of the commonest gaps.' },
      { say: 'Banks offer payable-on-death, or POD. Brokerages offer transfer-on-death, or TOD. Many states allow a TOD deed for a house too. Check yours.' },
      {
        check: {
          ask: 'Your 401(k) form still names a partner from years ago. Your new will leaves everything to your mother. Who gets the 401(k)?',
          replies: ['Your mother, under the will', 'The old partner, as the named beneficiary', 'It is split between them', 'The state'],
          right: 1,
          why: 'Retirement accounts pass by the beneficiary form, outside the will. A will cannot fix an old form. Change the form itself, and keep proof of the change.',
        },
      },
      {
        solve: {
          title: 'What passes through Maya’s will?',
          prompt: 'Maya’s inventory: checking $4,000 (no POD), savings $9,000 (POD to her sister), car $12,000 (her name only), 401(k) $38,000 (beneficiary named), work life insurance $50,000 (beneficiary named). How many dollars of assets pass through probate, before debts?',
          answer: 16000,
          unit: 'dollars',
          hints: [
            'Leave out everything with a named beneficiary or POD. Those pass outside the will.',
            'What is left: the checking account and the car. $4,000 + $12,000.',
          ],
          solution: 'Outside probate: savings (POD), 401(k) and life insurance (beneficiaries named). Through probate: checking $4,000 + car $12,000 = $16,000. Her debts are paid from that first. In many states an estate that small qualifies for a small-estate process.',
          after: 'Most of Maya’s $113,000 never touches her will. That is why the forms matter as much as the will.',
        },
      },
      { say: 'Now the health care directive. Many states publish an official free form, through the health department, the attorney general or the state bar.' },
      {
        say: 'Some states combine a living will and a health care power of attorney in one form. Others keep them apart. Use what your state offers.',
        board: {
          title: 'Your health care directive',
          lines: [
            'Use your state’s form (health dept., bar or hospital)',
            'Name an agent and a backup',
            'Write your wishes in plain words',
            'Sign exactly as the form says: witnesses or a notary',
            'Give copies to your agent and your doctor',
          ],
        },
      },
      {
        lab: {
          title: 'Signing a health care directive with Rosalind',
          at: 1,
          intro: 'Come to the signing table. Maya is here to sign her state’s health care directive. Rosalind will notarize. Answer as we go.',
          steps: [
            {
              do: 'Read the form’s signing rules',
              see: 'The form says: sign before two adult witnesses OR a notary. A witness may not be the agent, and one witness may not be a relative. Many state forms have rules like these.',
            },
            {
              do: 'Choose the witnesses',
              ask: 'Lucía, Maya’s sister and her named agent, offers to witness. What should Maya do?',
              replies: ['Let Lucía witness', 'Use the notary, or two adults who are not her agent', 'Skip witnesses; the form is still fine'],
              right: 1,
              why: 'Most state forms bar the agent from witnessing. Signing before Rosalind, or two qualified adults, keeps the directive valid.',
            },
            {
              do: 'Watch Rosalind notarize',
              see: 'Rosalind checks Maya’s ID, watches her sign, and stamps the acknowledgment. She does not read Maya’s wishes or advise on them.',
            },
            {
              do: 'Decide where the original goes',
              ask: 'Where should Maya keep the signed original?',
              replies: ['Somewhere her agent can reach fast, with copies to her agent and doctor', 'Only in a bank safe-deposit box', 'Nowhere; a photo is enough'],
              right: 0,
              why: 'A directive is needed in an emergency, often at night. A safe-deposit box may be closed. Keep it reachable, and give copies to the agent and the doctor.',
            },
          ],
          record: 'Write your own state’s signing rule for a health care directive, and who may not witness it.',
          after: 'That form is now a real legal document. Yours can be too, this week, for free.',
        },
      },
      { say: 'Your wishes for a will: write them as a draft for a lawyer, not as a homemade will. Who gets what, your executor, a guardian for any children.' },
      { say: 'A few states, such as California and Michigan, publish a fill-in statutory will form. Elsewhere, a lawyer or a careful program does it right.' },
      {
        say: 'Then the letter of instruction. It binds no one. It is a plain guide for the people you leave in charge.',
        board: {
          title: 'The letter of instruction',
          lines: [
            'Where the papers and keys are',
            'Whom to call: lawyer, employer, insurer, bank',
            'Bills on autopay, and what to cancel',
            'Pets, funeral wishes, digital accounts',
          ],
        },
      },
      { say: 'Write it so a stranger could follow it: full names, phone numbers, which drawer, which box. Date it, and update it when things change.' },
      {
        check: {
          ask: 'Why should passwords never go in your will?',
          replies: ['Wills are too short', 'A will can become public record in probate', 'Passwords are illegal to share', 'The executor can’t read them'],
          right: 1,
          why: 'A probated will is filed with the court, and many become public. Use a password manager’s emergency access and each site’s legacy-contact tool instead.',
        },
      },
      { say: 'For digital accounts, Apple, Google and Facebook have legacy-contact tools. Under the law most states have adopted, those choices usually come first.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a friend why you checked your beneficiary forms before you drafted your wishes for a will.',
          look: ['beneficiary', 'outside', 'will', 'form', 'probate'],
          model: 'Retirement accounts, life insurance and POD accounts pass to whoever is named on the form, outside the will and probate. A will can’t change them. So the forms decide much of my estate, and I fixed them first.',
        },
      },
    ],
    recap: [
      'The inventory lists each asset with its owner, value and how it passes: will, beneficiary, POD or TOD, or survivorship.',
      'Check every beneficiary form for a current primary and a contingent. A will cannot fix an old form.',
      'Use your state’s health care directive form and sign it exactly as it says; your agent should not witness.',
      'Write your will wishes as a draft for a lawyer, and keep passwords out of the will.',
    ],
    words: [
      { term: 'contingent beneficiary', means: 'the person who takes if the primary beneficiary has died' },
      { term: 'payable-on-death (POD)', means: 'a bank account setting that pays a named person at death, outside probate' },
      { term: 'transfer-on-death (TOD)', means: 'a setting for brokerage accounts, and in many states a deed, that passes property at death outside probate' },
      { term: 'living will', means: 'a written statement of the medical care you want or refuse at the end of life' },
      { term: 'legacy contact', means: 'a person an online service lets you name to reach your account after death' },
      { term: 'statutory will', means: 'a fill-in will form written into a state’s law' },
    ],
    homework: {
      deed: 'Build your inventory and check every beneficiary form',
      how: '1. Put your inventory in a spreadsheet with the columns from class. 2. Log in to each retirement account, insurer and bank and note who is named, primary and contingent. 3. Fix any that are wrong or blank, and save the confirmation. 4. Download your state’s health care directive form. 45 minutes.',
      link: 'https://www.caringinfo.org/planning/advance-directives/by-state/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law403-15',
    title: 'Your project, part 3: audit the file and fix the gaps',
    minutes: 14,
    goals: [
      'Audit your file the way an executor would read it',
      'Catch the classic gaps: no contingent, a minor named, an old ex-spouse',
      'Decide what you can fix yourself and what needs a lawyer',
    ],
    steps: [
      {
        say: 'Your file is built. Today you check it, as a stranger would. A file that looks complete can still fail the family that needs it.',
        board: {
          title: 'LAW 403 · Lesson 15: Check the File',
          lines: [
            'Read it as your executor would',
            'Find the gaps and the clashes',
            'Fix what you can today',
            'List what needs a lawyer',
          ],
        },
      },
      { say: 'Picture your backup executor opening the file alone, with no chance to ask you anything. Could she find everything and know what to do?' },
      {
        say: 'Here is the audit checklist estate planning offices use, in short. Go down it line by line.',
        board: {
          title: 'The audit checklist',
          lines: [
            'Every account on the list; every form checked',
            'A primary and a contingent beneficiary on each',
            'No minor child named outright',
            'The forms and the will draft agree',
            'Everything dated and checked within the year',
          ],
        },
      },
      { say: 'Why no minor named outright? A child can’t legally manage an inheritance. An insurer won’t pay a ten-year-old directly.' },
      { say: 'Then a court may have to appoint a guardian of the child’s money, with fees and yearly reports. That is slow, costly and avoidable.' },
      { say: 'The usual fixes: a custodian under your state’s Uniform Transfers to Minors Act, or a trust for the child. A lawyer helps you choose.' },
      {
        say: 'Next, clashes after a divorce. State law and federal law can point different ways here, so watch closely.',
        board: {
          title: 'Divorce and old forms',
          lines: [
            'Many states cancel will gifts to an ex-spouse',
            'Some states also cancel ex-spouse beneficiary forms',
            'Employer plans under ERISA pay the named person',
            'Egelhoff v. Egelhoff (U.S. 2001)',
            'The fix: change the form itself',
          ],
        },
      },
      {
        check: {
          ask: 'Tom divorced in 2019 but never changed his employer 401(k) form naming his ex-wife. His state cancels gifts to an ex-spouse. Who is likely paid?',
          replies: ['His ex-wife, the named beneficiary, under federal law', 'His children, by state law', 'His estate, through probate', 'Nobody until a jury decides'],
          right: 0,
          why: 'For employer plans covered by ERISA, the Supreme Court held in Egelhoff that the plan pays the named beneficiary despite a state revocation law. Fix the form.',
        },
      },
      {
        lab: {
          title: 'Audit Maya’s file at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Maya’s finished file is here. Run the audit checklist on it, line by line, and mark what you find.',
          steps: [
            {
              do: 'Check the 401(k) row',
              see: 'Primary beneficiary: her sister Lucía. Contingent: blank. Checked last month.',
            },
            {
              do: 'Judge the 401(k) row',
              ask: 'What is the gap?',
              replies: ['No contingent beneficiary', 'The sister can’t be named', 'The value is missing'],
              right: 0,
              why: 'If Lucía dies first, the plan’s default rules decide, often paying Maya’s own estate through probate. Naming a contingent, such as her father, closes the gap.',
            },
            {
              do: 'Check the life insurance row',
              ask: 'The policy names “Lucía’s son Mateo, age 6” as contingent. What is the problem?',
              replies: ['A minor can’t take the money outright', 'Nephews can never be named', 'Nothing, it is fine'],
              right: 0,
              why: 'A six-year-old can’t receive $50,000. Name a custodian under the state’s transfers-to-minors law, or a trust, as a lawyer advises.',
            },
            {
              do: 'Check the dates',
              see: 'The letter of instruction lists a phone number for a lawyer who retired two years ago, and her old address. Two lines to update.',
            },
          ],
          record: 'Run the checklist on your own file and write every gap you found, even small ones.',
          after: 'Three gaps in a careful file. That is normal. Finding them now is the whole point of the audit.',
        },
      },
      {
        say: 'Some things you fix today, on a form. Others need a lawyer. Know the difference, and bring the second kind to one.',
        board: {
          title: 'Bring these to a lawyer',
          lines: [
            'Minor children, or a blended family',
            'A family member with a disability on benefits',
            'A business, or property in more than one state',
            'A large estate, or wanting to leave out a spouse',
          ],
        },
      },
      { say: 'A family member on SSI or Medicaid needs special care. An inheritance left outright can end those benefits. A supplemental needs trust can prevent it.' },
      {
        check: {
          ask: 'Which situation most clearly needs a lawyer, not just a form?',
          replies: ['Naming a contingent on a savings account', 'Leaving money to an adult son who receives SSI', 'Updating a phone number in the letter', 'Adding POD to a checking account'],
          right: 1,
          why: 'An outright gift can cost a person on SSI or Medicaid their benefits. A lawyer can set up a supplemental needs trust. The other three are simple form updates.',
        },
      },
      { say: 'Lawyers don’t have to be out of reach. Many charge a flat fee for a basic plan. Legal aid, law school clinics and bar referral services help too.' },
      { say: 'Arrive ready. A lawyer who gets your inventory and a list of questions can do in one meeting what might otherwise take three.' },
      {
        code: {
          title: 'Questions for an estate planning lawyer',
          kind: 'write',
          prompt: 'Write a short list of questions you would bring to an estate planning lawyer about your own file: at least four questions, each on its own line.',
          starter: 'Do I need a will?',
          tests: [
            { name: 'At least four questions', count: '\\?', min: 4 },
            { name: 'Asks about beneficiaries or forms', uses: 'beneficiar|form|POD|TOD', flags: 'i' },
            { name: 'Asks about the will or a trust', uses: '\\bwill\\b|trust', flags: 'i' },
            { name: 'Asks about cost or fees', uses: 'cost|fee|charge|price', flags: 'i' },
            { name: '40 to 160 words', words: [40, 160] },
          ],
          hints: [
            'Use the gaps from your audit: a missing contingent, a minor named, an old form.',
            'Ask about the will or a trust, about your state’s signing rules, and what the work will cost.',
          ],
          solution: 'Should my nephew get the life insurance through a custodian under our state’s transfers-to-minors law, or through a trust?\nMy 401(k) has no contingent beneficiary. Whom should I name, and how should it match my will?\nDo I need a will if most of my money passes by beneficiary forms?\nShould I sign a durable power of attorney now, and whom do you suggest as my backup agent?\nWhat is your flat fee for a basic plan, and what does it include?',
          review: 'Good questions come from the student’s own audit, are specific, and cover the forms, the will or a trust, and the cost.',
          after: 'Specific questions get specific answers. That list saves you time and money.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List each gap you found in your own file, and beside it write “fixed”, “to fix” or “ask a lawyer”.',
          example: '401(k) contingent blank: fixed. Insurance names a minor: ask a lawyer. Old address in letter: fixed.',
        },
      },
      { say: 'Homework: run the full audit on your own file, fix what you can, and write your questions for a lawyer.' },
    ],
    recap: [
      'Audit the file as your backup executor would read it alone: every account listed, every form checked, everything dated.',
      'Classic gaps: no contingent beneficiary, a minor named outright, an ex-spouse still on an old form.',
      'For employer plans under ERISA, the named beneficiary is paid despite a divorce. Change the form itself.',
      'Fix forms yourself; bring minors, disability benefits, a business or a blended family to a lawyer.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of a file against a list, to find gaps and errors' },
      { term: 'UTMA custodian', means: 'an adult who manages property for a minor under a state’s Uniform Transfers to Minors Act' },
      { term: 'ERISA', means: 'the federal law that governs most employer retirement and benefit plans' },
      { term: 'supplemental needs trust', means: 'a trust that helps a person with a disability without ending their public benefits' },
      { term: 'guardian of the estate', means: 'a person a court appoints to manage a minor’s or incapacitated person’s money' },
    ],
    homework: {
      deed: 'Audit your readiness file and write your questions for a lawyer',
      how: '1. Run the audit checklist from class on your own file. 2. Write every gap you find. 3. Fix what you can today (forms, dates, phone numbers) and save proof. 4. Write at least four questions for a lawyer about what is left. 5. Optional: find your state bar’s lawyer referral service. 35 minutes.',
      link: 'https://www.americanbar.org/groups/legal_services/flh-home/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law403-16',
    title: 'Your project, part 4: finish, hand off and show it',
    minutes: 13,
    goals: [
      'Finish the file and hand it off to the people you named',
      'Make a redacted version you can show, and keep the real one private',
      'Name the work on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'The last lesson of the class. Today you finish your file, hand it off, and learn how to talk about the work without giving away your private life.',
        board: {
          title: 'LAW 403 · Lesson 16: Finish and Show',
          lines: [
            'Close the gaps you found',
            'Tell your people where the file is',
            'A redacted version to show',
            'Name it on a résumé; plan what comes next',
          ],
        },
      },
      { say: 'Finishing means three acts. Sign what can be signed, by your state’s rules. Store the originals safely. Then tell your people.' },
      { say: 'The talk with your health care agent matters most. A form says who decides; only a conversation tells them what you would want.' },
      {
        say: 'Keep the handoff talk short and plain. Cover these four things, and write down the date you had it.',
        board: {
          title: 'The handoff talk',
          lines: [
            'Where the file is, and how to get to it',
            'What each person’s role is, and their backup',
            'Your health care wishes, in your own words',
            'When you will review it together again',
          ],
        },
      },
      {
        say: 'A file goes stale. Review it once a year, and at once after any of these.',
        board: {
          title: 'Update the file after',
          lines: [
            'A marriage, a divorce, or a new partner',
            'A birth or adoption',
            'A death, or a person in a role who can’t serve',
            'A move to another state',
            'A big change in money or health',
          ],
        },
      },
      { say: 'A move matters because this law is state law. A directive from one state is often honored in another, but check, and redo it if in doubt.' },
      {
        check: {
          ask: 'Maya marries and moves from Ohio to Arizona. What should she do with her file?',
          replies: ['Nothing until she turns 50', 'Review it now: new spouse, new state, new forms', 'Only change her address', 'Throw it away and start at retirement'],
          right: 1,
          why: 'A marriage and a move are both update triggers. Her beneficiaries, her agents and her state’s forms may all need to change.',
        },
      },
      { say: 'Now showing your work. Never show the real file. It is a map to your money. What you show is a redacted template.' },
      {
        lab: {
          title: 'Redact a page at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Here is a copy of Maya’s inventory page. We will turn it into a template she could put in a portfolio.',
          steps: [
            {
              do: 'Read the page as a stranger',
              see: 'Names, the last four digits of each account, values, her sister’s phone number, and the name of her bank.',
            },
            {
              do: 'Decide what comes out',
              ask: 'Which details must be removed or replaced before anyone sees it?',
              replies: ['Every real name, number, value and institution', 'Only the account digits', 'Nothing; it is her own page'],
              right: 0,
              why: 'Real names, digits, values and banks help a thief or a scammer. Replace them with “Bank A”, “$X” and invented names, and keep the layout.',
            },
            {
              do: 'Make the template',
              see: 'The page now reads “Checking · Bank A · ••••0000 · $X · POD: Person 1”. The columns, checklist and dates stay. It shows the method, not her life.',
            },
          ],
          record: 'Write which parts of your own file you will turn into a template to show.',
          after: 'The method is what an employer wants to see. Your private details never were.',
        },
      },
      {
        say: 'On a résumé, name the skill, not your private life. Here is how the project can be put.',
        board: {
          title: 'Naming the work',
          lines: [
            'Résumé: Built a personal estate-planning file and audit',
            'Portfolio: the blank template and the audit checklist',
            'Interview: one gap you found and how you fixed it',
            'Never: “I can write your will” (that is law practice)',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the problem, what you checked, the gap you found, the fix. Hiring managers remember a story like that.' },
      {
        code: {
          title: 'Your résumé line and portfolio note',
          kind: 'write',
          prompt: 'Write one résumé bullet for this project, then a short portfolio note (two to four sentences) on what you built, one gap you caught, and how you fixed it.',
          starter: 'Did some estate stuff.',
          tests: [
            { name: 'Two paragraphs: the bullet, then the note', paragraphs: [2, 2] },
            { name: 'Names an inventory or audit', uses: 'inventor|audit', flags: 'i' },
            { name: 'Names a beneficiary or directive', uses: 'beneficiar|directive', flags: 'i' },
            { name: 'Names a gap and a fix', uses: '(gap|missing|blank|outdated|old).*(fix|updat|named|changed|added)', flags: 'is' },
            { name: 'Keeps private details out (no dollar figures)', lacks: '\\$\\s?\\d' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Start the bullet with a strong verb: Built, Audited, Organized. Name the inventory, the beneficiary check and the directive.',
            'In the note, name one gap (a blank contingent, an outdated form) and the fix. Leave out real names and amounts.',
          ],
          solution: 'Built and audited a personal estate-planning file: an asset inventory showing how each asset passes, a beneficiary check of every account, a state health care directive and a letter of instruction.\n\nI made the file over four weeks and checked it against a standard audit checklist. The audit caught a retirement account with a blank contingent beneficiary and an outdated phone number. I fixed both, then made a redacted template of the file to share.',
          review: 'A good bullet names concrete parts with a strong verb. The note tells one real gap and its fix, and keeps names and amounts out.',
          after: 'That is a skill a law office, a bank or a benefits team will recognize.',
        },
      },
      {
        check: {
          ask: 'A coworker hears about your project and asks you to write a will for her. What do you say?',
          replies: ['Yes, I know how now', 'Point her to a lawyer or legal aid; drafting it for her is law practice', 'Yes, if she pays you', 'Copy your will and change the names'],
          right: 1,
          why: 'Drafting a will for someone else is the unauthorized practice of law. You can share your blank checklist and point her to a lawyer, legal aid or a bar referral service.',
        },
      },
      { say: 'What next? If this work drew you in, look at a paralegal certificate, ideally from an ABA-approved program, and estate or elder law courses.' },
      { say: 'Paralegals can earn a credential, such as NALA’s Certified Paralegal. Lawyers go deeper in trusts, estate tax and elder law after the bar.' },
      { say: 'And keep the file alive. Put a yearly review on your calendar, on a date you will remember. That habit protects the people you love.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what your file now does for your family, and why you keep the real one private.',
          look: ['inventory', 'beneficiary', 'agent', 'private', 'update'],
          model: 'If I were sick or died, my people could find every account and how it passes, my agent could speak for my care, and the beneficiary forms are current. The real file is a map to my money, so it stays private; I show only a redacted template.',
        },
      },
    ],
    recap: [
      'Finish by signing what can be signed under your state’s rules, storing the originals, and talking with your people.',
      'Review the file every year and after a marriage, divorce, birth, death, move or big change.',
      'Show a redacted template, never the real file. On a résumé, name the skill: an inventory, an audit, a fix.',
      'Plan your own affairs, never someone else’s. Next steps: a paralegal certificate, estate or elder law.',
    ],
    words: [
      { term: 'redact', means: 'to remove or hide private details from a document before others see it' },
      { term: 'template', means: 'a blank or made-up version of a document that shows its layout and method' },
      { term: 'handoff', means: 'passing work or responsibility to someone else, with what they need to carry it on' },
      { term: 'update trigger', means: 'a life event that means an estate plan should be reviewed at once' },
      { term: 'ABA-approved program', means: 'a paralegal education program approved by the American Bar Association' },
    ],
    homework: {
      deed: 'Finish your file, hold the handoff talk, and make a redacted template',
      how: '1. Sign your health care directive exactly as your state’s form says, if you haven’t. 2. Store the originals and tell your people where they are. 3. Hold the handoff talk with your health care agent and note the date. 4. Make a redacted template of your file. 5. Write your résumé bullet. 45 minutes.',
      link: 'https://theconversationproject.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Priya received $50,000 from her aunt’s will during her marriage and kept it in an account in her name alone. In a divorce, how is it likely treated?',
    replies: ['As separate property, since an inheritance kept apart is separate', 'As marital property, since she was married', 'It is split in half', 'The court ignores it entirely'],
    right: 0,
    why: 'Inheritances to one spouse are generally separate property, especially when kept apart. Mixing it into joint funds could make part of it marital.',
  },
  {
    ask: 'What is the difference between a community property state and an equitable distribution state?',
    replies: ['Community property generally splits it half and half; equitable distribution divides it fairly', 'Community property ignores marital property', 'Equitable states split it half and half', 'There is no difference'],
    right: 0,
    why: 'Community property states generally divide marital property equally. Equitable distribution states divide it fairly after weighing factors such as length of marriage and needs.',
  },
  {
    ask: 'A couple agrees in writing at divorce that neither will pay child support. What will a court likely do?',
    replies: ['Enforce it exactly', 'Enforce it if it is notarized', 'Apply the state guidelines, since support is the child’s right and cannot be waived', 'Cancel the divorce'],
    right: 2,
    why: 'Child support belongs to the child, so parents can’t waive it. A court sets it by the guidelines and can modify it later.',
  },
  {
    ask: 'A father has joint legal custody but the child lives mostly with the mother. What does joint legal custody mean?',
    replies: ['The child lives half the time with each', 'Both share the right to make major decisions', 'The father pays no support', 'The mother makes all decisions'],
    right: 1,
    why: 'Legal custody is the right to decide big matters like schooling and health. Physical custody, where the child lives, is separate and may be sole even when legal custody is joint.',
  },
  {
    ask: 'In a custody dispute, which fact is most clearly relevant to the child’s best interests?',
    replies: ['One parent’s higher salary', 'Which parent filed first', 'A history of violence in the home', 'Which parent has more relatives'],
    right: 2,
    why: 'Safety is a central best-interests factor. Salary affects support rather than custody, and the filing order or number of relatives is not the test.',
  },
  {
    ask: 'Lena signs her will before one witness only. Her state requires two. What is the likely result?',
    replies: ['It is valid', 'A court may refuse it, and the estate may pass by intestacy', 'It is valid if notarized', 'The witness inherits'],
    right: 1,
    why: 'Formalities matter. A will missing required witnesses may be refused, and the estate then passes under the intestacy statute.',
  },
  {
    ask: 'Ben dies with no will, no spouse and no children. His parents are alive. In most states who inherits?',
    replies: ['His closest friend', 'His cousins', 'The state', 'His parents'],
    right: 3,
    why: 'Intestacy statutes follow the family order: spouse and descendants first, then parents. The state takes only when there is no relative at all.',
  },
  {
    ask: 'A man dies with no will and no spouse, leaving $400,000. He had two children; one has died, leaving two children. Per stirpes, how much does each grandchild get?',
    replies: ['$50,000', '$100,000', '$200,000', '$133,333'],
    right: 1,
    why: 'Two branches, one per child: $200,000 each. The dead child’s branch is split between her two children: $100,000 each.',
  },
  {
    ask: 'Sue’s will leaves everything to her niece, but her retirement account names her husband as beneficiary. Who gets the account?',
    replies: ['The niece, because of the will', 'The state', 'Her husband, as the named beneficiary', 'It is split between them'],
    right: 2,
    why: 'Retirement accounts pass by beneficiary designation, outside the will. Beneficiary forms should be reviewed after any major life change.',
  },
  {
    ask: 'Which statement about a revocable living trust is correct?',
    replies: ['The settlor can never change it', 'It prevents all taxes', 'It requires a court to supervise it for life', 'Assets titled in it pass at death without probate, and the settlor can change it'],
    right: 3,
    why: 'A revocable trust keeps the settlor in control during life, and trust assets pass under its terms at death without probate. It does not by itself avoid taxes.',
  },
  {
    ask: 'On a marital balance sheet, a house is worth $350,000 today with a $200,000 mortgage. It was bought for $250,000. What figure goes in the value column?',
    replies: ['$350,000, its value today', '$250,000, the price paid', '$150,000 of net equity, as of the valuation date', '$550,000, the value plus the mortgage'],
    right: 2,
    why: 'The sheet uses net equity on one valuation date: value today minus what is owed. $350,000 − $200,000 = $150,000. The price paid matters only for tracing and taxes.',
  },
  {
    ask: 'Dad has every other weekend, Friday and Saturday nights, all year and nothing else. How many overnights a year is that?',
    replies: ['52', '26', '104', '182'],
    right: 0,
    why: 'Two nights every 14 days, and a year holds 26 such cycles: 26 × 2 = 52 overnights, about 14% of the year.',
  },
  {
    ask: 'Dad lost his job in March but did not file to change his support order until June. What about the support due for April and May?',
    replies: ['It is cut back to March automatically', 'It is erased once he proves the job loss', 'It is halved if Mom agreed by text', 'It is still owed in full; a change usually reaches back only to the filing date'],
    right: 3,
    why: 'Only a court order changes support, and federal law (the Bradley Amendment) bars cutting past-due support retroactively. He should have filed in March.',
  },
  {
    ask: 'A will leaves $20,000 to the will-maker’s son. The son died before her, leaving one daughter. Under the anti-lapse statutes of most states, who takes the gift?',
    replies: ['No one; the gift lapses into the residue', 'The son’s daughter', 'The son’s widow', 'The state'],
    right: 1,
    why: 'A gift to a person who died first lapses, but anti-lapse statutes save gifts to close kin such as a child, passing them to that person’s descendants.',
  },
  {
    ask: 'A $900,000 probate estate. The will leaves the husband $100,000 and the rest to a charity. The state elective share is one-third. How much more does he receive by electing?',
    replies: ['$100,000', '$300,000', '$900,000', '$200,000'],
    right: 3,
    why: 'One-third of $900,000 is $300,000. The will gave $100,000, so electing gains $200,000, taken from what would have gone to the charity.',
  },
  {
    ask: 'At a divorce intake, the client asks the paralegal, “Will I get to keep the house?” What is the right response?',
    replies: ['Say the lawyer will answer that, and note the question for the lawyer', 'Promise she will keep it', 'Tell her she will lose it', 'Look up a case and give her an answer'],
    right: 0,
    why: 'Predicting an outcome is legal advice, which only a lawyer gives. The paralegal gathers the facts, records the question and passes it to the lawyer.',
  },
  {
    ask: 'At a will signing, the client’s son, who inherits under the will, asks to sit beside his elderly mother. What does a careful firm do?',
    replies: ['Let him sit beside her', 'Have him sign as one of the witnesses', 'Ask him kindly to wait outside until the signing is done', 'Have him notarize the will'],
    right: 2,
    why: 'A beneficiary in the room hands anyone who contests the will an argument of undue influence. He waits outside, and the witnesses are disinterested.',
  },
  {
    ask: 'An executor deposits her late father’s final paycheck into her own personal account “for now.” What should she have done?',
    replies: ['Kept it in cash at home', 'Deposited it in a separate estate account opened under the estate’s EIN', 'Given it to the beneficiaries at once', 'Nothing different; it is fine if she repays it'],
    right: 1,
    why: 'An executor is a fiduciary and must not commingle estate money with her own. Estate funds go into an estate account under its own EIN, with every dollar recorded.',
  },
  {
    ask: 'Tom divorced years ago but never changed his employer 401(k) form, which names his ex-wife. His state law cancels gifts to an ex-spouse. Who is likely paid?',
    replies: ['His children, under state law', 'His estate, through probate', 'His current partner', 'His ex-wife, because federal law (ERISA) has the plan pay the named beneficiary'],
    right: 3,
    why: 'In Egelhoff v. Egelhoff (2001) the Supreme Court held that ERISA plans pay the named beneficiary despite a state revocation law. The fix is to change the form.',
  },
  {
    ask: 'A friend hears you built your own estate-planning file and asks you to draft her will. What should you do?',
    replies: ['Point her to a lawyer, legal aid or her state’s official forms; drafting it for her is law practice', 'Draft it, since you know the rules now', 'Draft it if she pays a small fee', 'Copy your own will and change the names'],
    right: 0,
    why: 'Planning your own affairs is fine, but drafting legal documents for others is the unauthorized practice of law. You can share a blank checklist and point her to help.',
  },
];
