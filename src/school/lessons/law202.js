// LAW 202 — Criminal Law. Professor Harlan Benally, the Judge’s Chambers in
// the Gavelrock Courthouse (stations: the demonstration table, the judge’s
// desk; Noor the third-year student; the Miranda card, the gavel on show).
// What makes an act a crime (the elements, the four mental states); homicide,
// theft, robbery and burglary; attempt, conspiracy and accomplices; defenses
// and the rights of the accused. American law as it is today; states differ,
// so the lessons say where. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law202-1',
    title: 'Guilty act, guilty mind: the elements of a crime',
    minutes: 12,
    goals: [
      'Break a crime into its elements: act, mental state, and result',
      'Tell purpose, knowledge, recklessness and negligence apart',
      'Say who must prove what, and how sure the jury must be',
    ],
    steps: [
      {
        say: 'Welcome back to the Chambers. Criminal law starts with one idea: a crime is a list of parts, and the prosecutor must prove every part.',
        board: {
          title: 'LAW 202 · Lesson 1: The Elements',
          lines: [
            'A crime is a list of elements',
            'The guilty act and the guilty mind',
            'Four mental states, from worst to mildest',
            'The prosecution proves each element beyond a reasonable doubt',
          ],
        },
      },
      { say: 'A case. You grab an umbrella from a rack outside a café and walk off. It looks exactly like yours. It is not yours. Is that a crime?' },
      { say: 'Most people feel the answer is no. You took the umbrella, but you did not mean to steal. That feeling is the whole subject today.' },
      {
        say: 'Lawyers split every crime into elements. Most crimes have these.',
        board: {
          title: 'The parts of a crime',
          lines: [
            'Actus reus: the guilty act (or a failure to act)',
            'Mens rea: the guilty mind — what you meant or knew',
            'Concurrence: the two happen together',
            'Causation and result: your act caused the harm',
          ],
        },
      },
      { say: 'The act must be voluntary. A sleepwalker’s swing, a reflex, a seizure: movements, not acts. Possession counts when you knowingly hold the thing.' },
      { say: 'Sometimes the act is a failure to act, but only with a legal duty: a parent to a child, a contract, a duty you took on, or a danger you created.' },
      { say: 'You usually have no legal duty to rescue a stranger. A good person would, but the law rarely punishes a bystander. Some states differ.' },
      {
        say: 'Now the mind. Many modern state codes use four levels, taken from the Model Penal Code. Learn them in order.',
        board: {
          title: 'Four mental states',
          lines: [
            'PURPOSELY: it is your aim to cause the result',
            'KNOWINGLY: you are practically certain it will happen',
            'RECKLESSLY: you consciously ignore a big, unjustified risk',
            'NEGLIGENTLY: you fail to notice a big risk you should have seen',
          ],
        },
      },
      { say: 'A bat swing. Purposely: you aim at him. Knowingly: you smash a window he leans on. Recklessly: you swing in a crowd. Negligently: you never looked.' },
      {
        check: {
          ask: 'A driver sees a crosswalk full of people and, knowing a crash is possible, speeds through anyway, hoping no one is hit. Which mental state?',
          replies: ['Recklessly: a known, unjustified risk consciously ignored', 'Purposely: he wanted a crash', 'Negligently: he never noticed the risk', 'No mental state; driving is not a crime'],
          right: 0,
          why: 'He saw the risk and ran it. That is recklessness. Negligence is failing to notice a risk you should have seen. Purpose would mean he aimed at the people.',
        },
      },
      {
        lab: {
          title: 'Checking the elements, one by one',
          at: 0,
          intro: 'Come to the demonstration table. We will test the umbrella case against the elements of theft, a piece at a time, the way a prosecutor must.',
          steps: [
            {
              do: 'Read the elements of theft',
              see: 'Taking someone else’s property, without their consent, intending to keep it permanently or deprive the owner of it for good. Four parts: a taking, property of another, no consent, and the intent.',
            },
            {
              do: 'Test the act',
              ask: 'You carried the umbrella away from the rack. Is there an act?',
              replies: ['No — nothing was destroyed', 'Yes — a voluntary taking of the umbrella', 'Only if the owner was watching'],
              right: 1,
              why: 'You moved it on purpose, so the act is there. Notice that proof of the act alone proves nothing. The act is the easy element here.',
            },
            {
              do: 'Test the mind',
              ask: 'You honestly thought it was yours. What happens to the intent element?',
              replies: ['It is missing — you did not mean to take another’s property', 'It is met — you meant to take an umbrella', 'It is not needed for theft'],
              right: 0,
              why: 'Theft needs the intent to take another’s property. An honest mistake of fact negates it. You meant to take your umbrella.',
            },
            {
              do: 'Change one fact',
              ask: 'This time you see, before you lift it, that it is not yours. You shrug and take it anyway. What changes?',
              replies: ['Nothing', 'The intent element is now met', 'The act is now missing'],
              right: 1,
              why: 'Knowing it is another’s, and deciding to keep it as you take it, you have the intent. The same act, with a different mind, is a crime.',
            },
          ],
          record: 'In your own words: why is the same act a crime in one case and not in the other?',
          after: 'That is the whole method. List the elements, then test each against the facts. One missing element, and the charge fails.',
        },
      },
      { say: 'Causation matters too. Your act must be the actual cause of the harm, and a close enough cause to be fair to blame you: proximate cause.' },
      {
        say: 'Who proves all this? The state does, and it is a heavy burden.',
        board: {
          title: 'The burden',
          lines: [
            'The prosecution must prove EVERY element',
            'Standard: beyond a reasonable doubt (In re Winship, 1970)',
            'The defendant is presumed innocent',
            'He need not testify, or prove his innocence',
            'Felony: punishable by over a year. Misdemeanor: up to a year',
          ],
        },
      },
      {
        solve: {
          title: 'Name the mental state',
          prompt: 'A roofer, in a hurry, tosses a loose shingle off a roof into an alley. He can see people walking below and knows it could hit one. He wants no one hurt, and a hit is far from certain. A passerby is hurt. Which mental state fits best: purposely, knowingly, recklessly or negligently?',
          answer: 'recklessly',
          accept: ['reckless', 'recklessness'],
          hints: [
            'Did he want to hurt anyone? Nothing suggests it, so not purposely.',
            'Was he practically certain someone would be hit? Not quite.',
            'He knew the risk and tossed it anyway: the word is recklessly.',
          ],
          solution: 'He did not aim at anyone (not purposely) and was not practically certain of a hit (not knowingly). He saw the people and knew the risk, and went ahead anyway, which is recklessness. Had he never thought of the alley at all, it would be negligence.',
          after: 'Good. Reckless means you saw the risk. Negligent means you should have seen it.',
        },
      },
      { say: 'A few crimes need no mental state for some element: strict liability. Many traffic offenses are like this. Courts disfavor it for serious crimes.' },
      {
        check: {
          ask: 'A prosecutor proves the defendant took a bike. He offers no proof of what the defendant meant. The theft charge needs intent. What should happen?',
          replies: ['Conviction; the taking is enough', 'The defendant must prove he did not mean to steal', 'The charge fails; the state did not prove every element', 'The judge may assume the intent'],
          right: 2,
          why: 'The state must prove every element beyond a reasonable doubt. Without proof of intent, a required element is missing, and the defendant is not guilty.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a crime from the news. List its elements, and say which one a defense would attack.',
          example: 'Burglary: entry, a building, intent to commit a crime inside. A defense might attack intent.',
        },
      },
      {
        code: {
          title: 'Elements of the umbrella case',
          kind: 'write',
          prompt: 'In three to five sentences, explain why a person who takes another’s umbrella by honest mistake has not committed theft. Use the terms “guilty act” and “guilty mind.”',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Uses “guilty act” or actus reus', uses: 'guilty act|actus reus', flags: 'i' },
            { name: 'Uses “guilty mind” or mens rea', uses: 'guilty mind|mens rea', flags: 'i' },
            { name: 'Mentions intent or mistake', uses: 'intent|mistake|mistaken', flags: 'i' },
          ],
          hints: [
            'Say first what the person did: a voluntary taking. That is the guilty act.',
            'Then say what was missing: the intent to take what belongs to someone else.',
            'End by saying a missing element means the prosecution fails.',
          ],
          solution: 'The person did carry the umbrella away, so the guilty act is present. But theft also requires a guilty mind: the intent to take property that belongs to someone else. A person who honestly believes the umbrella is his own has no such intent, because of an honest mistake. With one element missing, the prosecution cannot prove theft.',
          review: 'Look for the act named, the missing mental state named as intent or mistake, and the conclusion that one missing element defeats the charge.',
          after: 'That paragraph is how a defense lawyer thinks. Find the element the state cannot prove.',
        },
      },
      { say: 'Next time we put names on crimes: homicide, theft, robbery and burglary. Each is a list of elements, and you now know how to test one.' },
    ],
    recap: [
      'A crime is a list of elements: usually a voluntary act (or a failure to act where there is a duty), a mental state, and often a result the act caused.',
      'Four mental states: purposely, knowingly, recklessly, negligently. The same act can be a crime with one mind and no crime with another.',
      'The prosecution must prove every element beyond a reasonable doubt. The defendant is presumed innocent.',
    ],
    words: [
      { term: 'actus reus', means: 'the guilty act: the physical part of a crime, or a failure to act where the law requires it' },
      { term: 'mens rea', means: 'the guilty mind: the mental state a crime requires' },
      { term: 'recklessly', means: 'consciously ignoring a substantial, unjustified risk' },
      { term: 'negligently', means: 'failing to notice a substantial risk that a reasonable person would have noticed' },
      { term: 'proximate cause', means: 'a cause close enough that it is fair to hold the actor responsible' },
      { term: 'strict liability', means: 'a crime that needs no proof of a mental state as to some element' },
      { term: 'beyond a reasonable doubt', means: 'the standard of proof in a criminal case' },
    ],
    homework: {
      deed: 'Break a crime in your state’s law into its elements',
      how: 'Pick one: theft, assault or trespass. Find your state’s statute online (search “[your state] theft statute”). Copy it, then list its elements: the act, the mental state, and anything else. Mark which are easy for a prosecutor to prove and which are hard.',
      link: 'https://www.law.cornell.edu/wex/actus_reus',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law202-2',
    title: 'Homicide, theft, robbery and burglary',
    minutes: 13,
    goals: [
      'Tell murder from manslaughter, and first degree from second',
      'Distinguish larceny, embezzlement, robbery and burglary by their elements',
      'Name the crime a short set of facts makes out',
    ],
    steps: [
      {
        say: 'Last time: elements. Today we use them on the crimes people hear about most. States word them differently, so check yours.',
        board: {
          title: 'Lesson 2: Four Families of Crime',
          lines: [
            'Homicide: murder and manslaughter',
            'Theft: larceny, embezzlement, false pretenses',
            'Robbery: theft by force or threat',
            'Burglary: entering with intent to commit a crime',
          ],
        },
      },
      { say: 'Homicide is the killing of a human being. It is not always a crime, as in self-defense. A criminal homicide is murder or manslaughter.' },
      {
        say: 'What separates them is the mind. Murder needs malice — the law’s word for a culpable state of mind.',
        board: {
          title: 'Murder and manslaughter',
          lines: [
            'MURDER: killing with malice (intent to kill, or to do serious',
            '   harm, or extreme reckless disregard for life)',
            '   First degree: premeditated; in many states, felony murder',
            'VOLUNTARY MANSLAUGHTER: intent to kill, in the heat of passion',
            'INVOLUNTARY MANSLAUGHTER: by recklessness, or gross negligence',
          ],
        },
      },
      { say: 'Premeditated means thought out beforehand: a moment of reflection in some states, real planning in others. Second degree: most other murders.' },
      { say: 'Voluntary manslaughter: a killing in sudden rage, after provocation that would inflame an ordinary person, before cooling off, is less than murder.' },
      {
        check: {
          ask: 'Alex finds a spouse in bed with someone else and, in an instant of rage, kills the lover. Under the traditional rule, the likely crime?',
          replies: ['Voluntary manslaughter: sudden passion after adequate provocation', 'First-degree murder', 'Involuntary manslaughter', 'No crime; it was provoked'],
          right: 0,
          why: 'An intentional killing in the heat of passion, with no time to cool off, reduces murder to voluntary manslaughter. Provocation never makes it lawful, and mere words usually do not count.',
        },
      },
      { say: 'Felony murder: a death during a dangerous felony, like robbery or arson, is murder even if unintended. States differ on which felonies count.' },
      {
        check: {
          ask: 'During an armed robbery, the robber’s gun goes off accidentally and kills the clerk. Is this murder in most states?',
          replies: ['No — he never meant to kill', 'Yes — a death during a dangerous felony is felony murder', 'No — only manslaughter, since it was an accident', 'Only if the clerk fought back'],
          right: 1,
          why: 'The intent to commit the robbery stands in for the intent to kill. That is the felony murder rule, and it is why robbers face murder charges for deaths they never planned.',
        },
      },
      { say: 'Now property. Larceny is the old base crime. Learn its elements and the rest follow.' },
      {
        say: 'Here is the family of property crimes, side by side.',
        board: {
          title: 'Property crimes',
          lines: [
            'LARCENY: taking another’s property, without consent,',
            '   carrying it away, intending to keep it for good',
            'EMBEZZLEMENT: you lawfully hold it, then keep it as yours',
            'FALSE PRETENSES: you lie, and the owner hands over title',
            'Many states merge all these into one crime called “theft.”',
          ],
        },
      },
      {
        say: 'Robbery is larceny plus force. A pickpocket is a thief, not a robber.',
        board: {
          title: 'Robbery',
          lines: [
            'Larceny, plus: taken from a person or in their presence',
            'by violence, or a threat of immediate harm',
            'No force or threat: it is only theft',
            'A weapon usually makes it aggravated robbery',
          ],
        },
      },
      {
        say: 'Burglary is not about taking anything. It is complete at the entry.',
        board: {
          title: 'Burglary',
          lines: [
            'Entering a building or home without permission',
            'With intent to commit a crime inside (theft, assault, …)',
            'Complete the moment you enter. Nothing need be taken.',
            'Open shops and similar cases: states differ, so check yours',
          ],
        },
      },
      {
        lab: {
          title: 'The judge’s desk: name the crime',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has four fact patterns. Name the crime for each, and say which element decided it.',
          steps: [
            {
              do: 'Read case one',
              ask: 'A club treasurer, trusted to hold the members’ dues, quietly spends twenty dollars of it on herself. What is the classic name?',
              replies: ['Burglary', 'Embezzlement', 'Robbery'],
              right: 1,
              why: 'She held the money lawfully, then converted it to herself. Larceny needs a taking from someone else’s possession. In many states it is all called theft.',
            },
            {
              do: 'Read case two',
              ask: 'Pat shows a knife and says, “Your wallet or else.” The victim hands it over. What crime?',
              replies: ['Larceny only', 'Robbery', 'Burglary'],
              right: 1,
              why: 'The taking was by a threat of immediate harm. That force is what lifts larceny to robbery. Weapons usually make it an aggravated robbery.',
            },
            {
              do: 'Read case three',
              ask: 'At night, Chris walks through a neighbor’s unlocked back door meaning to steal a TV, hears a noise and runs out with nothing. What crime?',
              replies: ['Burglary: unlawful entry with intent, complete at the entry', 'Nothing yet: nothing was taken', 'Robbery'],
              right: 0,
              why: 'Burglary needs the entry and the intent, not the theft. Chris is guilty the moment he steps inside. Some states grade it by degree.',
            },
            {
              do: 'Read case four',
              ask: 'Kim picks a stranger’s pocket on a crowded train. The victim notices nothing. What crime?',
              replies: ['Robbery', 'Larceny: no force or threat', 'Burglary'],
              right: 1,
              why: 'Secret theft with no force or threat is larceny. Robbery needs violence or a threat against the person.',
            },
          ],
          record: 'In your own words: what single element separates larceny from robbery?',
          after: 'Sharp. Four crimes, each named by one element. In a real file, that is how a charge is chosen.',
        },
      },
      { say: 'Theft is graded by value: below a line, petty theft (a misdemeanor); above it, grand theft (a felony). The line varies by state, so check yours.' },
      {
        solve: {
          title: 'Which crime is complete?',
          prompt: 'Dana breaks a window at 2 a.m., climbs into a closed shop meaning to steal cash, and is caught inside before touching anything. Name the crime she has already committed, in one word.',
          answer: 'burglary',
          accept: ['Burglary'],
          hints: [
            'Was there an unlawful entry into a building? Yes.',
            'Did she intend to commit a crime inside? Yes: to steal.',
            'Entry plus intent is enough. The word is burglary.',
          ],
          solution: 'She entered a building without permission, intending to commit a crime inside. That completes burglary at the moment of entry. Nothing had to be taken. She may also face an attempted-theft charge, but burglary is already done.',
          after: 'Yes. Burglary is about the entry. People confuse it with robbery all the time. Now you will not.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain the difference between robbery and burglary in your own words, with an example of each.',
          look: ['force', 'threat', 'entry', 'intent', 'building', 'person'],
          model: 'Robbery is stealing from a person by force or a threat of immediate harm, like holding someone up for a wallet. Burglary is unlawfully entering a building with the intent to commit a crime inside, like breaking into a shop to steal. Robbery is about the force against a person; burglary is about the entry.',
        },
      },
      { say: 'Next time: crimes that were started, planned or helped but not finished by everyone. Attempt, conspiracy and accomplices.' },
    ],
    recap: [
      'Murder needs malice; premeditation, or in many states a felony murder, makes it first degree. Voluntary manslaughter: sudden passion.',
      'Involuntary manslaughter is a killing by recklessness or, in many states, by gross negligence.',
      'Larceny is taking another’s property to keep it; embezzlement and false pretenses reach other ways. Many states call all of it theft.',
      'Robbery is theft by force or threat. Burglary is entering with the intent to commit a crime, complete at the entry.',
    ],
    words: [
      { term: 'malice', means: 'the culpable mental state for murder: intent to kill or do serious harm, or extreme reckless disregard for life' },
      { term: 'premeditation', means: 'thinking about a killing beforehand; how much thought it takes varies by state' },
      { term: 'manslaughter', means: 'a killing without the malice of murder: in sudden passion, or by recklessness or gross negligence' },
      { term: 'felony murder', means: 'a death during a dangerous felony, treated as murder even if not intended' },
      { term: 'larceny', means: 'taking another’s property without consent, intending to keep it permanently' },
      { term: 'embezzlement', means: 'keeping as your own property you were lawfully trusted to hold' },
      { term: 'robbery', means: 'theft from a person or in their presence by force or threat of force' },
      { term: 'burglary', means: 'unlawfully entering a building with the intent to commit a crime inside' },
    ],
    homework: {
      deed: 'Find your state’s degrees of murder and its theft thresholds',
      how: 'Search your state’s criminal code online. Write down: how it defines first-degree murder, the dollar line between petty and grand theft, and whether it uses the word “larceny” or just “theft.” Three lines, with the statute numbers.',
      link: 'https://www.law.cornell.edu/wex/homicide',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law202-3',
    title: 'Attempt, conspiracy and helping a crime',
    minutes: 12,
    goals: [
      'Tell where mere preparation ends and an attempt begins',
      'Explain conspiracy: the agreement is the crime',
      'Explain who is an accomplice, and who is not',
    ],
    steps: [
      {
        say: 'So far the crime was finished. But the law reaches earlier and wider: a crime that failed, a crime that was planned, and the people who helped.',
        board: {
          title: 'Lesson 3: Beyond the Finished Crime',
          lines: [
            'Solicitation: asking someone to commit a crime',
            'Conspiracy: agreeing with someone to commit one',
            'Attempt: trying, and coming close',
            'Accomplice: helping the crime on purpose',
          ],
        },
      },
      { say: 'A bank robbery, as a timeline. An idea. A mask is bought. A drive to the bank. A note is handed over. At which point is it a crime?' },
      { say: 'Thoughts alone are never a crime. There must be an act. But the law steps in well before the money is gone.' },
      {
        say: 'Attempt has two elements. This is the modern test, from the Model Penal Code.',
        board: {
          title: 'Attempt',
          lines: [
            'Intent to commit the crime (a purpose, not just a risk)',
            'A substantial step toward it, beyond mere preparation',
            'Preparation: buying a mask, scouting the bank',
            'Attempt: walking in with the mask and the note',
            'Fail, or get caught, and it is still an attempt',
          ],
        },
      },
      { say: 'Courts differ on the line. Older tests asked if you were dangerously close. The modern one asks for a substantial step that strongly shows intent.' },
      {
        check: {
          ask: 'Chris buys a ski mask and a toy gun and tells a friend he will rob a bank next week. He is arrested that night. Is it an attempted robbery?',
          replies: ['Yes — he clearly intended it', 'Probably not: buying supplies is usually mere preparation', 'Yes — he told someone', 'No crime of any kind could apply'],
          right: 1,
          why: 'Intent alone is not enough, and buying a mask is classic preparation. It might be conspiracy if he agreed with someone, but the attempt needs a substantial step.',
        },
      },
      { say: 'Impossibility is a common trap. If you try to pick a pocket and it is empty, that is factual impossibility, and it is no defense. You still tried.' },
      { say: 'Legal impossibility is different. If what you did is not a crime, trying is not one. Crossing a street you wrongly think is off-limits is no crime.' },
      {
        lab: {
          title: 'The timeline on the table',
          at: 0,
          intro: 'Come to the demonstration table. A strip of cards shows the stages of a bank job. Your task is to mark where each crime starts.',
          steps: [
            {
              do: 'Lay out the strip',
              see: 'Five cards: 1 the idea; 2 two friends agree and one buys a mask; 3 they drive to the bank; 4 one walks in and hands over a threatening note; 5 the teller hands over cash.',
            },
            {
              do: 'Mark the attempt',
              ask: 'At which card does an attempted robbery most clearly begin?',
              replies: ['Card 1', 'Card 2', 'Card 4', 'Card 5'],
              right: 2,
              why: 'Handing over the note is a substantial step, shown by their own conduct. Card 3 is a close call in some courts. Card 5 is the completed robbery.',
            },
            {
              do: 'Mark the conspiracy',
              ask: 'At which card does a conspiracy exist, at the earliest?',
              replies: ['Card 1: the idea', 'Card 2: the agreement', 'Card 4: the note'],
              right: 1,
              why: 'Conspiracy is the agreement. One person’s idea is not a crime. Most states and the general federal statute also require an overt act, like buying the mask.',
            },
            {
              do: 'Remove card five',
              see: 'The teller refuses and the guard tackles the robber. Without card five, there is no completed robbery. The attempt and the conspiracy are both still crimes.',
            },
          ],
          record: 'In your own words: why punish a failed crime almost like a finished one?',
          after: 'Because the danger and the dangerous mind were real. The law does not wait for a victim to be hurt.',
        },
      },
      {
        say: 'Conspiracy punishes the plan itself. Two or more people agree to commit a crime, and they intend it. The agreement is the crime.',
        board: {
          title: 'Conspiracy',
          lines: [
            'An agreement between two or more people',
            'Intent that the crime be carried out',
            'Most states, and the general federal law, also need an overt act',
            'It is a separate crime from the crime planned',
            'Pinkerton (1946), in some courts: liable for partners’ crimes',
          ],
        },
      },
      { say: 'Why punish an agreement? Groups are more dangerous than loners. In most courts you can be convicted of both the plan and the crime.' },
      { say: 'Under Pinkerton (federal court, some states), a conspirator answers for a partner’s foreseeable crimes that further the plan. Join, and you risk more.' },
      {
        say: 'Last, helping. An accomplice is someone who intentionally helps another commit a crime.',
        board: {
          title: 'Accomplice liability',
          lines: [
            'Helps, encourages or assists the crime',
            'And does so with the purpose of helping it succeed',
            'An accomplice is guilty of the crime itself, like the main actor',
            'Mere presence is not enough',
            'After the fact: helping an escape is a separate, lesser crime',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus drives two friends to a store, knowing they plan to rob it, and waits with the engine running. Is he guilty of the robbery?',
          replies: ['No — he never entered the store', 'No — he did not touch the money', 'Yes, as an accomplice: he knowingly helped, with purpose to help', 'Only if he was paid'],
          right: 2,
          why: 'Driving the getaway car is help given on purpose. An accomplice is as guilty as the one who held the gun. Intent to help is the key.',
        },
      },
      {
        check: {
          ask: 'Nell happens to be standing next to a man as he shoplifts. She says nothing and does nothing to help. Is she an accomplice?',
          replies: ['Yes, she failed to stop it', 'Yes, because she was there', 'No — mere presence is not help, and she shared no purpose', 'Yes, if the store is large'],
          right: 2,
          why: 'Accomplice liability needs some help or encouragement and a purpose to promote the crime. Standing by is not enough.',
        },
      },
      {
        solve: {
          title: 'Name the role',
          prompt: 'Lee does not enter the bank. But Lee studied the guard’s schedule, gave the robbers a map, and waited with the car, all so the robbery would succeed. In one word, what is Lee’s role?',
          answer: 'accomplice',
          accept: ['Accomplice', 'an accomplice'],
          hints: [
            'Lee did not rob the bank personally.',
            'Lee helped on purpose, before and during the crime.',
            'Someone who helps a crime with the purpose of helping it succeed: an accomplice.',
          ],
          solution: 'Lee helped before and during the robbery, intending it to succeed. That makes Lee an accomplice, who is liable for the robbery as if Lee had carried it out. Helping only after the crime would be a different, lesser offense.',
          after: 'Right. In the eyes of the law, the one who drives is guilty too.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain the difference between preparation and attempt, with an example of each.',
          look: ['preparation', 'substantial step', 'intent', 'attempt'],
          model: 'Preparation is getting ready, like buying a ski mask or scouting a bank. An attempt is intending the crime and taking a substantial step that strongly shows it, like walking in and handing the teller a threatening note. Intent alone, or preparation alone, usually is not enough.',
        },
      },
      {
        code: {
          title: 'Why the driver is guilty',
          kind: 'write',
          prompt: 'In three or four sentences, explain why a getaway driver who knew about a robbery and drove the car is guilty of it. Use the word “accomplice” and say why presence alone would not be enough.',
          starter: '',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Uses the word accomplice', uses: 'accomplice', flags: 'i' },
            { name: 'Mentions purpose, intent or knowing help', uses: 'purpose|intent|intended|knew|knowing', flags: 'i' },
            { name: 'Mentions mere presence', uses: 'presence|present|standing', flags: 'i' },
          ],
          hints: [
            'Say what the driver did, and what the driver knew.',
            'An accomplice helps with the purpose of the crime succeeding.',
            'A bystander who is only there, and gives no help, is not an accomplice.',
          ],
          solution: 'The driver is an accomplice, because he helped the robbery succeed by driving the getaway car. He knew about the plan and intended to help it, so he has both the help and the purpose the law requires. An accomplice is as guilty of the robbery as the person who took the money. Mere presence would not be enough, because a bystander gives no help and shares no purpose.',
          review: 'Look for accomplice, help plus purpose, the same liability as the principal, and the contrast with a bystander.',
          after: 'Clear and complete. Help plus purpose. That is the rule in four sentences.',
        },
      },
      { say: 'Next time: even a real crime may have a defense. We will look at self-defense, insanity and more, and at the rights every accused person has.' },
    ],
    recap: [
      'Attempt: intent plus a substantial step beyond preparation. A failed attempt is still a crime. Factual impossibility is no defense.',
      'Conspiracy: an agreement to commit a crime, with intent. A separate crime; in some courts, partners answer for each other’s foreseeable crimes.',
      'An accomplice helps a crime with the purpose of helping it succeed and is as guilty as the principal. Mere presence is not enough.',
    ],
    words: [
      { term: 'attempt', means: 'intending a crime and taking a substantial step toward it, short of completing it' },
      { term: 'mere preparation', means: 'getting ready to commit a crime; not enough, by itself, to be an attempt' },
      { term: 'solicitation', means: 'asking or urging another person to commit a crime' },
      { term: 'conspiracy', means: 'an agreement between two or more people to commit a crime' },
      { term: 'overt act', means: 'a step taken toward the plan; some conspiracy laws require one' },
      { term: 'accomplice', means: 'a person who intentionally helps another commit a crime' },
      { term: 'accessory after the fact', means: 'a person who helps someone escape or hide after a crime' },
    ],
    homework: {
      deed: 'Sort a news crime story into attempt, conspiracy or accomplice',
      how: 'Find a news story about a group crime or a failed one. Write who did what, then label each person: principal, accomplice, conspirator, or none. Say which element decided it. Five or six lines.',
      link: 'https://www.law.cornell.edu/wex/attempt',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law202-4',
    title: 'Defenses and the rights of the accused',
    minutes: 14,
    goals: [
      'Apply self-defense: a real threat, an imminent one, and a fitting response',
      'Name the main defenses and what each one claims',
      'Say what Miranda, the right to a lawyer and the Fourth Amendment protect',
    ],
    steps: [
      {
        say: 'We have studied what the state must prove. Today: what the defense may argue, and the rights an accused person holds before any trial starts.',
        board: {
          title: 'Lesson 4: Defenses and Rights',
          lines: [
            'Justification: the act was right (self-defense)',
            'Excuse: the act was wrong, but the person is not to blame',
            'Rights: search, silence, a lawyer, a fair trial',
            'What to do in a police stop',
          ],
        },
      },
      { say: 'A defense does not deny that something happened. It says that the law should not punish it. There are two big families: justifications, and excuses.' },
      {
        say: 'Self-defense is the best known justification. It has a fixed shape.',
        board: {
          title: 'Self-defense',
          lines: [
            'A reasonable belief that unlawful force is coming NOW',
            'Force no greater than needed: proportional',
            'Deadly force only against a threat of death or serious harm',
            'Retreat: a duty in some states; “stand your ground” in many',
            'The one who started the fight usually loses the defense',
          ],
        },
      },
      { say: 'Notice “reasonable belief.” You may be wrong about the danger. If the belief was reasonable, you can still be protected, even against a fake gun.' },
      {
        check: {
          ask: 'During an argument, an unarmed man shoves Lee once and steps back. Lee draws a gun and shoots him. Does self-defense likely succeed?',
          replies: ['Yes — any shove permits any response', 'No — deadly force is out of proportion to a shove', 'Yes — he started it', 'Yes, because Lee was frightened'],
          right: 1,
          why: 'Force must fit the threat. A shove is not a threat of death or serious injury, so deadly force is excessive. Lee might use reasonable, lesser force.',
        },
      },
      { say: 'Excuses admit the wrong but say he is not to blame. Insanity: mental illness left him unable to grasp the act or know it was wrong (M’Naghten).' },
      { say: 'Duress: you were threatened with death or serious injury unless you committed the crime. Entrapment: police talked an unwilling person into it.' },
      {
        say: 'Know what does not work. These surprise people.',
        board: {
          title: 'Weak or no defenses',
          lines: [
            '“I did not know it was illegal”: mistake of law is no defense',
            'But an honest mistake of FACT can erase the mental state',
            'Voluntary drunkenness: rarely a defense; at most, it may',
            '   negate a specific intent in some states',
            'Insanity is rarely raised, and hard to prove',
          ],
        },
      },
      {
        solve: {
          title: 'Name the defense',
          prompt: 'A stranger holds a gun to Sam’s head and orders him to drive a getaway car, or be shot. Sam drives. In one word, which defense does Sam raise?',
          answer: 'duress',
          accept: ['Duress', 'coercion'],
          hints: [
            'Sam did a wrongful act. He is not claiming he was right to do it.',
            'The reason is a threat of death from someone else.',
            'A crime done under threat of immediate death or serious harm: duress.',
          ],
          solution: 'Sam acted because of an immediate threat of death. That is duress, an excuse: the act was wrong, but his will was overborne. In most states it is not a defense to murder.',
          after: 'Yes. Duress excuses the person. It does not make the act right.',
        },
      },
      {
        check: {
          ask: 'Pat is charged with selling a regulated item without a license and says, “I did not know a license was required.” Does that clear Pat?',
          replies: ['Yes, any mistake clears you', 'No — not knowing the law is no defense', 'Yes, if Pat really believed it', 'Only if Pat was sober'],
          right: 1,
          why: 'Ignorance of the law is no defense. An honest mistake of FACT can matter when it erases the mental state, like taking the wrong umbrella. A mistake about the law does not.',
        },
      },
      { say: 'Now the rights of the accused. The Bill of Rights has several, starting with the Fourth Amendment: no unreasonable searches or seizures.' },
      {
        say: 'This is the practical core. Learn these, and learn them cold.',
        board: {
          title: 'The rights of the accused',
          lines: [
            '4th: no unreasonable search; warrants need probable cause',
            '   Illegally found evidence is usually excluded (Mapp, 1961)',
            '5th: no one forced to be a witness against himself',
            '6th: a speedy, public trial by jury; a lawyer (Gideon, 1963)',
            '8th: no excessive bail; no cruel and unusual punishment',
          ],
        },
      },
      { say: 'Miranda comes from the Fifth Amendment. Before questioning you in custody, police must warn you of your rights. The card is on my table.' },
      {
        lab: {
          title: 'The Miranda card: does it apply?',
          at: 0,
          intro: 'Come to the demonstration table. The Miranda card is here. Let’s test when the warnings are required, and when they are not.',
          steps: [
            {
              do: 'Read the card',
              see: 'You have the right to remain silent. Anything you say can be used against you. You have the right to a lawyer. If you cannot afford one, one will be provided. Police must give these before custodial interrogation.',
            },
            {
              do: 'Try a traffic stop',
              ask: 'An officer stops a car and asks, “Do you know how fast you were going?” No warnings were given. Is the answer excluded?',
              replies: ['Yes — warnings are always required', 'No — a routine stop is not custody, so Miranda does not apply', 'Yes — he was seized'],
              right: 1,
              why: 'Miranda applies to custodial interrogation: formal arrest or its equivalent, plus questioning. A brief traffic stop is not custody.',
            },
            {
              do: 'Try an arrest',
              ask: 'A suspect is handcuffed in a squad car and questioned about a burglary, with no warnings. Result?',
              replies: ['His statements are usually not admissible in the state’s case', 'Nothing; it is fine', 'The case is dismissed'],
              right: 0,
              why: 'He is in custody and being interrogated. Unwarned answers generally cannot be used against him at trial. The whole case is not thrown out.',
            },
            {
              do: 'Try a lawyer request',
              ask: 'A suspect says, “Maybe I should talk to a lawyer.” Does police questioning have to stop?',
              replies: ['Yes, always', 'Not necessarily — the request must be clear, not ambiguous', 'No, because he has no right to one'],
              right: 1,
              why: 'Under Davis v. United States (1994), the request must be unambiguous. So the safe move is a clear statement: “I want a lawyer.”',
            },
          ],
          record: 'In your own words: what two things must be true before Miranda warnings are required?',
          after: 'Custody and interrogation. Remember the pair. And remember: say your rights out loud and clearly.',
        },
      },
      { say: 'A police stop. This is general information, not legal advice. Stay calm, keep your hands visible, do not run or resist. You can fight it in court.' },
      { say: 'Ask, “Am I free to go?” If yes, leave. Say, “I do not consent to a search.” It will not stop a lawful search, but it can help you in court later.' },
      { say: 'To stop questioning, say it clearly: “I am invoking my right to remain silent. I want a lawyer.” Then stop talking. Silence alone may not count.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “If the police did not read me my rights, my case gets dismissed.” What would you say?',
          look: ['custody', 'interrogation', 'statements', 'excluded', 'Miranda'],
          model: 'Not quite. Miranda warnings are required only for custodial interrogation. If police skip them then, the statements usually cannot be used against him, but the case is not thrown out, and other evidence can still be used. And no warning is needed at all if there is no custody or no questioning.',
        },
      },
      {
        code: {
          title: 'What to say',
          kind: 'write',
          prompt: 'Write the exact words you would say in a police stop to protect your rights: stay silent, ask for a lawyer, and decline a search. Three to five sentences.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says you remain silent', uses: 'remain silent|right to silence|silent', flags: 'i' },
            { name: 'Asks for a lawyer', uses: 'lawyer|attorney', flags: 'i' },
            { name: 'Declines a search', uses: 'consent', flags: 'i' },
          ],
          hints: [
            'Say it clearly and politely. Officers listen for a clear statement.',
            'Include the phrase for silence and the phrase for a lawyer.',
            'Add that you do not consent to a search, then ask whether you are free to go.',
          ],
          solution: 'Officer, I am invoking my right to remain silent. I want a lawyer before I answer any questions. I do not consent to a search of my car or my belongings. Am I free to go?',
          review: 'Look for a clear statement of silence, a clear request for a lawyer, a clear refusal of consent, and a calm, polite tone.',
          after: 'Short, clear and calm. Keep it somewhere you can remember. Then hope you never need it.',
        },
      },
      { say: 'That ends Criminal Law. You can test a crime against its elements, name its family, and know what the accused may say and do. Good work.' },
    ],
    recap: [
      'Self-defense: reasonable belief of imminent unlawful force, and force that fits. Duress and insanity excuse; mistake of law is no defense.',
      'The Fourth, Fifth, Sixth and Eighth Amendments protect the accused: from illegal searches and forced self-incrimination; a lawyer, a fair trial.',
      'Miranda applies to custodial interrogation. To use your rights, say them clearly: silence, a lawyer, and no consent to a search.',
    ],
    words: [
      { term: 'self-defense', means: 'using reasonable force against an imminent unlawful threat' },
      { term: 'duress', means: 'an excuse: a crime committed because of a threat of death or serious harm' },
      { term: 'entrapment', means: 'a defense when police induce a person not already inclined to commit a crime' },
      { term: 'probable cause', means: 'a fair probability, based on facts, that a crime occurred or evidence is in a place' },
      { term: 'exclusionary rule', means: 'evidence gained by violating the Constitution is usually not allowed at trial' },
      { term: 'Miranda warnings', means: 'the warnings police must give before custodial questioning' },
      { term: 'custodial interrogation', means: 'police questioning of a person under arrest, or held in a way much like an arrest' },
    ],
    homework: {
      deed: 'Write your own police-stop card and read your state’s rules',
      how: 'On one index card, write: stay calm, hands visible; “Am I free to go?”; “I do not consent to a search”; “I am invoking my right to remain silent. I want a lawyer.” Then read your state’s ACLU “know your rights” page and note one thing that differs.',
      link: 'https://www.aclu.org/know-your-rights',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bartender knows a customer is very drunk and about to drive, yet hands back his keys, hoping he is fine. The customer crashes. Which mental state is closest?',
    replies: ['Recklessly: he consciously ignored a substantial risk', 'Purposely', 'Negligently: he did not notice the risk', 'Strict liability'],
    right: 0,
    why: 'He saw the risk and went ahead anyway. Reckless is conscious disregard; negligence is failing to notice what a reasonable person would.',
  },
  {
    ask: 'A prosecutor proves every element of a crime except the defendant’s intent. What is the result?',
    replies: ['Guilty; the act is the main part', 'The jury may assume the intent', 'The defendant must prove he lacked intent', 'Not guilty; every element must be proved beyond a reasonable doubt'],
    right: 3,
    why: 'The state must prove every element. A missing element defeats the charge, and the defendant never has to prove his innocence.',
  },
  {
    ask: 'Jo is a bystander who sees a stranger drowning in a pond. She is a good swimmer and does nothing. Is she guilty of a crime in most states?',
    replies: ['Yes — failing to act is always a crime', 'No — a stranger has no general legal duty to rescue', 'Yes — she could have helped', 'Yes, of manslaughter'],
    right: 1,
    why: 'Omission is a crime only where there is a legal duty, such as a parent’s. A stranger has no general duty to rescue, though a few states carve out exceptions.',
  },
  {
    ask: 'Taylor sees a coworker shove Taylor’s friend, then pulls out a gun and shoots the coworker on the spot in a sudden fury. No other facts. What is the most likely outcome?',
    replies: ['Self-defense; any response is justified', 'Not a crime', 'Likely murder or manslaughter: deadly force against a shove is not proportional', 'Duress'],
    right: 2,
    why: 'Deadly force may answer only a threat of death or serious injury. At best, a sudden-provocation argument might reduce murder to manslaughter.',
  },
  {
    ask: 'Robbers plan a store holdup. During it, a robber’s gun fires by accident and kills the clerk. Why can the robber be charged with murder in many states?',
    replies: ['Robbery is always murder', 'The gun was loaded', 'Felony murder: a death during a dangerous felony counts as murder', 'Accidents are always murder'],
    right: 2,
    why: 'Under the felony murder rule, the intent to commit the dangerous felony replaces the intent to kill.',
  },
  {
    ask: 'A treasurer is trusted to hold a club’s dues and secretly spends part of the money on herself. Which crime is the classic fit?',
    replies: ['Robbery', 'Burglary', 'Attempted murder', 'Embezzlement'],
    right: 3,
    why: 'She lawfully held the money and then converted it. Larceny requires taking from another’s possession. Many states fold all this into one crime, theft.',
  },
  {
    ask: 'A man sneaks into a neighbor’s empty garage at night to steal a bike, and leaves when he hears a noise, taking nothing. Which crime is already complete?',
    replies: ['Burglary: unlawful entry with intent', 'Robbery', 'Larceny', 'Nothing: no theft occurred'],
    right: 0,
    why: 'Burglary is complete on unlawful entry with the intent to commit a crime. Nothing has to be taken.',
  },
  {
    ask: 'Two people agree to rob a bank, and one buys a ski mask. They are arrested before leaving home. What is the strongest charge?',
    replies: ['Attempted robbery', 'Robbery', 'Conspiracy: they agreed, with intent, and took a step', 'No charge possible'],
    right: 2,
    why: 'Buying a mask is probably mere preparation, so there is no attempt. But the agreement, plus an overt act where one is required, makes a conspiracy.',
  },
  {
    ask: 'Nina knows a friend plans to commit a burglary and, to help it succeed, lends him bolt cutters. She never goes near the house. What is Nina’s status?',
    replies: ['Innocent; she never entered', 'An accessory after the fact', 'Guilty only of a minor offense', 'An accomplice, liable for the burglary'],
    right: 3,
    why: 'She helped on purpose before the crime. An accomplice is guilty of the crime itself. Only after-the-fact help is treated as a separate, lesser offense.',
  },
  {
    ask: 'An officer in a patrol car asks a man in handcuffs about a theft, without warnings. At trial, what likely happens to his answers?',
    replies: ['They come in; warnings are optional', 'They are usually kept out of the state’s case, for want of Miranda warnings', 'The whole case is dismissed', 'The judge treats the answers as a confession'],
    right: 1,
    why: 'He was in custody and interrogated. Unwarned statements generally cannot be used against him, but the case does not end, and other evidence may still be used.',
  },
];
