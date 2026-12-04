// HSCI 102 — Health Professions, Ethics & Law. Professor Ingrid Halvorsen, the
// Word Room in the Hall of Anatomy at Heartsease (stations: the demonstration
// table, the word wall; Dev the first-year student). The care team and who may
// do what; the four principles of medical ethics (autonomy, beneficence,
// nonmaleficence, justice) and how to work a case; informed consent and
// HIPAA; scope of practice, licensure, delegation and negligence. United
// States law and practice, as it is today; where states differ the lesson says
// so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hsci102-1',
    title: 'The health care team and who does what',
    minutes: 12,
    goals: [
      'Name the main roles on a care team and what each one does',
      'Tell nurses, nurse practitioners, physician assistants and physicians apart',
      'Decide which team member to call for a given need',
    ],
    steps: [
      {
        say: 'Welcome to the Word Room. This is HSCI 102. Medical Terminology is about words. This class is about people, and the rules we work under.',
        board: {
          title: 'HSCI 102 · Lesson 1: The Care Team',
          lines: [
            'No one cares for a patient alone',
            'Who does what: and who may do what',
            'Calling the right person',
            'Speaking up clearly: SBAR',
          ],
        },
      },
      { say: 'Picture one patient: Mr. Alvarez, 72, in the hospital after a stroke. Count the people he will meet in a week. It is more than you think.' },
      {
        say: 'Here are the core roles. Each has its own training, its own credential and its own job.',
        board: {
          title: 'The core team',
          lines: [
            'Physician (MD or DO): diagnoses, treats, prescribes',
            'Nurse practitioner (NP), physician assistant (PA): advanced care',
            'RN: assesses, plans, gives care, teaches, coordinates',
            'LPN/LVN: practical care under an RN or physician',
            'CNA: bathing, feeding, moving, vital signs',
          ],
        },
      },
      { say: 'Most are licensed by a state (CNAs are certified), and each is accountable for what he or she does. A title tells you training and authority.' },
      { say: 'MD and DO are both fully licensed physicians with the same practice rights. DOs also learn osteopathic manipulation, a hands-on treatment.' },
      { say: 'RNs earn an associate or bachelor’s degree and pass the NCLEX-RN. LPNs (LVNs in some states) train about a year and pass the NCLEX-PN.' },
      { say: 'NPs and PAs are advanced-practice clinicians. They diagnose and prescribe. How independently they may work is set by each state, and it varies.' },
      {
        check: {
          ask: 'Who has the broadest legal authority to diagnose a condition and order treatment, with no one supervising?',
          replies: ['A certified nursing assistant', 'A licensed practical nurse', 'A physician', 'A medical assistant'],
          right: 2,
          why: 'Physicians have the fullest scope. NPs and PAs may diagnose and prescribe too, but their independence depends on state law. CNAs, LPNs and MAs work under others’ direction.',
        },
      },
      {
        say: 'Then the therapists and technologists. These are the people who restore a patient, or find what is wrong.',
        board: {
          title: 'The rest of the team',
          lines: [
            'PT: movement and walking · OT: daily tasks (dressing, eating)',
            'Speech-language pathologist: speech and swallowing',
            'Respiratory therapist: breathing, ventilators, oxygen',
            'Pharmacist (PharmD): checks and dispenses drugs',
            'Dietitian (RD) · social worker · lab and imaging staff',
          ],
        },
      },
      {
        lab: {
          title: 'Who do you call?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has Mr. Alvarez’s needs on four cards. For each one, we pick the right person.',
          steps: [
            {
              do: 'Read card one: he cannot stand from the chair',
              ask: 'Who works on his walking and strength?',
              replies: ['Dietitian', 'Physical therapist', 'Pharmacist'],
              right: 1,
              why: 'A physical therapist restores movement, balance and strength. A dietitian handles nutrition, and a pharmacist handles the drugs.',
            },
            {
              do: 'Read card two: he coughs when he drinks water',
              ask: 'Whom do you call about his swallowing?',
              replies: ['Speech-language pathologist', 'Radiologic technologist', 'Social worker'],
              right: 0,
              why: 'Swallowing problems after a stroke belong to a speech-language pathologist, who tests and treats swallowing as well as speech.',
            },
            {
              do: 'Read card three: his daughter cannot afford his rehab',
              ask: 'Who helps with insurance, home care and benefits?',
              replies: ['Physician', 'Social worker or case manager', 'Respiratory therapist'],
              right: 1,
              why: 'Social workers and case managers connect patients with coverage, community resources and the move home.',
            },
            {
              do: 'Read card four: two of his medicines may clash',
              see: 'Dev says the answer is the pharmacist, who reviews every order for interactions and doses. “It is never rude to call pharmacy,” he adds. “It is their job.”',
            },
          ],
          record: 'In your own words: why does one patient need so many different professionals?',
          after: 'Good care is a handoff of expertise. Each person sees something the others cannot.',
        },
      },
      { say: 'So how do these people talk to each other? A common frame is SBAR. It keeps a call short and complete.' },
      { say: 'Many errors in health care are not a lack of skill. They are a handoff that left something out. Clear frames fix that.' },
      {
        say: 'SBAR is four steps. Use it to call a doctor, report to the next shift, or raise any concern.',
        board: {
          title: 'SBAR',
          lines: [
            'S  Situation: what is happening right now',
            'B  Background: the key history',
            'A  Assessment: what you think the problem is',
            'R  Recommendation: what you want done, and when',
          ],
        },
      },
      {
        check: {
          ask: 'A nurse says: “His pressure is 80/50 and he is dizzy. He’s on a new BP drug. I think it’s too strong. Please come see him.” The last sentence is…',
          replies: ['Situation', 'Background', 'Assessment', 'Recommendation'],
          right: 3,
          why: 'Asking the doctor to come and see him is the recommendation. The vital signs are the situation, the new drug the background and “too strong” the assessment.',
        },
      },
      {
        solve: {
          title: 'Who is the right therapist?',
          prompt: 'After his stroke, Mr. Alvarez needs to relearn buttoning a shirt and using a fork. Which therapist helps with daily tasks like these? Type the job title.',
          answer: 'occupational therapist',
          accept: ['OT', 'an OT', 'occupational therapy', 'occupational therapists', 'an occupational therapist', 'the occupational therapist'],
          hints: ['It is not the one for walking.', 'The word starts with “occupational.”', 'OT.'],
          solution: 'Occupational therapists help people regain the skills of daily living, such as dressing, eating and writing. Physical therapists focus on movement, such as walking and strength.',
          after: 'The two sound alike and work together. Know which one you are calling.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “A nurse practitioner is basically a nurse, and a physician assistant works for a doctor.” What would you say?',
          look: ['advanced', 'diagnose', 'prescribe', 'state'],
          model: 'NPs and PAs are advanced-practice clinicians with graduate training. Both can diagnose and prescribe. How independently they practice depends on state law. An NP is trained in the nursing model, a PA in the medical model.',
        },
      },
      { say: 'Next time we step back from roles and ask a harder question: when two good things pull apart, how do you decide what is right?' },
    ],
    recap: [
      'The team has many credentialed roles: physicians, NPs, PAs, RNs, LPNs, CNAs, therapists, pharmacists and more, each with its own scope.',
      'Pick the person for the need: PT for movement, OT for daily tasks, speech therapy for swallowing, pharmacy for drugs.',
      'SBAR (situation, background, assessment, recommendation) keeps a message short, clear and complete.',
    ],
    words: [
      { term: 'RN', means: 'registered nurse, who assesses, plans and gives care' },
      { term: 'LPN/LVN', means: 'licensed practical or vocational nurse, who gives care under an RN or physician' },
      { term: 'nurse practitioner', means: 'an advanced-practice nurse who can diagnose and prescribe' },
      { term: 'physician assistant', means: 'an advanced-practice clinician who diagnoses and prescribes' },
      { term: 'occupational therapist', means: 'a therapist who helps patients regain daily living skills' },
      { term: 'SBAR', means: 'a communication frame: situation, background, assessment, recommendation' },
    ],
    homework: {
      deed: 'Interview a health professional about a day on the job',
      how: 'Ask someone you know (or contact a clinic and ask) for fifteen minutes. Ask: what is your title, your training and license, what do you do in a day, and who do you work with most? Write what you learn in half a page.',
      link: 'https://www.bls.gov/ooh/healthcare/home.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hsci102-2',
    title: 'Four principles of medical ethics',
    minutes: 13,
    goals: [
      'Name and explain autonomy, beneficence, nonmaleficence and justice',
      'Spot which principles pull against each other in a case',
      'Work a case with a simple four-step method',
    ],
    steps: [
      {
        say: 'Most days in health care the right thing is plain. Once in a while it is not. Today you get a way of thinking for those days.',
        board: {
          title: 'Lesson 2: The Four Principles',
          lines: [
            'Autonomy · Beneficence',
            'Nonmaleficence · Justice',
            'When they pull apart',
            'A method for working a case',
          ],
        },
      },
      { say: 'Start with a case. Ms. Park, 55, has cancer. Chemotherapy might add a year, with hard side effects. She says no. Her son begs you to change her mind.' },
      { say: 'Whose decision is it? Whose job is it to make her well? What if the treatment makes her life worse? Four principles help sort that out.' },
      {
        say: 'Two ethicists, Beauchamp and Childress, set out these four ideas in 1979. They are now the common language of medical ethics.',
        board: {
          title: 'The four principles',
          lines: [
            'Autonomy: respect the patient’s own choices',
            'Beneficence: do good, act for the patient’s benefit',
            'Nonmaleficence: do no harm',
            'Justice: be fair in who gets care and how',
          ],
        },
      },
      { say: 'Autonomy means a patient with decision-making capacity gets to decide about her own body, even when you disagree. That includes refusing treatment.' },
      {
        say: 'Beneficence is the duty to help. Nonmaleficence is the duty not to harm. They fight: nearly every treatment helps and hurts.',
        board: {
          title: 'Benefit against burden',
          lines: [
            'Surgery: may cure, and may harm',
            'Chemotherapy: may extend life, and causes side effects',
            'Antibiotics: treat infection, and may cause a reaction',
            'The question: does the good outweigh the harm, for HER?',
          ],
        },
      },
      { say: 'Justice is fairness: similar patients get similar care, and scarce things, like organs or ICU beds, are shared by fair rules, not by who someone is.' },
      {
        check: {
          ask: 'One ICU bed, two equally sick patients. The hospital decides by a fair rule, not by who is richer or better known. Which principle is that?',
          replies: ['Autonomy', 'Nonmaleficence', 'Justice', 'Beneficence'],
          right: 2,
          why: 'Fair treatment and fair sharing of scarce resources is justice. The rule must not rest on wealth, status or other factors that have nothing to do with need.',
        },
      },
      {
        lab: {
          title: 'Sorting cases at the word wall',
          at: 1,
          intro: 'Come to the word wall, where the four principles are posted. Dev has three cases. Say which principles are in tension.',
          steps: [
            {
              do: 'Read case one: a patient refuses a blood transfusion',
              ask: 'She is an adult and fully understands. Her team believes blood would save her. Which principles pull apart?',
              replies: ['Justice and nonmaleficence', 'Beneficence and nonmaleficence only', 'Autonomy and beneficence'],
              right: 2,
              why: 'The team wants to help (beneficence), but she has the right to decide (autonomy). A capable adult may refuse treatment, even life-saving treatment.',
            },
            {
              do: 'Read case two: a drug may extend life but causes severe harm',
              ask: 'Which two principles are in tension?',
              replies: ['Autonomy and justice', 'Beneficence and nonmaleficence', 'Justice and beneficence'],
              right: 1,
              why: 'The drug may do good (beneficence) and also harm (nonmaleficence). Weighing benefit against burden with the patient is the work of the case.',
            },
            {
              do: 'Read case three: a drug is rationed in a shortage',
              ask: 'Which principle matters most in deciding who gets it?',
              replies: ['Justice', 'Autonomy', 'Nonmaleficence'],
              right: 0,
              why: 'Rationing is a question of fair allocation. The hard part is agreeing on the rule, such as need, likely benefit or a lottery, before the shortage hits.',
            },
            {
              do: 'Ask what the cases share',
              see: 'Dev: “None of them has a trick answer. The principles do not give you the decision. They tell you what to talk about, and who to bring to the table.”',
            },
          ],
          record: 'In your own words: why do the principles not always give one clear answer?',
          after: 'Right. They are a map, not a machine. The skill is weighing them with care.',
        },
      },
      {
        say: 'One piece first: capacity. It is the ability to make one particular decision. Here are its four parts.',
        board: {
          title: 'Decision-making capacity',
          lines: [
            'Understand the facts of the situation',
            'Appreciate how they apply to her own life',
            'Reason about the options and their results',
            'Express a clear choice',
          ],
        },
      },
      { say: 'Capacity is judged for each decision, by the clinician, in the moment. Competence is the legal word, decided by a court.' },
      { say: 'A confused patient may lack capacity today and have it tomorrow. And disagreeing with you is never proof that she lacks it.' },
      {
        say: 'Here is a four-step way to work through any case. Keep it handy.',
        board: {
          title: 'Working a case',
          lines: [
            '1. Facts: diagnosis, options, the patient’s wishes, capacity',
            '2. Principles: which apply, which pull apart',
            '3. Options: what could be done, and who decides',
            '4. Decide and explain, then write down why',
            'Not sure? Ask for an ethics consult.',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Lee, 80, has dementia and cannot understand his diagnosis. His daughter holds his health care proxy. Whose decision is it?',
          replies: ['His own, always', 'The daughter, who speaks for him based on his wishes', 'The nurse’s, as the person closest to him', 'Whoever the hospital chooses'],
          right: 1,
          why: 'Without capacity, a legally named proxy or surrogate decides based on what he would want. That still honors his autonomy, through the proxy.',
        },
      },
      {
        code: {
          title: 'Work the case on paper',
          kind: 'write',
          prompt: 'Ms. Park, an adult with capacity, refuses chemotherapy that her doctors recommend. In 3 to 6 sentences, name two principles in tension and say what you would do.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Names autonomy', uses: 'autonomy', flags: 'i' },
            { name: 'Names another principle', uses: 'beneficence|nonmaleficence|justice', flags: 'i' },
            { name: 'Mentions capacity or her choice', uses: 'capacity|decision|choice|right to', flags: 'i' },
          ],
          hints: ['Start with the principle that protects her right to choose.', 'Name the principle behind the doctors’ recommendation.', 'Say what you would do: listen, confirm capacity, explain, respect her choice.'],
          solution: 'Autonomy and beneficence are in tension. Ms. Park has capacity, so she has the right to refuse treatment. Her doctors want to help, which is beneficence. I would listen to her reasons, make sure she understands the choices, and respect her decision while offering comfort care and keeping the door open.',
          review: 'Look for two principles correctly named, her capacity noted, and a plan that respects her choice while still caring for her.',
          after: 'That is how real ethics notes read: clear, kind and reasoned.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a time you wanted to help someone who did not want it. Which two principles were pulling?',
          example: 'I wanted my friend to see a doctor (beneficence), but it was his choice (autonomy).',
        },
      },
      { say: 'Next time, we put autonomy to work in the law: consent, and the privacy rules that guard what a patient tells you.' },
    ],
    recap: [
      'The four principles are autonomy, beneficence, nonmaleficence and justice.',
      'A patient with capacity may refuse treatment, and a proxy speaks for one without it.',
      'Work a case in four steps: facts, principles, options, decide and explain. Get an ethics consult when stuck.',
    ],
    words: [
      { term: 'autonomy', means: 'respect for a patient’s right to make her own choices about care' },
      { term: 'beneficence', means: 'the duty to act for the patient’s benefit' },
      { term: 'nonmaleficence', means: 'the duty to avoid causing harm' },
      { term: 'justice', means: 'fairness in who gets care and how scarce resources are shared' },
      { term: 'capacity', means: 'the ability to understand, reason about and choose among options' },
      { term: 'health care proxy', means: 'a person named to make medical decisions when a patient cannot' },
    ],
    homework: {
      deed: 'Work one real ethics case from the news with the four principles',
      how: 'Find a news story or a published case about a medical decision (a refused treatment, a shortage, a family disagreement). Write four short paragraphs: the facts, the principles in tension, the options, and what you would decide and why.',
      link: 'https://depts.washington.edu/bhdept/ethics-medicine',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hsci102-3',
    title: 'Consent, privacy and HIPAA',
    minutes: 13,
    goals: [
      'Describe what informed consent includes and who may give it',
      'Explain what HIPAA protects and who must follow it',
      'Tell a permitted use of health information from a violation',
    ],
    steps: [
      {
        say: 'Last time you met autonomy. The law gives it teeth in two places: consent before care, and privacy about what the care reveals.',
        board: {
          title: 'Lesson 3: Consent and Privacy',
          lines: [
            'Informed consent: what it takes',
            'When someone else consents, and emergencies',
            'HIPAA: what it protects and who it binds',
            'Permitted uses and violations',
          ],
        },
      },
      { say: 'Informed consent is a conversation before it is a form. The patient agrees to a treatment after understanding it, and the agreement is voluntary.' },
      {
        say: 'Here is what the conversation has to cover.',
        board: {
          title: 'Informed consent',
          lines: [
            'The condition and the proposed treatment, in plain words',
            'The main risks and the expected benefits',
            'The alternatives, including doing nothing',
            'The patient understands, with capacity, and is not pressured',
            'The form records the talk. It is not the consent.',
          ],
        },
      },
      { say: 'The clinician who will do the procedure is responsible for that talk. A signature with no real talk is not informed consent.' },
      { say: 'A patient may say no, or change her mind at any time before or during care. Saying yes today does not mean saying yes forever.' },
      {
        check: {
          ask: 'A nursing assistant hands a patient a consent form for surgery and says, “Just sign here.” No one has explained the risks. Is this informed consent?',
          replies: ['Yes, a signature is all that is needed', 'No, the explanation and understanding are missing', 'Yes, if the patient is over 18', 'No, a nurse must sign instead'],
          right: 1,
          why: 'Consent requires the talk: nature, risks, benefits, alternatives, and the patient’s understanding. The form only documents it.',
        },
      },
      {
        say: 'Who gives consent depends on who the patient is.',
        board: {
          title: 'Who consents?',
          lines: [
            'An adult with capacity: the patient herself',
            'A child: usually a parent or guardian (exceptions vary by state)',
            'An adult without capacity: a proxy or surrogate',
            'An emergency, patient unable: implied consent',
          ],
        },
      },
      { say: 'Check your state for the exceptions. Many let teens consent on their own to some care, such as certain mental health or reproductive services.' },
      { say: 'In a true emergency, if delay risks life and the patient cannot consent, the law assumes she would agree to care. That is implied consent.' },
      {
        say: 'Now privacy. In 1996 Congress passed HIPAA, and its Privacy Rule guards a patient’s health information.',
        board: {
          title: 'HIPAA in a nutshell',
          lines: [
            'Protects PHI: protected health information',
            'Binds covered entities: providers, health plans, clearinghouses',
            'And their business associates (billing firms, for example)',
            'Allowed without permission: treatment, payment, operations',
            'Most other uses need the patient’s written okay',
          ],
        },
      },
      { say: 'The law sets some exceptions, such as reports to public health officials.' },
      { say: 'PHI is health information that identifies a person: a name, a date, a record number, even a photo. Use only the minimum necessary for the job.' },
      { say: 'HIPAA does not bind everyone. It binds your hospital, and you as part of it. A patient may share her own news, and most apps are not covered.' },
      {
        check: {
          ask: 'Which of these must follow the HIPAA Privacy Rule?',
          replies: ['A hospital billing company working for a clinic', 'A patient posting about her own surgery', 'A neighbor who overhears an ambulance call', 'A friend who is told about a diagnosis'],
          right: 0,
          why: 'A business associate that handles PHI for a covered entity is bound, as the clinic is. HIPAA does not reach a patient’s own posts, or ordinary people who happen to learn something.',
        },
      },
      {
        lab: {
          title: 'Permitted or not?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has four situations on cards. For each one, we decide: permitted, or a violation.',
          steps: [
            {
              do: 'Read card one: you talk about a patient in the elevator',
              ask: 'Strangers are standing beside you. Is it okay?',
              replies: ['Yes, if you leave out the name', 'No, keep patient talk where strangers cannot hear', 'Yes, it is only a hallway'],
              right: 1,
              why: 'Even without a name, details can identify someone. Keep patient talk where it cannot be overheard.',
            },
            {
              do: 'Read card two: a doctor sends a chart to a specialist',
              ask: 'The specialist will treat her. Is it permitted?',
              replies: ['Yes, sharing for treatment is allowed', 'No, it needs a signed form each time', 'No, only the patient may share it'],
              right: 0,
              why: 'HIPAA allows sharing for treatment, payment and operations without extra authorization. The minimum-necessary rule does not apply to sharing with a provider for treatment.',
            },
            {
              do: 'Read card three: you look up a neighbor’s chart',
              ask: 'You do not treat him. Is this okay?',
              replies: ['Yes, you work there', 'No, it is a violation, even without telling anyone', 'Yes, if you do not tell anyone'],
              right: 1,
              why: 'Access needs a work reason. Looking up a record without one is a violation, and it is how many employees lose their jobs. Systems log who opens what.',
            },
            {
              do: 'Read card four: you post a photo of a patient’s X-ray online',
              see: 'Dev: “No name on it. But it shows a date, a hospital and a rare injury. People could tell who it is. Do not post anything about a patient. If it is a real teaching need, ask for the patient’s written permission.”',
            },
          ],
          record: 'In your own words: what question do you ask before you open or share a record?',
          after: 'The test is simple: do I have a work reason, and is this the minimum I need? If not, close it.',
        },
      },
      { say: 'Patients have rights too: to see and copy their records, to ask for corrections, and to get a list of certain disclosures.' },
      {
        solve: {
          title: 'How long to answer a records request?',
          prompt: 'A patient asks for a copy of her medical records. Under the long-standing HIPAA rule, within how many days must a provider respond, before any extension? Type the number.',
          answer: 30,
          unit: 'days',
          hints: ['It is about one month.', 'One 30-day extension is allowed if the patient is told why.', 'The number is 30.'],
          solution: 'HIPAA has long required action on a records request within 30 days, with one 30-day extension if a written reason is given. A final rule issued in November 2026 cuts the 30 days to 15 once it takes effect in 2027.',
          after: 'Her records are hers to see. A clinic that stalls is breaking the rule.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a signed consent form is not the same as informed consent.',
          look: ['conversation', 'understand', 'risks', 'form'],
          model: 'Informed consent is a conversation in which the patient learns the treatment, its risks, benefits and alternatives and understands them. The form only records that this happened. A signature without the talk is not informed consent.',
        },
      },
      { say: 'Next, the last piece: who is allowed to do what, how licenses work, and what happens when care goes wrong.' },
    ],
    recap: [
      'Informed consent is a talk covering the treatment, its risks and benefits and the alternatives, with a patient who understands and is free to say no.',
      'HIPAA protects identifiable health information and binds providers, plans and their business associates.',
      'Use it only with a work reason and the minimum necessary. Looking up a record out of curiosity is a violation.',
    ],
    words: [
      { term: 'informed consent', means: 'agreement to care after understanding its risks, benefits and alternatives' },
      { term: 'implied consent', means: 'the legal assumption that a patient in an emergency would agree to life-saving care' },
      { term: 'HIPAA', means: 'the 1996 federal law whose Privacy Rule protects health information' },
      { term: 'PHI', means: 'protected health information: identifiable health data' },
      { term: 'covered entity', means: 'a provider, health plan or clearinghouse that must follow HIPAA' },
      { term: 'minimum necessary', means: 'using or sharing only as much information as the task needs' },
    ],
    homework: {
      deed: 'Read your own HIPAA Notice of Privacy Practices',
      how: 'Find the privacy notice from your doctor, clinic or insurer (they must give you one). Read it. Write down three things: how they may use your information without asking, one right you have, and who to contact with a complaint.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hsci102-4',
    title: 'Scope of practice, licensure and liability',
    minutes: 13,
    goals: [
      'Explain what a license is and who grants it',
      'Say what scope of practice means and why it limits and protects',
      'Name the four elements of negligence',
    ],
    steps: [
      {
        say: 'Last lesson you saw what the law says about a patient’s choices and privacy. Today: what the law says about you.',
        board: {
          title: 'Lesson 4: Scope, License, Liability',
          lines: [
            'Licensure and certification',
            'Scope of practice',
            'Delegation: passing tasks on safely',
            'Negligence and standard of care',
          ],
        },
      },
      { say: 'A license is a legal permission to practice a profession. Without it, doing the work is against the law, however skilled you are.' },
      { say: 'In the U.S., licenses come from the states, not the federal government. A state board, such as a board of nursing, can issue or revoke one.' },
      {
        say: 'A license takes a few things to earn, and a few to keep.',
        board: {
          title: 'Getting and keeping a license',
          lines: [
            'Graduate from an approved program',
            'Pass the national exam (NCLEX for nurses)',
            'Meet the state’s other rules: background check, fee',
            'Renew on schedule with continuing education',
            'A board can discipline, suspend or revoke',
          ],
        },
      },
      { say: 'Certification is different. A national body often gives it to show a skill, such as a specialty. Some jobs need both.' },
      { say: 'The license comes with a boundary. Scope of practice is the set of things the law lets your profession do, defined by each state’s practice act.' },
      {
        check: {
          ask: 'A nurse moves from one state to another. Whose scope-of-practice rules apply to her work in the new state?',
          replies: ['The old state’s rules', 'The federal government’s rules', 'The new state’s rules', 'Her employer’s rules alone'],
          right: 2,
          why: 'Scope is set by state law, and you follow the rules of the state where you practice. Many states share licenses through a compact, but the rules of the state you work in still apply.',
        },
      },
      { say: 'Scope protects patients from people doing what they were not trained for. It protects you too: outside your scope, the right answer is no.' },
      {
        lab: {
          title: 'Inside the line or outside it?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has three requests from a busy unit. For each, we decide whether it is inside the scope.',
          steps: [
            {
              do: 'Request one: an RN asks an aide to take vital signs',
              ask: 'Is this within the assistant’s scope?',
              replies: ['Yes, vital signs are a basic task for a CNA', 'No, only a physician may take vital signs', 'No, only a pharmacist may'],
              right: 0,
              why: 'Taking and recording vital signs is a core CNA task. The nurse still owns the assessment of what the numbers mean.',
            },
            {
              do: 'Request two: a medical assistant gives a diagnosis',
              ask: 'Is that in scope?',
              replies: ['Yes, any staff member can', 'No, diagnosing and explaining a diagnosis belong to a licensed provider', 'Yes, if the patient asks'],
              right: 1,
              why: 'Diagnosis is beyond a medical assistant’s scope. The assistant can say, “Let me get the provider,” and that is the right answer.',
            },
            {
              do: 'Request three: a nurse is told to give an unknown drug',
              ask: 'What should she do first?',
              replies: ['Give it, since the doctor ordered it', 'Skip it and say nothing', 'Look up the drug and clarify the order before giving it'],
              right: 2,
              why: 'A nurse is accountable for what she gives. She must understand the drug and question an order that seems wrong, and may refuse an unsafe one while escalating.',
            },
            {
              do: 'Ask how Dev decides when unsure',
              see: 'Dev: “Three questions. Does my license allow it? Am I trained for it? Is it in my facility’s policy? If any answer is no, I stop and ask.”',
            },
          ],
          record: 'Write the three questions Dev asks before doing a task he is unsure of.',
          after: 'Inside the line, you act. Outside it, you ask. Either way, you are protecting the patient and yourself.',
        },
      },
      { say: 'Teams pass tasks along all the time. Delegation hands a task to someone else while you stay accountable. It must be within their scope.' },
      {
        say: 'Nurses use five rights of delegation. Notice what stays with the nurse.',
        board: {
          title: 'Five rights of delegation',
          lines: [
            'Right task: one the person is allowed and able to do',
            'Right circumstance: a stable patient, enough resources',
            'Right person: trained and competent for it',
            'Right direction: clear instructions and what to report',
            'Right supervision: follow up and evaluate',
          ],
        },
      },
      { say: 'The RN may not delegate the assessment, the plan or the judgment itself. A task can be handed on. Responsibility for the patient stays put.' },
      {
        say: 'When care goes wrong, the law asks whether there was negligence. It has four parts, and a patient must show all four.',
        board: {
          title: 'Negligence: all four',
          lines: [
            'Duty: the clinician owed the patient care',
            'Breach: care fell below the standard of care',
            'Causation: the breach caused the harm',
            'Damages: the patient was actually hurt',
            'Professional negligence is called malpractice',
          ],
        },
      },
      { say: 'The standard of care is what a reasonably careful clinician with the same training would do in the same situation. It is not perfection.' },
      {
        check: {
          ask: 'Against unit rules, a nurse forgets to turn on a fall-risk patient’s bed alarm. He does not fall and is fine. Which element is clearly missing?',
          replies: ['Duty', 'Breach', 'The standard of care', 'Damages'],
          right: 3,
          why: 'The nurse owed a duty and likely breached it, but nobody was harmed, so no damages. A near miss still deserves an incident report so the unit can learn.',
        },
      },
      {
        code: {
          title: 'Explain a limit to a friend',
          kind: 'write',
          prompt: 'A friend who is a nursing assistant is annoyed that she cannot do something the nurse can. In 3 to 6 sentences, explain scope of practice and the license behind it.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Uses the term scope of practice', uses: 'scope of practice', flags: 'i' },
            { name: 'Mentions the license', uses: 'licen[sc]e', flags: 'i' },
            { name: 'Mentions the state', uses: 'state', flags: 'i' },
            { name: 'Says why it protects patients', uses: 'protect|safe|safety|harm', flags: 'i' },
          ],
          hints: ['Say what scope of practice means.', 'Mention that the state sets it and issues the license.', 'End with why it protects patients, and what she can do instead: ask the nurse.'],
          solution: 'Scope of practice is the list of tasks the law lets a profession do, and each state sets it. A license is the state’s permission to do that work, based on training and an exam. The limits protect patients from people doing things they were not trained for. When a task is outside your scope, you ask the nurse, and that is the safe choice.',
          review: 'Look for a correct definition of scope, the state’s role in licensing, and a patient-safety reason. A friendly tone helps.',
          after: 'That is a fair answer, and a kind one. Limits are not an insult. They are a safeguard.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write what you will do when you are asked to do something outside your scope or training.',
          example: 'Stop, say I am not trained or licensed for that, and ask who is.',
        },
      },
      { say: 'That is the course: people, principles, consent and the law. Carry those habits into the rest of your program, and into every shift.' },
    ],
    recap: [
      'A license is permission from a state board to practice. It follows a program, an exam and the state’s rules, and it can be taken away.',
      'Scope of practice, set by state law, says what your profession may do. Outside it, you stop and ask.',
      'Negligence needs all four: duty, breach, causation and damages. The standard of care is what a reasonable clinician would do.',
    ],
    words: [
      { term: 'license', means: 'legal permission from a state to practice a profession' },
      { term: 'scope of practice', means: 'what a profession may legally do, set by state law' },
      { term: 'delegation', means: 'handing a task to another person while staying accountable for it' },
      { term: 'standard of care', means: 'what a reasonably careful clinician would do in the same situation' },
      { term: 'negligence', means: 'failing to give the care a reasonable clinician would, causing harm' },
      { term: 'malpractice', means: 'negligence by a professional, with harm to a patient' },
    ],
    homework: {
      deed: 'Look up your state’s rules for one health profession',
      how: 'Choose a profession you may enter: nurse, medical assistant, dental hygienist. Find your state’s board website. Write down: who issues the license, what training and exam it needs, and one thing the profession may NOT do.',
      link: 'https://www.ncsbn.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'After a stroke, a patient needs to relearn how to dress and feed himself. Who works on those daily skills?',
    replies: ['A pharmacist', 'An occupational therapist', 'A respiratory therapist', 'A radiologic technologist'],
    right: 1,
    why: 'Occupational therapists help people regain daily living skills. Physical therapists work on walking and strength.',
  },
  {
    ask: 'A nurse calls a physician: “Mrs. Cole’s oxygen is 86%. She has COPD and just started a new drug. I think she needs more oxygen. Can you come now?” Which SBAR part is the last sentence?',
    replies: ['Recommendation', 'Situation', 'Background', 'Assessment'],
    right: 0,
    why: 'Asking for what she wants done, and when, is the recommendation. The oxygen level is the situation, COPD and the drug the background, and her judgment the assessment.',
  },
  {
    ask: 'An adult with decision-making capacity refuses a treatment her doctors recommend. Which principle most directly protects her right to say no?',
    replies: ['Beneficence', 'Nonmaleficence', 'Justice', 'Autonomy'],
    right: 3,
    why: 'Autonomy is respect for a capable patient’s own choices, including refusal. Beneficence, the wish to help, is the principle that pulls the other way.',
  },
  {
    ask: 'A hospital must divide a small supply of a scarce drug among many patients by a fair rule. Which principle is at the center?',
    replies: ['Justice', 'Autonomy', 'Beneficence', 'Nonmaleficence'],
    right: 0,
    why: 'Fair sharing of scarce resources is justice. The other principles still matter, but the question is who gets the drug and by what fair rule.',
  },
  {
    ask: 'Which situation is a real example of informed consent?',
    replies: ['A patient signs a form handed over at the front desk', 'A family member agrees by phone to a procedure for a capable adult', 'The surgeon explains the risks, benefits and alternatives, and the patient asks questions and agrees', 'A patient is told about the benefits but not the risks'],
    right: 2,
    why: 'Informed consent is a conversation with understanding and a voluntary yes. The form only records it. A family member cannot consent for a capable adult.',
  },
  {
    ask: 'Which of these is a HIPAA violation?',
    replies: ['A hospital sends a chart to the patient’s specialist for her care', 'A patient asks for and receives her own record', 'A billing office uses records to send a claim to insurance', 'A nurse opens a coworker’s chart out of curiosity, with no work reason'],
    right: 3,
    why: 'Access needs a work reason. Treatment, payment and operations are permitted uses, and patients may see their own records. Curiosity is not a permitted use.',
  },
  {
    ask: 'A patient asks a clinic for a copy of her record. Under the long-standing HIPAA rule, how long does the clinic have to respond?',
    replies: ['24 hours', '30 days, with one possible 30-day extension', 'One year', 'It has no time limit'],
    right: 1,
    why: 'The long-standing rule is 30 days, with one extension of up to 30 days if the patient is told why. A 2026 rule cuts it to 15 days from 2027, and some states set shorter limits.',
  },
  {
    ask: 'Who issues licenses to practice nursing in the United States?',
    replies: ['The federal Department of Education', 'The nurse’s employer', 'Each state’s board of nursing', 'The national hospital association'],
    right: 2,
    why: 'Licensure is by the state. A board of nursing issues, renews and, when needed, disciplines licenses. National exams like the NCLEX are one requirement.',
  },
  {
    ask: 'A medical assistant is asked to tell a patient her diagnosis and to start a new prescription. What is the best response?',
    replies: ['Do it, since the doctor is busy', 'Do half and let the doctor finish', 'Say it is outside her scope and ask the licensed provider to do it', 'Explain it only if the patient insists'],
    right: 2,
    why: 'Diagnosing and prescribing are outside a medical assistant’s scope. Declining and getting the right person protects the patient and the assistant.',
  },
  {
    ask: 'Which set lists all four elements a patient must show to prove negligence?',
    replies: ['Intent, breach, harm and cost', 'Duty, breach, causation and damages', 'Duty, fault, license and harm', 'Consent, breach, privacy and damages'],
    right: 1,
    why: 'Negligence requires a duty, a breach of the standard of care, causation and actual damages. Missing any one defeats the claim.',
  },
];
