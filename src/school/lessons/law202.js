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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law202-5',
    title: 'Elements charts: proving what was on someone’s mind',
    minutes: 13,
    goals: [
      'Build an elements chart: each element, the fact that proves it, the gap',
      'Prove a mental state from circumstances, since no one can open a head',
      'Find the weakest element, which decides the case',
    ],
    steps: [
      {
        say: 'Unit one gave you the parts of a crime. Now we practice until you can take any statute and facts and test them fast. The tool is an elements chart.',
        board: {
          title: 'LAW 202 · Lesson 5: The Elements Chart',
          lines: [
            'Column 1: each element of the statute',
            'Column 2: the fact that proves it',
            'Column 3: the gap, if there is one',
            'The weakest element decides the case',
          ],
        },
      },
      { say: 'A case. Jess buys a laptop for forty dollars from a man in a parking lot. He says it fell off a truck. It is worth about nine hundred. It was stolen.' },
      { say: 'Watch what the chart does to this messy story. It turns it into four small questions that you can answer one at a time.' },
      {
        say: 'The crime is receiving stolen property. Wording differs by state, but most statutes have these four parts.',
        board: {
          title: 'Receiving stolen property',
          lines: [
            'The property was stolen',
            'The defendant received or possessed it',
            'She knew or believed it was stolen',
            'She intended to deprive the owner of it',
          ],
        },
      },
      { say: 'The first two are facts a report and a witness can prove. The third is in her head. Nobody can open a head, so we prove it from circumstances.' },
      {
        say: 'Juries infer a mental state from what a person did, said, paid and hid. These are the usual clues.',
        board: {
          title: 'Evidence of what someone knew',
          lines: [
            'A price far below the real value',
            'What the seller said, or the way he said it',
            'Lying, hiding the item, or changing a story',
            'An odd time or place for the deal',
            'No receipt, no papers, no way to check',
          ],
        },
      },
      { say: 'Forty dollars for nine hundred, in a parking lot, on a story about a truck. That is strong circumstantial proof that Jess believed it was stolen.' },
      {
        check: {
          ask: 'A man buys a bike for twenty dollars from a stranger who says, “Don’t ask where it came from.” Which fact is the best proof he believed it was stolen?',
          replies: ['The bike was a common brand', 'The price and the seller’s “don’t ask”', 'He paid in cash', 'He rides every weekend'],
          right: 1,
          why: 'A price far below value, plus a seller telling him not to ask, points straight at belief. A common brand, cash and a hobby fit an innocent purchase just as well.',
        },
      },
      { say: 'One more idea: willful blindness. If you strongly suspect and deliberately avoid finding out, courts treat you as knowing. Carelessness is not enough.' },
      {
        say: 'Here is how you build the chart, in order.',
        board: {
          title: 'Building the chart',
          lines: [
            '1. Copy the statute’s words',
            '2. Split them into separate elements',
            '3. Next to each, write the facts that prove it',
            '4. Mark every row with no proof: a gap',
            '5. The weakest row is where the fight will be',
          ],
        },
      },
      {
        lab: {
          title: 'Build the chart for Jess',
          at: 0,
          intro: 'Come to the demonstration table. We will fill in the chart for Jess one row at a time, the way a prosecutor’s assistant does.',
          steps: [
            {
              do: 'Fill in row one: stolen',
              ask: 'What proves the laptop was stolen?',
              replies: ['A police report matching its serial number to a theft', 'Jess’s belief that it was stolen', 'The low price'],
              right: 0,
              why: 'Row one is a fact about the laptop, so you prove it with a report or the owner. Jess’s belief belongs in row three.',
            },
            {
              do: 'Fill in row two: received',
              see: 'Jess handed over forty dollars and took the laptop home. Her own text message says, “Got a laptop!” Row two has solid proof.',
            },
            {
              do: 'Fill in row three: knowledge',
              ask: 'Which pair of facts best fills the knowledge row?',
              replies: ['She owns other electronics', 'The $40 price and the “fell off a truck” story', 'She works at a school'],
              right: 1,
              why: 'The price and the seller’s story are what a jury infers belief from. The other facts say nothing about what she thought.',
            },
            {
              do: 'Test a changed fact',
              ask: 'Suppose the laptop was the seller’s own and was never stolen. Which row now fails?',
              replies: ['Row one: it was not stolen', 'Row two: she did not receive it', 'Row three: she did not know'],
              right: 0,
              why: 'Without stolen property there is nothing to receive. Her belief might support an attempt in some states, but the receiving charge itself fails.',
            },
          ],
          record: 'In your own words: which row of Jess’s chart would a defense lawyer attack first, and why?',
          after: 'Good. The chart shows you in one glance where the case is strong and where it can break.',
        },
      },
      {
        solve: {
          title: 'Find the weak row',
          prompt: 'A chart for receiving stolen property shows: stolen, proved by the owner; received, proved by video; intent to deprive, proved by her keeping it. For knowledge, the only fact is that she paid $400 for a phone worth $450. Which element is weakest? Answer in one word: knowledge, stolen or received.',
          answer: 'knowledge',
          accept: ['knowing', 'the knowledge row'],
          hints: [
            'Look for the row with the thinnest proof.',
            'Paying $400 for a $450 phone is a small discount, not a sign of a bargain too good to be true.',
            'The weak row is about what she believed: knowledge.',
          ],
          solution: 'Three rows have direct proof. Knowledge rests on a price only 11% under value, which is a normal sale price. That proves almost nothing about belief, so knowledge is the weak row.',
          after: 'Right. Finding the weak row is half of the job, for either side.',
        },
      },
      { say: 'A defense lawyer reads the same chart from the other side. She looks for the weakest row, and spends her time there.' },
      { say: 'A common mistake is charting everything the defendant did. Chart what the statute requires. A fact that fits no row may not matter to guilt.' },
      {
        check: {
          ask: 'You finish a chart and one element has no supporting fact. What does that tell you?',
          replies: ['Nothing yet; skip that row', 'The charge is probably proved anyway', 'There is a gap: find more proof or expect that charge to fail', 'The defendant must fill the gap'],
          right: 2,
          why: 'An empty row means the state cannot yet prove that element. It must find more evidence, or that charge fails. The burden never moves to the defendant.',
        },
      },
      { say: 'Prosecutors do this before they file. If a row is empty and cannot be filled, the honest choice is a lesser charge, or none.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Think of a crime from a show or the news. Write its elements as rows, and mark the row hardest to prove.',
          example: 'Burglary: unlawful entry, a building, intent to commit a crime inside. Intent is hardest to prove.',
        },
      },
      { say: 'Next we practice the big crimes on harder facts: how a charge is graded, and what a jury may convict of instead.' },
    ],
    recap: [
      'An elements chart has three columns: the element, the fact that proves it, and the gap. The weakest row is where a case is won or lost.',
      'A mental state is proved from circumstances: price, words, hiding, lying, and willful blindness when someone avoids the truth on purpose.',
      'Chart what the statute requires, not everything the defendant did. An empty row means that charge cannot yet be proved.',
    ],
    words: [
      { term: 'elements chart', means: 'a table of each element of a crime, the facts that prove it, and the gaps' },
      { term: 'circumstantial evidence', means: 'facts from which a conclusion is inferred, rather than direct proof' },
      { term: 'willful blindness', means: 'deliberately avoiding the truth so as not to know it; treated as knowledge' },
      { term: 'inference', means: 'a conclusion a jury may reasonably draw from proven facts' },
      { term: 'receiving stolen property', means: 'knowingly taking or holding property one knows or believes is stolen' },
    ],
    homework: {
      deed: 'Make an elements chart for one crime from your state’s code',
      how: '1. Pick theft, assault or trespass. 2. Find the statute on your state legislature’s website and copy its words. 3. Split it into elements, one per row. 4. Make up a short set of facts and fill the second column. 5. Mark the weakest row. Keep the chart; you will reuse the method.',
      link: 'https://www.law.cornell.edu/wex/mens_rea',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law202-6',
    title: 'Grading the charge: degrees, value and lesser offenses',
    minutes: 13,
    goals: [
      'Work out the grade of a theft from the value of what was taken',
      'Say which lesser offense a jury may convict of when one element fails',
      'Avoid the usual grading mistakes',
    ],
    steps: [
      {
        say: 'The same facts can fit several charges. Today we practice choosing, and grading, the charge that the proof will support.',
        board: {
          title: 'Lesson 6: Grading the Charge',
          lines: [
            'One set of facts, several possible charges',
            'Grade by value, weapon, injury, or mental state',
            'The jury may convict of a lesser included offense',
            'Charge what the proof will support',
          ],
        },
      },
      {
        say: 'Start with value. Most states split theft into petty and grand at a dollar line, and the line moves by state. Check yours.',
        board: {
          title: 'Grading theft by value',
          lines: [
            'Below the line: petty theft, a misdemeanor',
            'At or above: grand theft, a felony',
            'Example line: $1,000 (varies by state)',
            'Value = fair market value where and when it was taken',
          ],
        },
      },
      { say: 'Fair market value is what a willing buyer would pay that day. Not the thief’s price, not what the owner paid years ago, and not its sentimental worth.' },
      { say: 'Items taken in one visit, from one place, in one plan, usually count as one theft. You add them up, so three small items can make a felony.' },
      {
        solve: {
          title: 'Add up the value',
          prompt: 'In one visit to a store, a defendant takes a jacket worth $380, shoes worth $450 and a belt worth $220, all as part of one plan. In a state whose grand theft line is $1,000, what is the total value of the theft, in dollars?',
          answer: 1050,
          unit: 'dollars',
          accept: ['$1,050', '1050.00'],
          hints: [
            'Items from one place and one plan are added together.',
            '380 + 450 is 830. Then add the belt.',
            '830 + 220 = 1,050.',
          ],
          solution: 'Taken in one plan, the items are one theft: 380 + 450 + 220 = $1,050. That is over the $1,000 line, so in this state it is grand theft, a felony.',
          after: 'Yes. Total $1,050, so grand theft. Each item alone would have been petty.',
        },
      },
      {
        check: {
          ask: 'A man steals a used guitar. He sells it for $150, but a fair buyer would have paid $900. In a state with a $1,000 line, which value counts?',
          replies: ['$900, the fair market value', '$150, what he got', '$1,000, the line itself', 'What the owner feels it was worth'],
          right: 0,
          why: 'Value means fair market value, not the thief’s price. Here $900 is below $1,000, so it is petty theft in this state.',
        },
      },
      {
        say: 'Now lesser included offenses. The jury may convict of a lesser crime whose elements are all contained in the greater one.',
        board: {
          title: 'Lesser included offenses',
          lines: [
            'Murder: lesser = voluntary or involuntary manslaughter',
            'Robbery: lesser = larceny (the force is not proved)',
            'Burglary: lesser = trespass (the intent is not proved)',
            'Greater crime = lesser crime + one more element',
          ],
        },
      },
      { say: 'Think of it as subtraction. Remove the element the state cannot prove, and see what crime is left. That is the lesser offense.' },
      {
        lab: {
          title: 'The judge’s desk: subtract the element',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has four verdicts to explain. In each, one element failed. Name what is left.',
          steps: [
            {
              do: 'Robbery charged, no force proved',
              ask: 'The jury believes the defendant took a wallet but finds no force or threat. What is left?',
              replies: ['Larceny', 'Burglary', 'Nothing'],
              right: 0,
              why: 'Robbery is larceny plus force or threat. Take the force away and the larceny remains, so the jury can convict of that.',
            },
            {
              do: 'Burglary charged, no intent proved',
              ask: 'A man was found inside a closed shop at night, but the jury doubts he meant to commit any crime. What is left?',
              replies: ['Robbery', 'Trespass: an unlawful entry', 'Theft'],
              right: 1,
              why: 'Burglary is unlawful entry plus the intent to commit a crime. Without the intent, the unlawful entry remains, which is trespass.',
            },
            {
              do: 'Murder charged, heat of passion',
              ask: 'The jury finds an intentional killing in sudden rage after serious provocation. What is the verdict?',
              replies: ['Murder in the first degree', 'Voluntary manslaughter', 'Not guilty'],
              right: 1,
              why: 'Heat of passion lowers an intentional killing from murder to voluntary manslaughter. It is still a serious crime.',
            },
            {
              do: 'Murder charged, a reckless death',
              ask: 'The jury finds the defendant recklessly caused a death but did not intend it and did not show extreme disregard for life. What is left in many states?',
              replies: ['Involuntary manslaughter', 'Voluntary manslaughter', 'Attempted murder'],
              right: 0,
              why: 'A death caused by recklessness or gross negligence, without malice, is involuntary manslaughter in most states.',
            },
          ],
          record: 'In your own words: how do you find the lesser included offense of a crime?',
          after: 'That is the method: subtract the element that failed, and see what is left.',
        },
      },
      { say: 'Degrees of murder work the same way. Premeditation raises the grade, and provocation can lower it to manslaughter.' },
      { say: 'Why does this matter? If only the greater crime is charged and one element fails, the state loses everything. A lesser option is a middle road.' },
      { say: 'Assault is graded too. Simple assault is minor harm. Aggravated assault involves a weapon or serious injury, and carries far more time.' },
      {
        say: 'Four grading mistakes to avoid. Learn them now.',
        board: {
          title: 'Common grading mistakes',
          lines: [
            'Using the price paid instead of fair market value',
            'Counting items from separate days as one theft',
            'Charging the top crime when a mental state is thin',
            'Forgetting your state’s own line or definitions',
          ],
        },
      },
      {
        check: {
          ask: 'A defendant steals a $600 bike on Monday and a $700 bike on Friday, in unrelated incidents. In a state with a $1,000 line, how are they graded?',
          replies: ['As one grand theft, $1,300', 'As two separate petty thefts', 'As one burglary', 'They cannot be charged'],
          right: 1,
          why: 'Separate incidents are separate thefts. Adding is for items taken in one plan. Each is under the line, so each is petty theft.',
        },
      },
      { say: 'Grade matters to everyone in a case. Felony or misdemeanor changes the bail, the plea offer, and what a conviction costs for years.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, explain what a lesser included offense is and why a prosecutor might want the jury to have one.',
          look: ['lesser', 'element', 'jury', 'convict'],
          model: 'A lesser included offense is a crime whose elements are all part of a greater crime. If the jury doubts one element of the greater crime, it can still convict of the lesser one, so the case does not end in a complete acquittal.',
        },
      },
      { say: 'Next, defenses on harder facts: when force is reasonable, and when it is not.' },
    ],
    recap: [
      'Theft is graded by fair market value, with a line that varies by state. Items taken in one plan are added together.',
      'A lesser included offense is the greater crime minus one element. If that element fails, the jury may convict of what is left.',
      'Do not grade by the price the thief got, do not add separate incidents, and do not charge the top crime on thin proof.',
    ],
    words: [
      { term: 'fair market value', means: 'what a willing buyer would pay a willing seller for the item, when and where it was taken' },
      { term: 'grand theft', means: 'theft at or above the state’s dollar line; usually a felony' },
      { term: 'petty theft', means: 'theft below the state’s dollar line; usually a misdemeanor' },
      { term: 'lesser included offense', means: 'a crime whose elements are all contained in a greater crime' },
      { term: 'acquittal', means: 'a verdict of not guilty' },
    ],
    homework: {
      deed: 'Find your state’s theft grades and test them on three cases',
      how: '1. Search “[your state] theft statute” on your legislature’s site. 2. Write down the dollar line between a misdemeanor and a felony, and any other grades. 3. Make up three theft cases worth different amounts and write the grade of each. 4. Add one case with two items taken in one plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law202-7',
    title: 'Defenses on harder facts: self-defense and its cousins',
    minutes: 14,
    goals: [
      'Run the questions of a self-defense claim in order on a fresh case',
      'Tell necessity, duress and intoxication apart, and know their limits',
      'Write a short, tight analysis that reaches a conclusion',
    ],
    steps: [
      {
        say: 'Unit one introduced the defenses. Today you use them on hard facts. A defense admits what happened and says it was justified or excused.',
        board: {
          title: 'Lesson 7: Defenses in Practice',
          lines: [
            'Justification: the act was right here (self-defense)',
            'Excuse: the act was wrong, but he is not to blame (insanity)',
            'Failure of proof: an element is missing (mistake)',
            'Test the defense one question at a time',
          ],
        },
      },
      {
        say: 'Self-defense is a sequence of questions. Take them in order, and the answer usually falls out.',
        board: {
          title: 'Self-defense: the questions',
          lines: [
            '1. Was there an unlawful threat? Is it imminent?',
            '2. Did he honestly and reasonably believe it?',
            '3. Was the force proportional to the threat?',
            '4. Was he the first aggressor? Did he withdraw?',
            '5. Was retreat required in his state?',
          ],
        },
      },
      { say: 'Proportional means deadly force only against a threat of death or serious injury. A shove does not answer a knife, but it does not license one either.' },
      { say: 'Case one. In a parking lot argument, Lee is shoved. He pulls a knife and stabs the man. Run the questions: the force is far past the threat.' },
      {
        check: {
          ask: 'A man shoves Lee in a parking lot argument and walks away. Lee stabs him in the back with a knife. Is this self-defense?',
          replies: ['Yes; he was shoved first', 'No; the force was disproportionate and the threat was over', 'Yes; Lee believed he was in danger', 'Only if Lee had no lawyer'],
          right: 1,
          why: 'A shove is not a threat of death, and the man was leaving. Deadly force must answer a deadly threat that is imminent. Neither is true here.',
        },
      },
      {
        say: 'Now the other defenses. Each has a narrow shape and a hard limit.',
        board: {
          title: 'Other defenses and their limits',
          lines: [
            'Necessity: a lesser harm to avoid a greater one, no legal option',
            'Duress: a threat of death or serious harm forces the act',
            'Duress is no defense to murder in most states',
            'Voluntary intoxication: no excuse; may negate specific intent',
          ],
        },
      },
      { say: 'Necessity example: you break a cabin window to escape a blizzard that would kill you. The harm of the window is small, and nothing else would work.' },
      { say: 'Remember the line between justification and excuse. Self-defense says the act was right. Duress says the act was wrong, but forced.' },
      { say: 'Intoxication is a trap. Getting drunk by choice does not excuse a crime. It can matter only where a special intent is required. States differ.' },
      {
        lab: {
          title: 'The demonstration table: pick the defense',
          at: 0,
          intro: 'Come to the demonstration table. Four short cases. For each, say whether the defense works, and which question decides it.',
          steps: [
            {
              do: 'Case one: the bat',
              ask: 'A man swings a bat at Pat’s head on a dark street. Pat hits him with a heavy flashlight. Self-defense?',
              replies: ['It likely works: a deadly threat, imminent, reasonable force', 'It fails: Pat should have waited', 'It fails: Pat used a weapon'],
              right: 0,
              why: 'A swing at the head is a threat of serious harm and it is imminent. Answering with a flashlight is proportional.',
            },
            {
              do: 'Case two: the first aggressor',
              ask: 'Sam starts a fight by punching Ty. Ty fights back hard and Sam pulls a knife. Can Sam claim self-defense?',
              replies: ['Yes; Ty escalated', 'Generally not; Sam was the first aggressor, unless he withdrew', 'Yes; any knife threat counts'],
              right: 1,
              why: 'The first aggressor usually loses the claim, unless he clearly withdraws and says so. If the victim escalates to deadly force, the picture can change, so check your state.',
            },
            {
              do: 'Case three: the drunk',
              ask: 'Drew chose to drink heavily, then punched a stranger. He says he was too drunk to form intent. Likely result?',
              replies: ['Not guilty', 'No excuse for a simple assault; voluntary intoxication is rarely a defense', 'The charge is dropped to a ticket'],
              right: 1,
              why: 'Voluntary intoxication rarely excuses a crime. It may reduce a crime that needs a specific intent, but a simple assault usually does not.',
            },
            {
              do: 'Case four: the threat',
              ask: 'A gunman orders Wes to drive the getaway car, saying he will kill Wes’s family. Wes drives. Likely defense to the robbery?',
              replies: ['Duress, if the threat was real and there was no safe way out', 'None; a crime is a crime', 'Necessity'],
              right: 0,
              why: 'Duress fits a threat of death forcing the act. It would not cover a murder in most states, and it fails if Wes could have safely escaped.',
            },
          ],
          record: 'In your own words: why is the first aggressor treated differently?',
          after: 'Good. Four cases, four questions. In real work you ask them in the same order every time.',
        },
      },
      {
        say: 'One more caution. Insanity is a rare, hard defense, and the tests differ by state.',
        board: {
          title: 'Insanity: two common tests',
          lines: [
            'M’Naghten: did not know the act, or that it was wrong',
            'Model Penal Code: lacked substantial capacity to appreciate it',
            'The defendant often carries the burden of proof',
            'It is raised in very few cases, and wins in fewer',
          ],
        },
      },
      { say: 'Self-defense is different. Once raised, most states make the prosecution disprove it. Who proves what varies, so look it up.' },
      {
        check: {
          ask: 'Which of these is the best statement of what necessity requires?',
          replies: ['Any crime done for a good reason', 'A lesser harm chosen to avoid a greater one, when no legal option exists', 'A crime done while drunk', 'A crime ordered by a friend'],
          right: 1,
          why: 'Necessity is a choice of evils with no lawful way out. A good motive alone is not enough, and it is not available where the law has already made the choice.',
        },
      },
      { say: 'A defense that fails on one question fails. Run all the questions, and write down which one decided it.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Think of a case where someone used force. Run the five self-defense questions on it and note which one decides it.',
          example: 'A bar fight: no imminent deadly threat, so deadly force fails the proportionality question.',
        },
      },
      {
        code: {
          title: 'Write the analysis',
          kind: 'write',
          prompt: 'Lee is shoved in an argument and stabs the other man. In four to six sentences, say whether self-defense works. Use the words “proportional” and “imminent,” and give a conclusion.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “proportional” or “proportion”', uses: 'proportion', flags: 'i' },
            { name: 'Uses “imminent”', uses: 'imminent', flags: 'i' },
            { name: 'States a conclusion', uses: 'therefore|so |thus|conclude|likely|does not|fails', flags: 'i' },
          ],
          hints: [
            'Start by naming the threat Lee faced: a shove.',
            'Then compare the force: a knife is deadly, a shove is not.',
            'Finish with a conclusion in one clear sentence.',
          ],
          solution: 'Lee faced a shove, which is a minor, non-deadly force. Self-defense requires that the threat of serious harm be imminent, and a shove does not threaten death. It also requires that the force be proportional to the threat. A knife is deadly force, far past what a shove calls for. Therefore the claim likely fails, and Lee could be charged with a serious assault.',
          review: 'Look for the threat named, proportionality compared, imminence addressed, and one clear conclusion.',
          after: 'That is the shape of every good legal analysis: rule, facts, conclusion.',
        },
      },
      { say: 'Next time: a police stop, what the officer may and may not do, and what you should say.' },
    ],
    recap: [
      'Self-defense runs in order: imminent threat, reasonable belief, proportional force, no first aggression, and retreat where required.',
      'Necessity is a lesser harm chosen to avoid a greater one. Duress is a threat of death or serious harm, and no defense to murder in most states.',
      'Voluntary intoxication rarely excuses a crime. It may matter only where a special intent is required. States differ, so check yours.',
    ],
    words: [
      { term: 'proportional force', means: 'force no greater than the threat calls for' },
      { term: 'first aggressor', means: 'the person who started the fight; usually cannot claim self-defense' },
      { term: 'necessity', means: 'a defense: a lesser harm was chosen to avoid a greater one and no legal option existed' },
      { term: 'duress', means: 'a defense: a threat of death or serious harm forced the act' },
      { term: 'specific intent', means: 'an intent to bring about a particular further result, beyond the act itself' },
      { term: 'justification', means: 'a defense saying the act was right under the circumstances' },
    ],
    homework: {
      deed: 'Look up your state’s self-defense rule and test it on a case',
      how: '1. Search “[your state] self-defense law” and read your state’s statute or the official jury instruction. 2. Note whether it has a duty to retreat or a stand-your-ground rule. 3. Write a five-sentence case of your own and run the five questions on it. 4. Mark where your state differs from this lesson.',
      link: 'https://www.law.cornell.edu/wex/self-defense',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law202-8',
    title: 'Police stops, searches and what to say',
    minutes: 13,
    goals: [
      'Tell a conversation, a stop and an arrest apart, and what each needs',
      'Name the usual routes to a lawful search',
      'Say clearly, in words, the three things a person may say in a stop',
    ],
    steps: [
      {
        say: 'Rights matter most in the first five minutes, and you have to know them before you need them. This is education, not legal advice for your own case.',
        board: {
          title: 'Lesson 8: Stops, Searches, Words',
          lines: [
            'Three levels: talk, stop, arrest',
            'Each level needs more from the officer',
            'Searches: a warrant, or an exception',
            'What you say can matter more than what you do',
          ],
        },
      },
      {
        say: 'The Fourth Amendment bars unreasonable searches and seizures. The rule in practice has three levels.',
        board: {
          title: 'Three levels of contact',
          lines: [
            'Consensual talk: no suspicion needed; you may walk away',
            'Stop: reasonable suspicion of a crime (Terry v. Ohio, 1968)',
            'Arrest: probable cause that you committed a crime',
            'A stop is brief; an arrest takes you into custody',
          ],
        },
      },
      { say: 'Reasonable suspicion is specific facts, not a hunch. Probable cause is a fair probability that you did it. The second is more than the first.' },
      {
        check: {
          ask: 'An officer sees a man peering into car windows at night and trying door handles. At minimum, what does the officer have?',
          replies: ['Probable cause to arrest for murder', 'Reasonable suspicion, enough for a brief stop', 'Nothing; he must walk away', 'A right to search the man’s home'],
          right: 1,
          why: 'Specific facts, like trying door handles, give reasonable suspicion of a theft. That allows a brief stop. Arrest needs more, and no home search comes with a stop.',
        },
      },
      { say: 'In a lawful stop an officer may pat down outer clothing only if he reasonably thinks you may be armed and dangerous. Weapons, not drugs.' },
      {
        say: 'Now searches. A warrant from a judge is the default. These are the common exceptions.',
        board: {
          title: 'Ways a search can be lawful',
          lines: [
            'A warrant, based on probable cause',
            'Your consent (you may refuse)',
            'Plain view: in sight where the officer lawfully stands',
            'Search incident to a lawful arrest',
            'A car, with probable cause; and emergencies',
          ],
        },
      },
      { say: 'Consent is the one you control. Say yes and the officer needs nothing else. Say no, clearly and calmly, and he must find another route.' },
      { say: 'Never physically resist, even an unlawful search. Say your words, and fight it later in court, with a lawyer.' },
      { say: 'A stop is not the place to argue the facts or explain yourself. Everything you say can be used. Argue later, with your lawyer.' },
      {
        lab: {
          title: 'The judge’s desk: which level is it?',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has four street scenes. For each, say what level of contact it is, and what the officer needs.',
          steps: [
            {
              do: 'Scene one: the question',
              ask: 'An officer on a sidewalk says hello and asks where you are headed. You are free to go. What is this?',
              replies: ['An arrest', 'A consensual encounter', 'A search'],
              right: 1,
              why: 'If you are free to walk away, it is a conversation, and no suspicion is needed. The test is whether a reasonable person would feel free to leave.',
            },
            {
              do: 'Scene two: the car',
              ask: 'An officer stops a car for a broken tail light and asks to look in the trunk. The driver says, “I do not consent to a search.” What now?',
              replies: ['The officer may search anyway', 'The officer needs a warrant, probable cause, or another exception', 'The driver is under arrest'],
              right: 1,
              why: 'A tail light justifies the stop, not a trunk search. Without consent the officer needs probable cause, a warrant or another exception.',
            },
            {
              do: 'Scene three: the pat-down',
              ask: 'In a lawful stop, an officer pats the outer clothing and feels a hard, gun-shaped object. Is that allowed?',
              replies: ['No; frisks are never allowed', 'Yes; he reasonably believed the man was armed', 'Only with a warrant'],
              right: 1,
              why: 'A frisk for weapons is allowed when the officer reasonably suspects the person is armed and dangerous. It is limited to what could be a weapon.',
            },
            {
              do: 'Scene four: the handcuffs',
              ask: 'A man is handcuffed in a patrol car and asked, “Where did you hide it?” No warnings were given. What rule applies?',
              replies: ['Nothing; talk is always allowed', 'Miranda: custody plus questioning needs warnings', 'The Fourth Amendment forbids the question'],
              right: 1,
              why: 'Custody plus interrogation brings Miranda from lesson 4. Without warnings, his answers are generally kept out of the state’s case.',
            },
          ],
          record: 'In your own words: what is the difference between reasonable suspicion and probable cause?',
          after: 'Good. Three levels, and you can name each at a glance.',
        },
      },
      {
        say: 'Now the words. Under pressure, vague words fail. The Supreme Court requires you to say clearly that you want a lawyer, or are staying silent.',
        board: {
          title: 'Three clear sentences',
          lines: [
            '“Am I free to go?”  (to learn if it is a stop)',
            '“I do not consent to any searches.”',
            '“I want a lawyer. I am staying silent.”',
            'Calm voice. Hands visible. Do not lie. Do not run.',
          ],
        },
      },
      { say: 'Silence alone may not protect you before arrest. You must say you are using your right. “Maybe I should get a lawyer” can be treated as too vague.' },
      { say: 'Some states have stop-and-identify laws: in a lawful stop you must give your name. Check yours. Never lie to officers; false statements can be crimes.' },
      {
        solve: {
          title: 'How many are clear?',
          prompt: 'Four things a person says in a stop: (a) “I want a lawyer.” (b) “Maybe I need a lawyer?” (c) “I do not consent to a search.” (d) “I guess I do not want to talk.” How many of the four are clear, direct statements of a right?',
          answer: 2,
          hints: [
            'A clear statement is direct and has no hedge word.',
            'Hedges: “maybe,” “I guess,” a question mark.',
            'Only (a) and (c) are clear.',
          ],
          solution: 'Statements (b) and (d) use “maybe” and “I guess,” which courts can treat as unclear. Statements (a) and (c) are plain: two clear statements.',
          after: 'Two. Be plain. Short sentences protect you better than polite hints.',
        },
      },
      {
        check: {
          ask: 'An officer asks to look through your backpack. You want to refuse. Which reply is clearest?',
          replies: ['“I would rather you didn’t, if that is okay.”', '“I do not consent to a search.”', '“Why do you want to?”', 'Silence, and look away'],
          right: 1,
          why: 'A plain, calm refusal is a clear statement of the right. Polite hints, questions and silence leave the officer room to treat it as permission.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own three sentences for a police stop, in your own voice, and say them aloud once.',
          example: 'Am I free to go? I do not consent to any searches. I want a lawyer, and I am staying silent.',
        },
      },
      { say: 'Practice makes the words come out right when your heart is racing. Say them aloud until they are boring.' },
      { say: 'Unit three takes you into the work: how prosecutors and defenders use all of this on real files.' },
    ],
    recap: [
      'Three levels: a consensual talk (you may leave), a stop on reasonable suspicion, and an arrest on probable cause.',
      'A search needs a warrant or an exception: consent, plain view, arrest, a car with probable cause, or an emergency. You may refuse consent.',
      'Be clear and calm: ask if you are free to go, refuse searches in plain words, and say you want a lawyer and are staying silent. Never resist or lie.',
    ],
    words: [
      { term: 'reasonable suspicion', means: 'specific facts suggesting a crime; enough for a brief stop' },
      { term: 'probable cause', means: 'a fair probability, from facts, that a crime was committed; needed for an arrest or warrant' },
      { term: 'frisk', means: 'a pat-down of outer clothing for weapons, when an officer reasonably thinks one is armed' },
      { term: 'consent', means: 'agreeing to a search; once given, the officer needs nothing more' },
      { term: 'plain view', means: 'evidence in sight where an officer lawfully stands may be seized' },
      { term: 'custody', means: 'being under arrest or held so that you are not free to leave' },
    ],
    homework: {
      deed: 'Make your own wallet-size card of what to say in a police stop',
      how: '1. Read the ACLU’s know-your-rights page on police stops. 2. On a small card or note, write your three sentences: am I free to go, I do not consent to searches, I want a lawyer and I am staying silent. 3. Add one line: stay calm, hands visible, never lie or run. 4. Keep it in your wallet and say the sentences aloud once.',
      link: 'https://www.aclu.org/know-your-rights',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law202-9',
    title: 'The police report and the charging decision',
    minutes: 13,
    goals: [
      'Read a police report for what it proves and what it leaves out',
      'Write a short charging memo: elements, evidence, weaknesses, recommendation',
      'Say what a prosecutor’s duty is when a case is thin',
    ],
    steps: [
      {
        say: 'Unit three is the work itself. Today you are an intern in a prosecutor’s office. A police report lands on your desk, and a lawyer wants your read.',
        board: {
          title: 'LAW 202 · Lesson 9: Charging Decision',
          lines: [
            'The police report: the file’s first page',
            'The charging memo: elements, proof, weak spots',
            'The complaint or information: the charge itself',
            'A prosecutor’s duty is justice, not just wins',
          ],
        },
      },
      { say: 'The case. A shed was broken into on a Saturday night and a bike taken. A neighbor saw someone at 11 p.m. The bike turned up in a young man’s garage.' },
      {
        say: 'A police report has a standard shape. Learn to find your way through one fast.',
        board: {
          title: 'Inside a police report',
          lines: [
            'Narrative: the officer’s account, in order',
            'Witnesses: names, what each saw, and from where',
            'Evidence list: items, photos, video, fingerprints',
            'Statements: what the suspect said, and whether warned',
          ],
        },
      },
      { say: 'Read it twice. First for the story. Second, with your elements chart beside it, marking which fact lands in which row.' },
      { say: 'The neighbor saw a figure from sixty feet, in the dark. The bike turned up two days later in the suspect’s garage. He says a friend gave it to him.' },
      {
        say: 'Now the memo. A charging memo is short, and a busy lawyer reads it first. Keep to this order.',
        board: {
          title: 'The charging memo',
          lines: [
            '1. The charge(s) considered, with the statute',
            '2. Each element and the evidence for it',
            '3. The weak spots: what a defense will attack',
            '4. Your recommendation, in one sentence',
          ],
        },
      },
      {
        check: {
          ask: 'In the shed report, the neighbor saw a figure from sixty feet at night. How should the memo treat the identification?',
          replies: ['As strong proof; a neighbor is reliable', 'As a weak spot: distance, darkness and no description', 'It should be left out', 'As proof of the defendant’s intent'],
          right: 1,
          why: 'A weak identification is exactly what a defense will attack, so the memo names it. Leaving it out would mislead the lawyer who reads it.',
        },
      },
      {
        say: 'Here the law helps. Possession of recently stolen property can let a jury infer the person took it, or knew it was stolen, unless he explains it.',
        board: {
          title: 'Recent possession',
          lines: [
            'Found with the stolen item soon after the theft',
            'The jury MAY infer he stole or knew; it need not',
            'The explanation matters: “a friend gave it to me”',
            'Check the friend. A real name can change everything.',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the shed report',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has the shed report open. We will sort what it proves from what it only suggests.',
          steps: [
            {
              do: 'Look at the entry element',
              ask: 'Which fact in the report best proves someone entered the shed?',
              replies: ['A broken hasp and a missing bike, photographed', 'The neighbor’s guess about who it was', 'The suspect’s age'],
              right: 0,
              why: 'The broken hasp and the empty shed are physical facts. The ID and the suspect’s age do not show an entry.',
            },
            {
              do: 'Look at the identity element',
              ask: 'Which single fact most connects this young man to the theft?',
              replies: ['The bike in his garage two days later', 'He lives nearby', 'The neighbor’s sixty-foot sighting'],
              right: 0,
              why: 'The bike is physical and specific. Living nearby proves nothing, and the sighting is weak. The bike makes the recent-possession inference possible.',
            },
            {
              do: 'Check the explanation',
              ask: 'The suspect says a friend gave him the bike. What should you do first?',
              replies: ['Ignore it; suspects always say that', 'Ask police to find and interview the friend', 'Charge him with lying'],
              right: 1,
              why: 'A specific, checkable story can be proved or broken. Finding the friend either destroys the explanation or the case.',
            },
            {
              do: 'Pick the charge',
              ask: 'Given the proof, which is the most defensible charge to recommend?',
              replies: ['Burglary of the shed, if entry and intent can be proved', 'Armed robbery', 'Murder'],
              right: 0,
              why: 'The facts fit burglary or theft. Robbery needs force against a person, and nothing here suggests it. Whether burglary or only theft depends on how the state defines the structure.',
            },
          ],
          record: 'In your own words: what makes a neighbor’s sighting weak, and what could make it stronger?',
          after: 'Good reading. You sorted proof from suggestion, and you found the friend to call.',
        },
      },
      { say: 'Always ask what a statement would look like to the other side. A fair memo reads well to both the prosecutor and the defender.' },
      { say: 'The duty. A prosecutor’s job is justice, not winning. The ethics rules say he must not pursue a charge that lacks probable cause.' },
      { say: 'He must also turn over evidence that helps the defense. That is the Brady rule, from Brady v. Maryland (1963).' },
      {
        check: {
          ask: 'A prosecutor’s file holds a witness statement saying the thief was much taller than the defendant. What must the prosecutor do?',
          replies: ['Keep it unless asked twice', 'Give it to the defense, because it helps the accused', 'Destroy it to avoid confusion', 'Give it only to the judge'],
          right: 1,
          why: 'Under Brady, evidence that is favorable and material to the defense must be disclosed, whether or not the defense asks.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Think of a report you might file at work or school. What are its four parts, and which would a busy reader open first?',
          example: 'An incident report: what happened, who saw it, what evidence, what I recommend.',
        },
      },
      {
        code: {
          title: 'The recommendation paragraph',
          kind: 'write',
          prompt: 'In four to six sentences, write the heart of a charging memo for the shed case: the charge you recommend, the proof, the weak spot, and your recommendation. Use the words “element” and “recommend.”',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “element”', uses: 'element', flags: 'i' },
            { name: 'Uses “recommend”', uses: 'recommend', flags: 'i' },
            { name: 'Names the weak spot', uses: 'weak|identif|dark|distance|sixty', flags: 'i' },
            { name: 'Mentions the bike or possession', uses: 'bike|possess', flags: 'i' },
          ],
          hints: [
            'Open with the charge you would bring, and the statute it falls under.',
            'Give the best proof: the bike in his garage, and what a jury may infer.',
            'Name the weak spot honestly, then end with one sentence that starts “I recommend.”',
          ],
          solution: 'The best fit is burglary or theft of the shed’s contents. The key element of identity rests on the bike found in the suspect’s garage, from which a jury may infer he took it. The weak spot is the neighbor’s identification from sixty feet in the dark. His explanation, that a friend gave him the bike, must be checked before filing. I recommend we interview the friend first and charge only if the explanation fails.',
          review: 'Look for a charge named, the strongest proof, an honest weak spot, and a clear recommendation sentence.',
          after: 'Clear and fair. A lawyer can act on that paragraph in thirty seconds.',
        },
      },
      {
        say: 'Last, the charge itself. It goes in a document the court can read.',
        board: {
          title: 'From memo to charge',
          lines: [
            'Complaint or information: a short written charge',
            'Federal felonies: a grand jury indictment',
            'Many states use a preliminary hearing to test probable cause',
            'The charge may be amended as the proof changes',
          ],
        },
      },
      { say: 'Next time we sit on the other side of the table: the defense lawyer’s first days with a client.' },
    ],
    recap: [
      'A police report has a narrative, witnesses, an evidence list and statements. Read it twice, once for the story and once against an elements chart.',
      'A charging memo names the charge, each element with its proof, the weak spots and a one-sentence recommendation.',
      'A prosecutor’s duty is justice: no charge without probable cause, and Brady requires disclosing evidence that helps the accused.',
    ],
    words: [
      { term: 'charging memo', means: 'a short internal memo on whether and what to charge, with the proof and its weak spots' },
      { term: 'complaint', means: 'a written statement of the charge against a defendant' },
      { term: 'indictment', means: 'a formal charge returned by a grand jury' },
      { term: 'Brady material', means: 'evidence favorable to the accused that the prosecution must disclose' },
      { term: 'recent possession', means: 'finding a person with stolen goods soon after the theft; may support an inference of guilt' },
    ],
    homework: {
      deed: 'Write a one-page charging memo for a made-up case',
      how: '1. Invent a short case: a stolen bike, a broken window, a fight. Write a half-page “police report” with a narrative, one witness and one item of evidence. 2. Pick the likely charge and copy the statute from your state’s code. 3. Write a memo in the four-part order from today. 4. Keep both pages together in one file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law202-10',
    title: 'The defense side: first appearance, bail and the client file',
    minutes: 13,
    goals: [
      'Follow a case from arrest through first appearance and bail',
      'Build a timeline that shows where the proof has holes',
      'Write plain, careful instructions to a client',
    ],
    steps: [
      {
        say: 'Today you sit on the defense side. A new client was arrested on Friday night. A defender’s first days are about speed, facts and a calm client.',
        board: {
          title: 'LAW 202 · Lesson 10: The Defense Side',
          lines: [
            'First appearance: charges, counsel, bail',
            'The client interview: facts first',
            'Discovery: what the state must hand over',
            'Plain instructions to the client, in writing',
          ],
        },
      },
      {
        say: 'Learn the early path. States name the steps differently, but the order is nearly the same.',
        board: {
          title: 'The early path of a case',
          lines: [
            'Arrest, then booking',
            'First appearance, generally within about 48 hours',
            'Counsel appointed if he cannot pay (Gideon, 1963)',
            'Bail or release conditions set',
            'Arraignment: the plea; then discovery',
          ],
        },
      },
      { say: 'At the first appearance a judge states the charges and his rights, and sets release terms. The Eighth Amendment bars excessive bail.' },
      { say: 'Judges weigh whether he will return and whether he is a danger. Practice varies: some use cash bail, others risk reports or promises to appear.' },
      {
        check: {
          ask: 'Which pair of facts would best help a client win release before trial?',
          replies: ['A long record and no job', 'A steady job, a local home and family, and showing up to past dates', 'A friend who will pay anything', 'A promise to be good'],
          right: 1,
          why: 'Judges look at ties to the community and reliability. A job, a home, family and a record of appearing all show he will return.',
        },
      },
      {
        say: 'Then the client interview. A defender gathers facts, and the order matters.',
        board: {
          title: 'The client interview',
          lines: [
            'Start with his story, in his words, without interrupting',
            'Then ask the hard questions he does not want to hear',
            'Never tell a client what to say, or to lie',
            'Everything he says is confidential',
          ],
        },
      },
      { say: 'Confidentiality is the base of defense work. What a client tells his lawyer is protected, and with narrow exceptions it cannot be revealed.' },
      {
        say: 'A lawyer may not offer testimony he knows is false. If a client plans to lie on the stand, the lawyer must act. So the facts come first.',
      },
      { say: 'A calm client helps the case. Tell him what happens next, in order, and what you need from him. Silence from his lawyer is what scares people most.' },
      { say: 'Keep the file clean: dated notes, every document logged with its source, and nothing lost. If you did not write it down, you will not remember it.' },
      { say: 'And one habit that saves cases: put every deadline on a calendar the day you learn it, with a reminder two days ahead.' },
      {
        say: 'Now the timeline. A defender builds one in a spreadsheet, from the police report, with one row for each event.',
        board: {
          title: 'The timeline sheet',
          lines: [
            'Columns: time · event · source · gap to the next event',
            'One row for each fact, with where it came from',
            'Mark conflicts: two sources that disagree',
            'Gaps are where the state’s proof is thin',
          ],
        },
      },
      {
        solve: {
          title: 'Read the timeline',
          prompt: 'A report says a burglar alarm sounded at 11:05 p.m., officers arrived at 11:19, and the client was stopped half a mile away at 11:52. How many minutes after the alarm was the client stopped?',
          answer: 47,
          unit: 'minutes',
          accept: ['47 minutes'],
          hints: [
            'Count from 11:05 to 11:52.',
            'From 11:05 to 11:50 is 45 minutes. Then two more.',
            '45 + 2 = 47.',
          ],
          solution: 'From 11:05 to 11:52 is 47 minutes. The client was found 33 minutes after officers arrived, and half a mile away. That gap is worth a question: what linked him to the alarm?',
          after: 'Forty-seven minutes, and half a mile. A timeline makes a gap like that jump out.',
        },
      },
      {
        lab: {
          title: 'The client file at the judge’s desk',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has opened a new client file. We will take the first steps a defender takes, in order.',
          steps: [
            {
              do: 'Check the charge and the dates',
              see: 'The file lists felony theft, a first appearance Monday at 9 a.m., and a bail of $5,000. You note each date on one calendar before anything else.',
            },
            {
              do: 'Ask for the police report',
              ask: 'The state holds a witness statement that helps the client. Does the defense have to ask for it?',
              replies: ['Yes; only requested items must be given', 'No; Brady requires favorable evidence to be disclosed', 'Only at trial'],
              right: 1,
              why: 'Favorable, material evidence must be disclosed under Brady. Still, a good lawyer asks in writing, to make a record.',
            },
            {
              do: 'Advise about the jail phone',
              ask: 'The client wants to call his brother from the jail and describe what happened. What should the lawyer tell him?',
              replies: ['Go ahead; calls are private', 'Do not discuss the case; jail calls are generally recorded', 'Say as little as possible, but lie if needed'],
              right: 1,
              why: 'Jail calls are generally recorded and can be used against him. He should save the story for his lawyer.',
            },
            {
              do: 'Log what you have',
              see: 'You list what you hold: the charge sheet, the report, a 911 recording requested, and the client’s own account. Each item gets a date received and a source.',
            },
          ],
          record: 'In your own words: why should a client not discuss his case on a jail phone?',
          after: 'Good. A file that is dated, sourced and organized lets a lawyer move fast and safely.',
        },
      },
      {
        check: {
          ask: 'A client says, “Just tell the judge I was home all night.” He was not. What may the lawyer do?',
          replies: ['Say it, since the client asked', 'Refuse to present a statement the lawyer knows is false', 'Say it quietly, without emphasis', 'Report the client to the police'],
          right: 1,
          why: 'A lawyer may not offer evidence he knows is false. He may still defend by holding the state to its proof, without claiming something untrue.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Imagine a friend is arrested. What three facts would you want written down in the first hour, before anyone forgets?',
          example: 'The time of the arrest, who saw it, and exactly what was said to the officer.',
        },
      },
      {
        code: {
          title: 'The note to the client',
          kind: 'write',
          prompt: 'Write a note of three to five sentences to a client released before trial: when court is, that he must attend, and not to talk about the case on phones or social media. Use plain words.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a court date or time', uses: 'court|hearing|appear|9|date', flags: 'i' },
            { name: 'Tells him to attend', uses: 'must|attend|be there|show up', flags: 'i' },
            { name: 'Warns about phones or social media', uses: 'phone|social media|text|post', flags: 'i' },
            { name: 'Plain words, no legalese', lacks: 'heretofore|aforementioned|pursuant|hereby', flags: 'i' },
          ],
          hints: [
            'Open with the next court date and time, stated plainly.',
            'Then say what he must do: attend, on time, with no exceptions.',
            'End with the warning: do not talk about the case on phones, texts or social media.',
          ],
          solution: 'Your next court date is Monday at 9 a.m. at the county courthouse. You must be there on time, because missing it can send you back to jail. Please do not talk about your case on the phone, in texts or on social media, since others can see it and use it. Call my office with any question before you say anything to anyone else.',
          review: 'Look for a clear date, a plain order to attend, the warning about phones and social media, and words a non-lawyer understands.',
          after: 'That is a letter a worried person can follow.',
        },
      },
      { say: 'Next time: the plea offer, the sentence, and how a lawyer helps a client decide.' },
    ],
    recap: [
      'The early path: arrest, first appearance (generally within about 48 hours), counsel and bail, then arraignment and discovery.',
      'A defender interviews for facts first, never tells a client to lie, and protects what he says. A timeline sheet shows where the proof has gaps.',
      'Tell a released client plainly when to appear and not to discuss the case on jail phones or social media. Brady requires favorable evidence be shared.',
    ],
    words: [
      { term: 'first appearance', means: 'the first court hearing after arrest: charges, counsel and release conditions' },
      { term: 'bail', means: 'a condition, often money, for release before trial; it may not be excessive' },
      { term: 'arraignment', means: 'the hearing where the defendant enters a plea to the charge' },
      { term: 'discovery', means: 'the exchange of evidence between the two sides before trial' },
      { term: 'timeline', means: 'a list of events in time order, used to find gaps and conflicts' },
      { term: 'confidentiality', means: 'a lawyer’s duty not to reveal what a client tells him in seeking legal help' },
    ],
    homework: {
      deed: 'Build a timeline sheet for a case from a real public opinion',
      how: '1. Find a short state appellate opinion in a criminal case on CourtListener. 2. Open a spreadsheet with the columns time, event, source, gap. 3. Fill 8 to 10 rows from the opinion’s facts. 4. Write one sentence about the biggest gap or conflict. Do not use names of private people in anything you share.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law202-11',
    title: 'Plea offers and sentencing',
    minutes: 13,
    goals: [
      'Explain why most criminal cases end in a plea, and what makes a plea valid',
      'Compare a plea with trial using a simple expected-sentence estimate',
      'Write a short mitigation paragraph for a sentencing memo',
    ],
    steps: [
      {
        say: 'Most criminal cases never reach a trial. The large majority end in a guilty plea, so offers and sentences are where most of the work lands.',
        board: {
          title: 'LAW 202 · Lesson 11: Plea and Sentence',
          lines: [
            'Most cases end in a plea bargain',
            'A plea must be knowing and voluntary',
            'The choice: offer now, or trial and its risk',
            'Sentencing: the facts that move a judge',
          ],
        },
      },
      { say: 'A plea bargain is a deal. He pleads guilty, often to a lesser charge or for a set sentence. The state saves a trial. He limits his risk.' },
      {
        say: 'The court will not accept just any plea. The judge checks it in a short conversation, called a colloquy.',
        board: {
          title: 'A valid guilty plea',
          lines: [
            'Voluntary: no threats or improper promises',
            'Knowing: he understands the charge and the rights he gives up',
            'A factual basis: the facts really fit the crime',
            'Boykin v. Alabama (1969): the record must show it',
          ],
        },
      },
      { say: 'He gives up a lot: a jury trial, confronting witnesses, and the right to stay silent. That is why the judge asks him in plain words if he understands.' },
      { say: 'A defender must also warn about side effects. Padilla v. Kentucky (2010): a lawyer must tell a noncitizen that a plea can mean deportation.' },
      {
        check: {
          ask: 'Why does a judge ask a defendant a series of questions before accepting a guilty plea?',
          replies: ['To make the hearing last longer', 'To confirm the plea is knowing and voluntary, with a factual basis', 'To give the prosecutor a chance to change the deal', 'To decide the sentence'],
          right: 1,
          why: 'A guilty plea waives major rights, so the court checks that it is voluntary and informed, and that the facts support it.',
        },
      },
      {
        say: 'How does a lawyer help a client choose? One honest tool is a rough expected sentence. It is an illustration, not a prediction.',
        board: {
          title: 'Plea or trial: a rough estimate',
          lines: [
            'Chance of conviction × likely sentence if convicted',
            'Compare it with the sentence in the offer',
            'Add what numbers miss: a record, a job, family',
            'The client decides; the lawyer advises',
          ],
        },
      },
      {
        solve: {
          title: 'Plea or trial?',
          prompt: 'A client is offered a plea with 12 months. If he goes to trial, the lawyer estimates a 70% chance of conviction, and a conviction would likely bring 24 months. Using chance times sentence, what is the expected sentence at trial, in months?',
          answer: 16.8,
          unit: 'months',
          tolerance: 0.1,
          accept: ['16.8 months'],
          hints: [
            '70% is 0.7. Multiply by the sentence if convicted.',
            '0.7 × 24.',
            '0.7 × 24 = 16.8.',
          ],
          solution: 'Expected sentence at trial: 0.70 × 24 = 16.8 months. The offer is 12 months, lower on average. But the estimate is only an illustration. A 30% chance of acquittal, or a plea’s effect on his record, could change the choice.',
          after: '16.8 against 12. The math leans toward the offer, but numbers are only one input.',
        },
      },
      {
        check: {
          ask: 'The math says the plea is a better deal, but the client insists he is innocent and wants a trial. What is the lawyer’s role?',
          replies: ['Plead him guilty anyway', 'Advise him honestly of the risks, then follow his decision', 'Drop the case', 'Tell the judge he is guilty'],
          right: 1,
          why: 'Whether to plead is the client’s decision. The lawyer’s job is to explain the options and risks, and then respect the choice.',
        },
      },
      {
        say: 'If there is a plea or a verdict, next comes sentencing. A judge looks at the offense and the person.',
        board: {
          title: 'What moves a sentence',
          lines: [
            'The seriousness of the offense and the harm done',
            'Criminal history, or the lack of one',
            'Role in the crime; use of a weapon',
            'Remorse, restitution, treatment, work, family',
            'Federal guidelines are advisory (Booker, 2005)',
          ],
        },
      },
      { say: 'Offers often come with a deadline. A defender asks early for the evidence the offer is based on, so the client decides with facts.' },
      { say: 'Judges are people. They respond to a plain, honest account with proof, more than to long speeches or big adjectives.' },
      { say: 'Restitution means paying back the victim’s loss. Judges often weigh it. A defender gathers proof of the good: a job letter, a class, a payment record.' },
      {
        lab: {
          title: 'The sentencing table',
          at: 0,
          intro: 'Come to the demonstration table. Noor has laid out four facts about a first-time offender. Sort which ones belong in a sentencing memo, and why.',
          steps: [
            {
              do: 'Pick the strongest mitigator',
              ask: 'Which fact helps most at sentencing for a first-time theft?',
              replies: ['He already paid the victim back in full', 'He dislikes the prosecutor', 'He claims the law is unfair'],
              right: 0,
              why: 'Repaying the victim shows responsibility and repairs the harm. The other two do nothing to show he deserves leniency.',
            },
            {
              do: 'Pick the proof',
              ask: 'What is the best way to show a judge he has a steady job?',
              replies: ['His own word alone', 'A letter from the employer on company letterhead', 'A rumor from a friend'],
              right: 1,
              why: 'A letter from the employer is specific and checkable. A judge gives more weight to proof than to claims.',
            },
            {
              do: 'Spot the aggravator',
              ask: 'Which fact might the prosecutor use to argue for a longer sentence?',
              replies: ['He used a weapon during the theft', 'He is a student', 'He cooperated with police'],
              right: 0,
              why: 'A weapon raises the seriousness and the danger. A job or cooperation helps the defendant, not the state.',
            },
          ],
          record: 'In your own words: why do judges weigh proof more than promises?',
          after: 'That is how sentencing memos are built: facts a judge can check, tied to the factors.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words, write the question a client should ask before accepting a plea. What would you want to know?',
          example: 'What is the exact sentence, and what will this conviction mean for my job and record?',
        },
      },
      {
        code: {
          title: 'A mitigation paragraph',
          kind: 'write',
          prompt: 'A first-time offender stole $300 of goods, repaid the store, and holds a steady job. In four to six sentences, write a mitigation paragraph asking for probation. Use the words “restitution” and “first.”',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “restitution”', uses: 'restitution', flags: 'i' },
            { name: 'Uses “first”', uses: 'first', flags: 'i' },
            { name: 'Mentions the job', uses: 'job|employ|work', flags: 'i' },
            { name: 'Asks for probation', uses: 'probation', flags: 'i' },
          ],
          hints: [
            'Open with the fact that this is his first offense.',
            'Then show responsibility: restitution paid and a steady job.',
            'End with a clear request for probation and why it serves everyone.',
          ],
          solution: 'This is the defendant’s first offense, and he has no prior record. He has already paid full restitution of $300 to the store. He holds a steady job and supports his family. A jail term would cost him that job and the means to repay anyone. We therefore ask the court to impose probation.',
          review: 'Look for the first offense named, restitution, the job, a request for probation, and reasons tied to the sentencing factors.',
          after: 'That is the shape of a real mitigation paragraph: facts, then the request.',
        },
      },
      { say: 'One more honest point. A prosecutor’s offer is not a favor. Both sides weigh proof, risk and the public interest, and either may say no.' },
      { say: 'Next: what a conviction does to a person’s life years later, and how records can sometimes be cleared.' },
    ],
    recap: [
      'Most criminal cases end in a plea. A valid plea is knowing and voluntary with a factual basis, and a lawyer must warn a noncitizen about deportation.',
      'A rough expected sentence, chance times sentence, helps compare a plea with trial. It is an illustration. The client decides.',
      'Sentencing weighs the offense, history, role, remorse, restitution and work. A good memo uses proof a judge can check.',
    ],
    words: [
      { term: 'plea bargain', means: 'an agreement in which a defendant pleads guilty for a lesser charge or a recommended sentence' },
      { term: 'colloquy', means: 'the judge’s plain-language questions to check that a plea is knowing and voluntary' },
      { term: 'restitution', means: 'paying back the victim’s loss, ordered or offered at sentencing' },
      { term: 'mitigating factor', means: 'a fact that argues for a lighter sentence' },
      { term: 'aggravating factor', means: 'a fact that argues for a heavier sentence' },
      { term: 'probation', means: 'a sentence served in the community under conditions, instead of jail' },
    ],
    homework: {
      deed: 'Read a real sentencing guideline page and write down three factors',
      how: '1. Open the U.S. Sentencing Commission’s website and find its short “about the guidelines” overview. 2. Write down three factors that can raise a sentence and three that can lower one. 3. Invent a one-paragraph first-offense case and write which factors you would stress. Keep the page; it is practice, not advice for anyone.',
      link: 'https://www.ussc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law202-12',
    title: 'Records, expungement and life after a conviction',
    minutes: 12,
    goals: [
      'Name the lasting effects a conviction can have beyond the sentence',
      'Check whether a record may be sealed, using a state’s rules and a date',
      'Write a careful, honest message about eligibility, with no promises',
    ],
    steps: [
      {
        say: 'A sentence ends. A record often does not. Maya was convicted of a misdemeanor theft years ago and asks if she can clear it.',
        board: {
          title: 'LAW 202 · Lesson 12: The Record',
          lines: [
            'A conviction has effects beyond the sentence',
            'Records can sometimes be sealed or expunged',
            'The rules vary a lot by state',
            'Never promise a result; explain the steps',
          ],
        },
      },
      {
        say: 'Lawyers call the extras collateral consequences. They are real, and many are not in the sentence.',
        board: {
          title: 'Collateral consequences',
          lines: [
            'Jobs: background checks and application questions',
            'Housing: landlords often screen records',
            'Professional licenses may be denied or reviewed',
            'Immigration: some convictions can mean removal',
            'Gun rights, and in some states voting, may be limited',
          ],
        },
      },
      { say: 'Background checks pull court records. Employers use screening companies, regulated by the federal Fair Credit Reporting Act.' },
      { say: 'Under it, a screener generally may not report an arrest without a conviction after seven years. A conviction has no federal limit.' },
      {
        check: {
          ask: 'Which of these is a collateral consequence of a conviction, rather than part of the sentence?',
          replies: ['A fine ordered by the judge', 'Trouble passing a landlord’s background check', 'A term of probation', 'Court costs'],
          right: 1,
          why: 'The fine, the probation and the costs are part of the sentence. Trouble with housing or jobs comes afterward, from other people’s rules.',
        },
      },
      {
        say: 'Some states let people clear a record. The names and rules differ, so we use a checklist and read the state’s own law.',
        board: {
          title: 'Can this record be cleared?',
          lines: [
            'Which word does the state use: seal, expunge, set aside?',
            'Is this offense eligible, or on an excluded list?',
            'Has the waiting period run since the sentence ended?',
            'Any fines, restitution or probation still owed?',
            'Apply to the court, or is it automatic?',
          ],
        },
      },
      {
        say: 'Keep these habits when you explain a legal path to a hopeful person.',
        board: {
          title: 'Explaining without overpromising',
          lines: [
            'Say what you checked, and the date you checked it',
            'Give the steps in order, with the cost and the time',
            'Say who decides, and that you cannot control it',
            'Offer one next step they can take today',
          ],
        },
      },
      { say: 'Clean slate laws in a growing number of states clear some records automatically after a wait. Others need a petition. Read the current rules.' },
      {
        solve: {
          title: 'The waiting period',
          prompt: 'In Maya’s state, a misdemeanor theft may be sealed five years after the sentence is fully completed. Maya finished her sentence, including probation and paying restitution, in March 2021. In what year is she first eligible?',
          answer: 2026,
          hints: [
            'Count the waiting period from the day the sentence was fully complete.',
            'Add five years to 2021.',
            '2021 + 5 = 2026.',
          ],
          solution: 'The five years run from completion in March 2021, so she is first eligible in March 2026. She must still file and meet the other requirements.',
          after: 'Yes, 2026. Eligibility starts a clock, but she still has to file.',
        },
      },
      {
        lab: {
          title: 'The eligibility checklist',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has Maya’s file and a made-up state’s sealing rules. Go down the checklist one line at a time.',
          steps: [
            {
              do: 'Check the offense',
              see: 'The rules list misdemeanor theft as eligible. Violent offenses and sex offenses are excluded. Maya’s offense is eligible.',
            },
            {
              do: 'Check the money',
              ask: 'Maya still owes $80 of court costs. How does that matter?',
              replies: ['It never matters', 'Many states require payment first, so she should pay it before filing', 'It bars her forever'],
              right: 1,
              why: 'Many states require fines and costs to be paid before sealing. A lawyer would check the rule and tell her to pay it first.',
            },
            {
              do: 'Check the answer to give on job forms',
              ask: 'Before any order, a job form asks, “Have you been convicted?” What should Maya do?',
              replies: ['Answer truthfully as the form asks', 'Lie, since it is a small matter', 'Skip the form'],
              right: 0,
              why: 'Lying on an application can cost a job later. After a sealing order, the law of her state says what she may say, so she should ask the court or a lawyer.',
            },
          ],
          record: 'In your own words: why check the state’s rules, and not promise a result?',
          after: 'Good. Eligibility, money, then what she may say. In that order, every time.',
        },
      },
      { say: 'The court’s own self-help page is usually the best first stop. It lists forms, fees and steps, and is free.' },
      { say: 'Ethics: a lawyer who sees a client is not eligible says so, plainly. Promising a result he cannot control is an ethical problem.' },
      {
        check: {
          ask: 'Maya asks, “Can you guarantee the judge will seal my record?” What is the honest answer?',
          replies: ['Yes; it is only paperwork', 'No; I can explain whether you qualify and file, but the judge decides', 'No; sealing is not possible in any state', 'Maybe; I will decide it myself'],
          right: 1,
          why: 'A lawyer can assess eligibility and do the work, but a judge makes the call. A guarantee would be a promise he cannot keep.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words, why is it wrong to guarantee a result you do not control, even to be kind?',
          example: 'If it fails, the person has lost money and trust, and may have made choices based on my promise.',
        },
      },
      {
        code: {
          title: 'The email to Maya',
          kind: 'write',
          prompt: 'Write a short email of four to six sentences to Maya: say she appears eligible in 2026, what to do first, and that you cannot promise the result. Use plain words.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Mentions 2026 or eligibility', uses: '2026|eligible|qualify', flags: 'i' },
            { name: 'Names a next step', uses: 'pay|file|petition|gather|bring|next', flags: 'i' },
            { name: 'Does not promise the result', uses: 'cannot promise|can’t promise|no guarantee|judge decides|not guarantee|cannot guarantee|can’t guarantee', flags: 'i' },
            { name: 'No false guarantee', lacks: 'guaranteed|I promise|definitely will', flags: 'i' },
          ],
          hints: [
            'Open with the news: she looks eligible starting in 2026.',
            'Give two next steps: pay what is owed, and gather her papers.',
            'End honestly: you cannot promise the judge will agree.',
          ],
          solution: 'Hello Maya, good news: under the state’s rules you appear to be eligible to ask the court to seal your record starting in March 2026. Your next steps are to pay the remaining $80 in court costs and bring me your sentencing papers. I will then prepare and file the petition. I cannot promise the result, because the judge decides. I will tell you as soon as I hear.',
          review: 'Look for eligibility named with the year, concrete next steps, plain words, and an honest statement that the result is not guaranteed.',
          after: 'Warm, clear and honest. That is how to treat someone who is hoping.',
        },
      },
      { say: 'Rules change often. Always write down the date you read a rule, so the next reader knows how fresh it is.' },
      { say: 'And a reminder: nothing here is legal advice for your own record. If you have one, a legal aid office or a lawyer can check it.' },
      { say: 'Next, unit four: your own project. You will build something real from all of this, and keep it.' },
    ],
    recap: [
      'A conviction can bring collateral consequences: jobs, housing, licenses, immigration and more. Many sit outside the sentence.',
      'Some states let people seal or expunge records. Check the offense, the waiting period, money owed and the state’s own wording and process.',
      'Explain the steps and the honest odds. Never guarantee a result, and tell a client to answer forms truthfully.',
    ],
    words: [
      { term: 'collateral consequences', means: 'effects of a conviction outside the sentence, such as trouble with jobs, housing or licenses' },
      { term: 'expungement', means: 'a court order that clears or erases a record, as a state defines it' },
      { term: 'sealing', means: 'a court order hiding a record from most public view' },
      { term: 'waiting period', means: 'the time that must pass after a sentence before one can apply to seal' },
      { term: 'background check', means: 'a search of court and other records, often by a screening company' },
    ],
    homework: {
      deed: 'Find your state’s record-sealing rules and list what they require',
      how: '1. Search “[your state] expungement or record sealing.” Use the court’s or state government’s own page, not a paid service. 2. Write down which offenses are eligible, the waiting periods, and whether it is automatic or by petition. 3. Write a half-page summary in plain words and add the date you checked. This is for learning, not advice for anyone.',
      link: 'https://www.law.cornell.edu/wex/expungement',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law202-13',
    title: 'Your project, step one: plan the field guide',
    minutes: 13,
    goals: [
      'Say what the project is and set its edges so it can be finished',
      'Choose three crimes and sources you can trust',
      'Write a plan sheet with a reader and a finish date',
    ],
    steps: [
      {
        say: 'Unit four is one project, done in your own life and yours to keep. Four sittings: plan it, do it, check it, finish it. Today is the plan.',
        board: {
          title: 'LAW 202 · Lesson 13: Plan the Project',
          lines: [
            'The project: a field guide to three crimes in your state',
            'Plus a one-page rights card for a police stop',
            'Four sittings: plan · do · check · finish',
            'Today: scope, sources, and a plan sheet',
          ],
        },
      },
      { say: 'The product: three crime pages, your lesson 8 stop card, a cover and a sources page. Six pages in all.' },
      {
        say: 'Each crime page has the same five parts. Same parts every time makes it quick to write and easy to read.',
        board: {
          title: 'One crime, one page',
          lines: [
            'The statute: section number, and the date you read it',
            'The elements, as a table in plain English',
            'The grade and the penalty range, from the code',
            'One defense, and which element it attacks',
            'One real case from a court opinion, in two sentences',
          ],
        },
      },
      { say: 'Why this project? It shows an employer or adviser that you can read a statute, test facts against it and check sources. It helps you too.' },
      { say: 'Think of it as a gift to a younger version of yourself: the guide you wished you had before your first police stop or jury summons.' },
      { say: 'One rule: this is education, not legal advice. You are explaining the law, not telling anyone what to do in their own case. The guide will say so.' },
      { say: 'Do not pick a crime only because it is dramatic. Pick ones whose statutes you can read, and where a clear case from your state’s courts exists.' },
      { say: 'Pick three crimes with clear statutes that touch daily life: theft, assault, trespass, burglary or robbery. You know them from unit one.' },
      {
        say: 'Now sources. A guide is only as good as what it is built from. Use the original, and note the date.',
        board: {
          title: 'Sources you can trust',
          lines: [
            'Statutes: your state legislature’s own website',
            'Opinions: CourtListener or Google Scholar’s case law',
            'Plain explainers: your state court’s self-help pages',
            'Rights: the ACLU’s know-your-rights pages',
            'Blogs and forums: only to find a lead, never as a source',
          ],
        },
      },
      {
        check: {
          ask: 'Where should you copy the exact wording of your state’s theft statute from?',
          replies: ['A forum post that quotes it', 'Your state legislature’s official site', 'A video that summarizes it', 'A friend’s memory'],
          right: 1,
          why: 'The official site has the current text. Other sources may be old, partial or wrong, and a guide built on them inherits their mistakes.',
        },
      },
      { say: 'Codes change every legislative session. Write the section number and the date you read it beside each statute, so readers know how fresh it is.' },
      {
        say: 'A plan sheet is one page, written before you start. It keeps the project from growing.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Title, your state, and who it is for',
            'The three crimes, and the first source for each',
            'The four sittings, with minutes for each',
            'One real reader, and a finish date',
          ],
        },
      },
      {
        lab: {
          title: 'Planning at the judge’s desk',
          at: 1,
          intro: 'Come to the judge’s desk. Noor is planning her own guide. Follow her four decisions, and make each one with her.',
          steps: [
            {
              do: 'Decide the scope',
              ask: 'Noor wants to cover twelve crimes in her first draft. What should she do?',
              replies: ['Keep all twelve; more is better', 'Cut to three and finish them well', 'Wait until she has time'],
              right: 1,
              why: 'A small finished guide beats a large unfinished one. She can add crimes later, in a second version.',
            },
            {
              do: 'Find the first statute',
              see: 'Noor searches her state’s legislature site for “theft.” She finds the section, copies its number and writes down today’s date in the margin.',
            },
            {
              do: 'Set the done line',
              ask: 'Which of these is a good definition of “done” for the project?',
              replies: ['It feels finished', 'Six pages, each checked, shown to one reader', 'It has no mistakes'],
              right: 1,
              why: 'A done line must be something you can check. “Six pages, each checked, shown to a reader” is clear. Feelings and perfection are not.',
            },
            {
              do: 'Choose a reader',
              ask: 'Who is the best first reader for the guide?',
              replies: ['A classmate or relative who has not studied law', 'Only yourself', 'A stranger online'],
              right: 0,
              why: 'A reader who knows no law tells you honestly where the words are unclear. Strangers online are a privacy risk, and yourself is no test.',
            },
          ],
          record: 'In your own words: why is a smaller finished guide better than a bigger unfinished one?',
          after: 'Good decisions. Small scope, a checkable end, and a real reader.',
        },
      },
      {
        solve: {
          title: 'Budget the writing',
          prompt: 'Sitting two is 45 minutes for the three crime pages. You will use the same time on each page. How many minutes can you give each page?',
          answer: 15,
          unit: 'minutes',
          accept: ['15 minutes'],
          hints: [
            'Divide the 45 minutes among the three pages.',
            '45 divided by 3.',
            '45 ÷ 3 = 15.',
          ],
          solution: '45 minutes shared by three pages is 15 minutes a page. That is tight, so you must have the statute and one case found before you sit down.',
          after: 'Fifteen minutes a page. That is why the finding comes first.',
        },
      },
      {
        check: {
          ask: 'A student starts writing page one before finding any statute. What is the likely result?',
          replies: ['A faster guide', 'A draft built on memory, to be redone when the statute differs', 'A better guide', 'Nothing; statutes never matter'],
          right: 1,
          why: 'Writing from memory means redoing the work when the real wording differs. Find the statute and one case first, then write.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Who will read your guide, and what do you want them to be able to do after reading it?',
          example: 'My cousin, who is starting college, should be able to explain what theft means in our state and what to say in a police stop.',
        },
      },
      {
        code: {
          title: 'Write the plan',
          kind: 'write',
          prompt: 'In four to six sentences, write your plan: your state, the three crimes, the sources you will use, and the date you will finish. Use the words “statute” and “source.”',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “statute”', uses: 'statute', flags: 'i' },
            { name: 'Uses “source”', uses: 'source', flags: 'i' },
            { name: 'Names three crimes or says three', uses: 'three|3', flags: 'i' },
            { name: 'Gives a finish date or time', uses: 'finish|by |date|week|day', flags: 'i' },
          ],
          hints: [
            'Start with the state and the three crimes you chose.',
            'Name your sources: the legislature’s site and CourtListener.',
            'End with the date you will finish.',
          ],
          solution: 'I am writing a field guide to three crimes in my state: theft, assault and trespass. Each page will start with the statute copied from the legislature’s official site, with the date I read it. My main source for cases will be CourtListener. A friend who has not studied law will read the guide. I plan to finish all six pages by the end of next week.',
          review: 'Look for the state, three crimes, named sources, a reader and a finish date.',
          after: 'That is your plan sheet. Keep it where you can see it.',
        },
      },
      { say: 'Next time you write the pages. Bring your statutes and one case for each crime.' },
    ],
    recap: [
      'Six pages: a cover, three crimes under your state’s law, a police-stop rights card and a sources page.',
      'Use original sources: the legislature’s site for statutes, CourtListener or Google Scholar for cases. Note the section and the date read.',
      'Plan before writing: small scope, a checkable done line, minutes for each sitting, a real reader and a finish date. It is education, not legal advice.',
    ],
    words: [
      { term: 'field guide', means: 'a short, practical reference that explains a subject plainly' },
      { term: 'scope', means: 'what a project will and will not cover' },
      { term: 'primary source', means: 'the original text, such as the statute or the court’s opinion itself' },
      { term: 'plan sheet', means: 'a one-page plan: what, with what sources, in how much time, for whom' },
    ],
    homework: {
      deed: 'Choose your three crimes and write your one-page plan sheet',
      how: '1. Name your state. 2. Pick three crimes from theft, assault, trespass, burglary or robbery. 3. For each, find the statute on your legislature’s site and write the section number and today’s date. 4. Find one court opinion for each on CourtListener and note its name. 5. Write the plan sheet: title, crimes, sources, minutes, a reader and a finish date.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law202-14',
    title: 'Your project, step two: write the three entries',
    minutes: 14,
    goals: [
      'Turn a statute’s words into a plain-English elements table',
      'Find the grade and penalty, and pair a defense with an element',
      'Summarize a real case in two accurate sentences',
    ],
    steps: [
      {
        say: 'Today you write the pages. The skill is translation: from statute language to words a friend can follow, without changing what they mean.',
        board: {
          title: 'LAW 202 · Lesson 14: Write the Entries',
          lines: [
            'Copy the statute exactly',
            'Underline mental state, act, object, circumstances',
            'Write each as a plain-English row',
            'Add penalty, one defense, one case',
          ],
        },
      },
      { say: 'We practice on a made-up statute, so you can see the method clean. Then you do it with your own state’s.' },
      {
        say: 'Here is our practice statute.',
        board: {
          title: 'Practice statute: criminal trespass',
          lines: [
            'A person commits criminal trespass when he or she knowingly',
            'enters or remains in a building that is not open to the public,',
            'without the owner’s permission.',
            'Penalty: a misdemeanor, up to 90 days in jail and a $500 fine.',
          ],
        },
      },
      { say: 'Underline as you read. “Knowingly” is the mental state, “enters or remains” the act, “building not open to the public” the place.' },
      {
        say: 'Each underline becomes a row. Each row asks one question a reader can answer yes or no.',
        board: {
          title: 'The elements table',
          lines: [
            'Mental state: did he know he was not allowed?',
            'Act: did he enter, or stay?',
            'Place: was it a building closed to the public?',
            'Permission: did the owner say no, or never say yes?',
          ],
        },
      },
      { say: 'Notice what we did not do. We did not add words the statute lacks. A plain version must be shorter and clearer, but never broader or narrower.' },
      {
        check: {
          ask: 'A student rewrites the trespass statute as “going anywhere you are not wanted.” What is wrong with this?',
          replies: ['Nothing; it is plain and short', 'It is broader than the statute, which needs a building and knowledge', 'It is too long', 'It uses too many legal words'],
          right: 1,
          why: 'A plain version must keep the elements. “Anywhere” drops the building, and “not wanted” drops the knowledge and the owner’s permission.',
        },
      },
      {
        say: 'Now the rest of the page. Each part has a place to look.',
        board: {
          title: 'The other parts of the entry',
          lines: [
            'Penalty: a separate section; copy the exact numbers',
            'Say “up to” when the code gives a maximum',
            'A defense: mistake, consent, self-defense, whichever fits',
            'A case: an opinion that applies this crime',
          ],
        },
      },
      { say: 'The penalty is often in a different section from the crime. If you cannot find it, search the code for the crime’s name plus “penalty.”' },
      { say: 'For a defense, say which element it attacks. “Honest belief that the owner had given permission” attacks the knowledge row of the trespass table.' },
      {
        lab: {
          title: 'Translating at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Noor has the practice statute on the board. Translate it with her, one piece at a time.',
          steps: [
            {
              do: 'Find the mental state',
              ask: 'Which word in the statute is the mental state?',
              replies: ['Enters', 'Knowingly', 'Building'],
              right: 1,
              why: 'Knowingly says what the person must be aware of. Without it, an innocent mistake would be a crime.',
            },
            {
              do: 'Find the penalty',
              ask: 'The statute’s last line gives the maximum jail time. How should your page state it?',
              replies: ['“Up to 90 days in jail and a $500 fine”', '“Exactly 90 days in jail”', '“Jail time”'],
              right: 0,
              why: 'The code gives a maximum, so write “up to,” with the exact numbers. A judge may impose less.',
            },
            {
              do: 'Pair a defense',
              ask: 'A man enters a closed office because a coworker told him he could. Which element does this defense attack?',
              replies: ['The act', 'Knowledge and permission: he believed he was allowed', 'The penalty'],
              right: 1,
              why: 'An honest belief that he had permission goes to the mental state and to the permission row.',
            },
          ],
          record: 'In your own words: how does a plain-English row stay true to the statute?',
          after: 'Good. Each row asks one question, and none of the statute’s limits was lost.',
        },
      },
      {
        solve: {
          title: 'Count the elements',
          prompt: 'In the practice trespass statute, count the mental state as one element, then count the act, the place and the permission requirement. How many elements are there in all?',
          answer: 4,
          hints: [
            'List them: mental state, act, place, permission.',
            'Each is a separate thing a prosecutor must prove.',
            'That is four.',
          ],
          solution: 'The elements are: knowingly (the mental state), enters or remains (the act), a building not open to the public (the place), and without the owner’s permission. Four elements.',
          after: 'Four. Your pages will have a row for each.',
        },
      },
      {
        check: {
          ask: 'For the case part of an entry, which is the best choice?',
          replies: ['A news story naming a private person charged but not convicted', 'A published appellate opinion that applies the crime', 'A rumor from a friend', 'A made-up case with real names'],
          right: 1,
          why: 'Published opinions are public, reliable and citable. Using real private people who were only charged would be unfair and unneeded.',
        },
      },
      { say: 'Keep your voice plain. Aim for words a thoughtful fourteen-year-old would know, and explain any legal term once, the first time you use it.' },
      { say: 'Summarize a case in two sentences: the facts, and what the court decided. Give the name and citation. Stay inside what the opinion says.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the trespass entry',
          kind: 'write',
          prompt: 'Write the plain-English entry for the practice trespass statute in four to six sentences: the elements, the penalty, and one defense. Use “knowingly” and “misdemeanor.”',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “knowingly”', uses: 'knowingly', flags: 'i' },
            { name: 'Uses “misdemeanor”', uses: 'misdemeanor', flags: 'i' },
            { name: 'Names the building and permission', uses: 'building', flags: 'i' },
            { name: 'Gives the penalty with “up to”', uses: 'up to', flags: 'i' },
            { name: 'Offers a defense', uses: 'defense|belie', flags: 'i' },
          ],
          hints: [
            'Start with what the prosecutor must prove: knowingly entering or staying in a closed building without permission.',
            'Then give the penalty with “up to,” and call it a misdemeanor.',
            'End with one defense, such as an honest belief the owner allowed it.',
          ],
          solution: 'A person is guilty of criminal trespass only if he knowingly enters or stays in a building that is not open to the public, without the owner’s permission. The prosecutor must prove each part: knowledge, the entry, the closed building and the lack of permission. It is a misdemeanor, punishable by up to 90 days in jail and a fine of up to $500. One defense is an honest belief that the owner had given permission, which attacks the knowledge element.',
          review: 'Look for every element kept, the penalty with exact numbers and “up to,” and a defense tied to an element.',
          after: 'That is a page a friend can read and a lawyer would accept.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence about the hardest part of translating a statute for your own state’s crime. How will you handle it?',
          example: 'The statute has a long list of items; I will group them into two plain categories and quote the exact list in a footnote.',
        },
      },
      { say: 'Next time: check it. You will test your pages on fresh facts, and your sources for mistakes.' },
    ],
    recap: [
      'Underline the mental state, act, place and circumstances in the statute, and turn each into one plain-English row without adding or dropping a limit.',
      'Copy the penalty from its own section, with the exact numbers and “up to.” Pair one defense with the element it attacks.',
      'Summarize one published opinion in two sentences, with its name and citation, staying inside what the court said.',
    ],
    words: [
      { term: 'statute', means: 'a written law passed by a legislature' },
      { term: 'citation', means: 'the standard reference that lets a reader find a statute or case' },
      { term: 'paraphrase', means: 'restating in other words without changing the meaning' },
      { term: 'appellate opinion', means: 'a written decision of a higher court explaining its ruling' },
      { term: 'penalty range', means: 'the minimum and maximum punishment the code allows' },
    ],
    homework: {
      deed: 'Write the three crime pages of your field guide',
      how: '1. For each of your three crimes, use this layout: statute number and date, a plain-English elements table, the grade and penalty with “up to,” one defense tied to an element, and a two-sentence case summary with its citation. 2. Spend about 15 minutes a page. 3. Quote the statute exactly; put your plain version beside it. 4. Put your lesson 8 police-stop card on its own page. 5. Save the draft as one file.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law202-15',
    title: 'Your project, step three: check and improve it',
    minutes: 13,
    goals: [
      'Test each entry on one clear yes, one clear no and one close call',
      'Catch stale or wrong figures by checking each against its source',
      'Fix what a first reader finds unclear',
    ],
    steps: [
      {
        say: 'A draft is not a guide until it is checked. Today you try to break your own pages, so the reader never finds the mistakes first.',
        board: {
          title: 'LAW 202 · Lesson 15: Check It',
          lines: [
            'Test: one clear yes, one clear no, one close call',
            'Verify: every number and section against its source',
            'Read aloud: stumble spots mean unclear words',
            'A fresh reader finds what you cannot see',
          ],
        },
      },
      {
        say: 'The three-case test. For each crime, write three short fact patterns and run your table on them.',
        board: {
          title: 'The three-case test',
          lines: [
            'A clear YES: every element is plainly met',
            'A clear NO: one element is plainly missing',
            'A CLOSE CALL: it could go either way',
            'If your table cannot decide, the table is unclear',
          ],
        },
      },
      { say: 'Trespass examples. Yes: he enters a locked office after being told no. No: a store at business hours. Close call: an unlocked door, a missed sign.' },
      {
        check: {
          ask: 'A man walks into a store during business hours and buys a coffee. Under the practice trespass table, which row fails?',
          replies: ['The mental state', 'The act', 'The place: the building is open to the public', 'The penalty'],
          right: 2,
          why: 'Trespass in the practice statute needs a building not open to the public. A store open for business fails that row, so this is a clear no.',
        },
      },
      {
        say: 'Then verify. Numbers and section numbers are where guides most often go wrong. Check each one against the source.',
        board: {
          title: 'Verify every figure',
          lines: [
            'Reopen the official site and compare each number',
            'Check the grade line: “$1,000 or more,” or “over $1,000”?',
            'Check the date of the last change to the section',
            'Fix your note of the date you checked',
          ],
        },
      },
      { say: 'Watch the little words: “or more,” “more than,” “up to.” “$1,000 or more” makes $1,000 grand theft. “More than $1,000” does not.' },
      {
        solve: {
          title: 'Test the boundary',
          prompt: 'Your table says theft is grand theft at $1,000 or more. You test three cases of value: $999, $1,000 and $1,001. How many of the three are grand theft under your table?',
          answer: 2,
          hints: [
            'Read “or more” as including $1,000 itself.',
            'Check each amount against the line.',
            '$1,000 and $1,001 are grand; $999 is not. That is two.',
          ],
          solution: '“$1,000 or more” includes $1,000. So $1,000 and $1,001 are grand theft, and $999 is petty theft. Two of three. Testing the boundary is how you catch a wrong word.',
          after: 'Two. Boundaries are where mistakes hide.',
        },
      },
      {
        lab: {
          title: 'Checking an entry at the judge’s desk',
          at: 1,
          intro: 'Come to the judge’s desk. Noor’s draft entry is open. We will run the three-case test and the verification on it.',
          steps: [
            {
              do: 'Run the clear yes',
              ask: 'Noor’s entry says assault needs a purpose to cause injury. A man swings at another and punches him. Does the table say yes?',
              replies: ['Yes; purpose and injury are plain', 'No; there is no act', 'It cannot say'],
              right: 0,
              why: 'The swing shows purpose and the punch is the act. A clear yes is the first check that the table works.',
            },
            {
              do: 'Run the close call',
              ask: 'A man throws a ball at a friend as a joke and it hits him hard. Noor’s table cannot decide. What does that show?',
              replies: ['The case is silly', 'The table is unclear about the mental state and the harm', 'The law is broken'],
              right: 1,
              why: 'If your own table cannot decide a close case, add the line the statute draws, such as recklessness or serious harm, and say how it applies.',
            },
            {
              do: 'Verify the penalty',
              see: 'Noor reopens the sentencing section. Her page said “up to 6 months.” The code says “up to 364 days.” She corrects the page and writes the date she checked.',
            },
            {
              do: 'Read it aloud',
              ask: 'Noor stumbles on a long sentence. What should she do?',
              replies: ['Leave it; she knows what it means', 'Split it into two short sentences', 'Make it longer'],
              right: 1,
              why: 'A sentence you stumble on will lose a reader. Shorter sentences, one idea each, are clearer.',
            },
          ],
          record: 'In your own words: why check a number against its source even if you copied it carefully?',
          after: 'Good. Test, verify, read aloud. The same three checks work on any report.',
        },
      },
      { say: 'Keep a log of every change you make and why. It keeps you honest, and it is the proof that you checked.' },
      { say: 'Compare to the Model Penal Code as a sanity check. If your state’s statute uses a different word than the code does, note it. States differ.' },
      {
        say: 'Read it aloud, slowly, as if to a friend. Your ear catches what your eye skips.',
        board: {
          title: 'Read-aloud checks',
          lines: [
            'Stumble: the sentence is too long or too tangled',
            'Pause to explain: a term needs defining',
            'Skip a line: it can probably be cut',
            'Say a number: reread it against the source',
          ],
        },
      },
      { say: 'Now the fresh reader. Give the guide to one person who has not studied law. Ask two things: what was unclear, and what would you change?' },
      {
        check: {
          ask: 'A reader says one of your pages was confusing. What is the best response?',
          replies: ['Explain it to her out loud and leave the page', 'Fix the page so it works without you', 'Tell her to read it again', 'Delete the page'],
          right: 1,
          why: 'A guide has to work when you are not there. Take the confusion as a flaw in the page, and rewrite the spot she stumbled on.',
        },
      },
      { say: 'Fix in order of risk. A wrong number or a wrong rule comes first. A clumsy sentence comes last.' },
      { say: 'Check the rights card too. Compare each line to the ACLU’s page or your state court’s page, and keep only what both support. Add the date.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write a close call',
          kind: 'write',
          prompt: 'Write a close-call fact pattern for one of your crimes in four to six sentences: state the facts, say which element is in doubt, and say how you would decide. Use “element.”',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses “element”', uses: 'element', flags: 'i' },
            { name: 'Says which is in doubt', uses: 'doubt|unclear|close|uncertain|debat', flags: 'i' },
            { name: 'Gives a decision', uses: 'decide|likely|probably|conclude|would', flags: 'i' },
          ],
          hints: [
            'Describe a short scene where one fact is uncertain.',
            'Name the element that is in doubt.',
            'Say how a court would likely decide, and why.',
          ],
          solution: 'A man walks through an unlocked back door of a closed shop to ask the owner for a job. The door was unlocked and no sign was posted. The element in doubt is knowledge, because he may not have known he was not allowed inside. A court would likely decide that he lacked the required knowledge, so the trespass charge probably fails. The result might change if a sign was posted or if he had been warned before.',
          review: 'Look for a short scene with one uncertain fact, the doubtful element named, and a reasoned decision.',
          after: 'A good close call shows you understand the line, not just the rule.',
        },
      },
      {
        note: {
          prompt: 'List the three things you will fix in your draft after today’s checks, in order of importance.',
          example: 'The grand-theft line, the long sentence on page two, and the date on the rights card.',
        },
      },
      { say: 'Next time you finish and show it. Bring a clean draft.' },
    ],
    recap: [
      'Test each entry with a clear yes, a clear no and a close call. If your table cannot decide, the table is unclear.',
      'Verify every number and section against the official source, and test the boundary words: “or more,” “more than,” “up to.” Write the date you checked.',
      'Read aloud, split long sentences, and let a fresh reader find what is unclear. Rewrite the page, not the reader.',
    ],
    words: [
      { term: 'close call', means: 'a set of facts where a rule could fairly be read to go either way' },
      { term: 'verify', means: 'to check a fact against its original source' },
      { term: 'boundary case', means: 'a test case right at the line a rule draws' },
      { term: 'Model Penal Code', means: 'a model criminal code written by legal scholars that many states drew on' },
      { term: 'peer review', means: 'having someone else read and criticize your work before it is final' },
    ],
    homework: {
      deed: 'Test your pages on nine cases and fix what you find',
      how: '1. For each crime, write one clear yes, one clear no and one close call, three lines each. 2. Run your table on each and note any case it cannot decide. 3. Reopen the official sites and check every number and section against your pages; fix mistakes and update the dates. 4. Give the guide to one reader and ask what was unclear. 5. Make a list of your fixes and do them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law202-16',
    title: 'Your project, step four: finish it and show it',
    minutes: 13,
    goals: [
      'Assemble the guide so a stranger can trust and use it',
      'Describe the project on a résumé and in a thirty-second answer',
      'Name what to study and try next',
    ],
    steps: [
      {
        say: 'You have a planned, written and checked guide. Today you finish it and show it, because work nobody sees cannot help you get anywhere.',
        board: {
          title: 'LAW 202 · Lesson 16: Finish and Show',
          lines: [
            'Assemble: cover, crime pages, card, sources',
            'A clear note: education, not legal advice',
            'Show it to one real reader',
            'Put it on a résumé; say it in thirty seconds',
          ],
        },
      },
      {
        say: 'Assemble it so a stranger can trust it. Trust comes from small signs of care.',
        board: {
          title: 'What makes it trustworthy',
          lines: [
            'A cover: title, your state, your name, the date',
            'Statute numbers and dates read on every page',
            'A list of sources at the end',
            'A short note that it is education, not legal advice',
          ],
        },
      },
      { say: 'The note matters. One plain sentence: “This guide explains the law in general. It is not legal advice, and laws change. Ask a lawyer.”' },
      {
        solve: {
          title: 'Count the pages',
          prompt: 'Your finished guide has a cover, three crime pages, the rights card, and a sources page. How many pages is it?',
          answer: 6,
          unit: 'pages',
          accept: ['6 pages', 'six'],
          hints: [
            'Add the parts: cover, crimes, card, sources.',
            '1 + 3 + 1 + 1.',
            'That is 6.',
          ],
          solution: 'One cover, three crime pages, one rights card and one sources page: 1 + 3 + 1 + 1 = 6 pages. Small enough to read in ten minutes.',
          after: 'Six pages. Small enough that someone will actually read it.',
        },
      },
      {
        say: 'Show it to one real reader first, then to more. Sharing is part of the work.',
        board: {
          title: 'Showing it',
          lines: [
            'Send a PDF, not an editable file',
            'Leave out private names and details',
            'Keep one copy in a folder you control',
            'Ask the reader: what is one thing you learned?',
          ],
        },
      },
      {
        check: {
          ask: 'Before sharing the guide, which of these should you leave out?',
          replies: ['The statute numbers', 'The names of private people from news stories', 'The dates you checked', 'The note that it is not legal advice'],
          right: 1,
          why: 'Statutes, dates and the note build trust. Private people’s names add nothing and could hurt someone, so use only public court opinions.',
        },
      },
      {
        say: 'Now the résumé. A good line has three things: what you did, how much, and what it shows.',
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a strong verb: wrote, researched, built',
            'Give a number: three crimes, six pages, two sources',
            'End with the result: checked against official sources',
            'One line, not a paragraph',
          ],
        },
      },
      { say: 'Example: “Wrote a six-page guide to three crimes under [State] law, with elements tables and a rights card, checked against the code.”' },
      {
        check: {
          ask: 'Which résumé line is stronger?',
          replies: ['Interested in criminal law', 'Wrote a six-page guide to three crimes, verifying each figure against the code', 'Studied crime', 'Worked on a legal project'],
          right: 1,
          why: 'It begins with a strong verb, gives numbers, and says how it was checked. The others say nothing a reader can picture.',
        },
      },
      {
        say: 'In an interview you may be asked to tell about it. Thirty seconds, in three beats.',
        board: {
          title: 'The thirty-second answer',
          lines: [
            'What: “I wrote a field guide to three crimes in my state.”',
            'How: “I broke each statute into elements and tested it.”',
            'Result: “A reader says she can now follow a charge.”',
            'Stop. Let them ask.',
          ],
        },
      },
      {
        lab: {
          title: 'The final checklist',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has her guide laid out. Go through the last checks with her before it goes out.',
          steps: [
            {
              do: 'Check the cover',
              ask: 'Which item must be on the cover?',
              replies: ['A note that it is education, not legal advice', 'A claim that it is complete', 'Her friends’ names'],
              right: 0,
              why: 'The note sets honest expectations and protects readers who might rely on it. No guide is complete, and friends’ names are private.',
            },
            {
              do: 'Check a page',
              see: 'Noor opens the theft page. It has the statute number, the date she read it, the table, the penalty with “up to,” a defense and a case with its citation. Nothing is missing.',
            },
            {
              do: 'Check the sharing',
              ask: 'How should Noor send the guide to a reader?',
              replies: ['As a PDF, with private details left out', 'With her notes and drafts attached', 'By posting it with her address'],
              right: 0,
              why: 'A PDF is clean and cannot be edited by accident. Notes may hold private details, and an address is unsafe to post.',
            },
          ],
          record: 'In your own words: what makes a stranger trust a guide?',
          after: 'Careful and complete. That is what makes work worth sharing.',
        },
      },
      { say: 'What next? Three classes follow from this work: Evidence, Trial Advocacy and Professional Responsibility. Proof, the courtroom and a lawyer’s ethics.' },
      { say: 'In the real world you can watch a public court session, join a mock trial team, or volunteer with a legal aid group in a role that needs no license.' },
      { say: 'And keep the guide alive. Once a year, reread each statute and update the dates. A guide that is kept current is worth far more.' },
      { say: 'If law school is your goal, the LSAT is the usual test, and a pre-law adviser can map the steps. You now have work to show them.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé describing the project. Start with a strong verb and include a number and how you checked it.',
          starter: '',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'Includes a number', uses: '\\d|three|six|two', flags: 'i' },
            { name: 'Says it was checked or verified', uses: 'check|verif|official', flags: 'i' },
            { name: 'Begins with a strong verb', uses: '^(wrote|researched|built|created|drafted|produced|authored)', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like “Wrote” or “Researched.”',
            'Give the numbers: three crimes, six pages.',
            'End with how it was checked: against the official code.',
          ],
          solution: 'Wrote a six-page plain-English guide to three crimes under my state’s law, with elements tables and a police-stop rights card, each figure verified against the official code.',
          review: 'Look for a strong verb, a number, and a statement of how it was checked, all in one or two sentences.',
          after: 'That line is ready for a résumé or a portfolio page.',
        },
      },
      {
        explain: {
          ask: 'In your own words, give the thirty-second answer: what the project is, how you did it, and what it showed.',
          look: ['guide', 'elements', 'statute', 'checked'],
          model: 'I wrote a field guide to three crimes in my state. For each I broke the statute into elements, tested my table on fresh cases, and checked every number against the official code. A reader who had not studied law said she could now follow a charge.',
        },
      },
      { say: 'You started this class with a guilty act and a guilty mind. You finish it able to read a statute, test a case and explain it to someone. Well done.' },
    ],
    recap: [
      'Assemble the guide with a cover, the statute numbers and dates, a sources page and a short note that it is education, not legal advice.',
      'Share a clean PDF with private details left out, and ask a reader what she learned.',
      'Put the project on a résumé with a verb, a number and how it was checked, and say it in thirty seconds. Next: Evidence, Trial Advocacy, Ethics.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you show to others' },
      { term: 'disclaimer', means: 'a note saying what a document is not, such as legal advice' },
      { term: 'résumé bullet', means: 'a one-line description of work you did and what it shows' },
      { term: 'mock trial', means: 'a student competition where teams argue a made-up case before judges' },
      { term: 'legal aid', means: 'organizations that give free legal help to people who cannot pay' },
    ],
    homework: {
      deed: 'Finish the guide, show it to one reader and write your résumé line',
      how: '1. Add a cover with your title, state, name, date and the note that it is not legal advice. 2. Add a sources page and check each page’s statute number and date. 3. Save it as a PDF and send it to one reader, leaving out private details. 4. Ask what she learned and what was unclear. 5. Write your résumé line and your thirty-second answer, and save them with the guide.',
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
  {
    ask: 'A chart for receiving stolen property shows the item was stolen, the defendant took it home, and she kept it. The only fact on knowledge is that she paid near full value. Which row is weakest?',
    replies: ['That the item was stolen', 'That she possessed it', 'That she knew or believed it was stolen', 'That the owner exists'],
    right: 2,
    why: 'A fair price proves almost nothing about belief. The first rows have physical proof. The mental-state row is the one a defense will attack.',
  },
  {
    ask: 'Which fact is the best circumstantial proof that a buyer believed a bicycle was stolen?',
    replies: ['He paid $20 for a $600 bike after the seller said “don’t ask”', 'He owns a helmet', 'The bike was blue', 'He rode it to work'],
    right: 0,
    why: 'A price far below value plus a seller’s warning points at belief. The other facts fit an innocent buyer just as well.',
  },
  {
    ask: 'In a state with a $1,000 line, a thief takes items worth $400, $350 and $300 from one store in one plan. How is the theft graded?',
    replies: ['Three petty thefts', 'One petty theft of $400', 'A burglary', 'One grand theft of $1,050'],
    right: 3,
    why: 'Items taken in one plan are added: 400 + 350 + 300 = $1,050, which is over the line. Taken in separate incidents they would be separate thefts.',
  },
  {
    ask: 'A jury believes a defendant took a wallet but finds no force or threat was used. If the jury has been given the option, what crime is left from a robbery charge?',
    replies: ['Burglary', 'Larceny', 'Murder', 'Trespass'],
    right: 1,
    why: 'Robbery is larceny plus force or threat. Take away the force and larceny remains as the lesser included offense.',
  },
  {
    ask: 'Taylor is shoved in an argument, and the other man begins to walk away. Taylor pulls out a knife and stabs him. Why does self-defense likely fail?',
    replies: ['Taylor was too calm', 'He had no lawyer', 'The force was not proportional, and the threat was over', 'Knives are never allowed'],
    right: 2,
    why: 'A shove is not a deadly threat and the man was leaving. Self-defense needs an imminent threat and proportional force. Neither is present.',
  },
  {
    ask: 'An officer stops a car for a broken tail light and asks to search the trunk. The driver says, “I do not consent.” What must the officer have to search anyway?',
    replies: ['Nothing; the stop is enough', 'A reason such as probable cause, a warrant or another exception', 'The passenger’s permission', 'A promise to write a ticket'],
    right: 1,
    why: 'A tail light justifies the stop only. Without consent, a trunk search needs a warrant, probable cause or another exception.',
  },
  {
    ask: 'A prosecutor’s file holds a witness statement that describes the thief as much taller than the defendant. What must happen?',
    replies: ['It must be given to the defense', 'It may be kept if the defense does not ask', 'It should be destroyed', 'It goes only to the jury'],
    right: 0,
    why: 'Under Brady v. Maryland, favorable and material evidence must be disclosed to the defense, whether or not it is requested.',
  },
  {
    ask: 'A plea offer is 12 months. Trial carries a 70% chance of conviction and 24 months if convicted. What is the expected sentence at trial?',
    replies: ['12 months', '24 months', '16.8 months', '7.2 months'],
    right: 2,
    why: '0.70 × 24 = 16.8 months. It is only a rough illustration, because the client’s record, job and family also weigh, and the client decides.',
  },
  {
    ask: 'Which best describes how to answer a client who asks whether a judge will seal her record?',
    replies: ['Promise it, since it is paperwork', 'Say sealing is impossible everywhere', 'Say the judge will certainly agree', 'Check the state’s rules, explain the steps, and say the judge decides'],
    right: 3,
    why: 'Eligibility and process come from the state’s own law, and a judge makes the call. A lawyer must not promise what he cannot control.',
  },
  {
    ask: 'Your field guide says grand theft starts at “$1,000 or more.” The statute says “more than $1,000.” Which step in the project should have caught this?',
    replies: ['Verifying each figure against the official source and testing the boundary', 'Making the cover page', 'Writing the résumé line', 'Choosing a reader'],
    right: 0,
    why: 'Checking every number against the code, and testing cases at the line, catches wrong words like “or more.” A boundary test of $1,000 shows the mismatch.',
  },
];
