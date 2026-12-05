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
];
