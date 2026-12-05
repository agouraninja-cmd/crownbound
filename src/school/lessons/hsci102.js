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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hsci102-5',
    title: 'Working harder ethics cases',
    minutes: 13,
    goals: [
      'Gather the facts of a case before reaching for a principle',
      'Weigh a family’s wishes against a capable patient’s choice',
      'Write an ethics note that the next shift can follow',
    ],
    steps: [
      {
        say: 'Welcome back to the Word Room. In Unit 1 you met the four principles. Now we practice on cases that push back.',
        board: {
          title: 'Lesson 5: Harder Cases',
          lines: [
            'Facts first, values second',
            'When a family pushes',
            'Options beyond yes and no',
            'Writing the ethics note',
          ],
        },
      },
      { say: 'Here is the case. Mr. Okafor, 79, has kidney failure and dialysis three times a week. He tells you he is tired and wants to stop.' },
      { say: 'His daughter pulls you aside. “He’s just depressed. Please don’t let him quit.” Your stomach tightens. Good. That means you are paying attention.' },
      {
        say: 'Do not reach for a principle yet. Start with the facts. Most ethics trouble starts with a fact nobody checked.',
        board: {
          title: 'Facts before ethics',
          lines: [
            'The condition, and what happens with and without treatment',
            'Capacity for THIS decision',
            'Anything treatable clouding it: pain, delirium, depression',
            'What he has said before, and to whom',
            'Who is asking, and why',
          ],
        },
      },
      { say: 'Depression can cloud a choice, but it does not erase capacity by itself. Check capacity, treat the depression if it is there, and keep talking.' },
      {
        check: {
          ask: 'Which of these is a fact to gather, not a value to weigh?',
          replies: ['Whether stopping dialysis is right', 'Whether Mr. Okafor can explain his choice and its results', 'Whether the daughter loves him enough', 'Whether the team feels uncomfortable'],
          right: 1,
          why: 'Whether he can understand and explain his choice is a fact about capacity. The rest are judgments and feelings, which come after the facts are in.',
        },
      },
      { say: 'First talk with Mr. Okafor himself, unhurried. Ask what “tired” means to him: tired of the machine, the chair, the long days, or of living?' },
      { say: 'Now the daughter. She knows him well and she is frightened. Listen to her. But a patient with capacity decides. She is a voice, not the decider.' },
      { say: 'Good ethics also widens the choices. Yes or no is rarely the only way out. Look for something between.' },
      {
        say: 'Here are the options a good team puts on the table with him.',
        board: {
          title: 'Between yes and no',
          lines: [
            'Continue as before',
            'A time-limited trial: try it, then review on a set date',
            'Change the schedule or the setting',
            'Stop dialysis, with palliative care for comfort',
            'Ask palliative care or an ethics consult to join',
          ],
        },
      },
      { say: 'Stopping dialysis is a recognized choice. Palliative care treats symptoms and supports the family, and it is not the same as giving up.' },
      {
        check: {
          ask: 'Mr. Okafor has capacity, understands his choice and still wants to stop. His daughter objects. What should the team do?',
          replies: ['Overrule him, since family knows best', 'Call a court at once', 'Respect his choice, include his daughter in the talk and offer palliative support', 'Delay the decision until she agrees'],
          right: 2,
          why: 'A capable patient’s informed choice stands. The team still cares for the daughter, explains, and brings in support. Her agreement is welcome, not required.',
        },
      },
      {
        lab: {
          title: 'Three cases on the word wall',
          at: 1,
          intro: 'Come to the word wall. Dev has three cases. For each, we name which duty runs into which.',
          steps: [
            {
              do: 'Read case one: a patient demands antibiotics for a cold',
              ask: 'A cold is a virus. Antibiotics will not help. What is the right frame?',
              replies: ['Autonomy means he gets any drug he asks for', 'Autonomy is the right to refuse, not to demand useless treatment', 'Justice requires giving them to him'],
              right: 1,
              why: 'Patients may refuse care. They cannot require a clinician to give a treatment that will not help, and may harm. You explain why and offer what does help.',
            },
            {
              do: 'Read case two: a patient says “don’t tell my family”',
              ask: 'She has capacity and wants her diagnosis kept private. Which duty leads?',
              replies: ['Respect for her choice and her privacy', 'The family’s right to know', 'Doing good by telling them anyway'],
              right: 0,
              why: 'The information is hers. Without her permission you do not share it, even with people who love her. You can encourage her to tell them.',
            },
            {
              do: 'Read case three: a team splits on a risky surgery',
              see: 'Dev says nobody is being foolish. One surgeon weighs the chance of cure, another the risk of harm. “That is where we call an ethics consult,” he says, “and the patient sits at the table.”',
            },
          ],
          record: 'In your own words: why do you gather facts before you name a principle?',
          after: 'Facts first keeps you from arguing about a case you have not understood.',
        },
      },
      {
        say: 'Last, write it down. An ethics note lets the next shift see what was decided and why, without calling you at home.',
        board: {
          title: 'The ethics note',
          lines: [
            'Facts: condition, options, capacity',
            'Principles in tension',
            'Options offered, and who was in the talk',
            'The decision, and the reasons for it',
          ],
        },
      },
      {
        solve: {
          title: 'The first step',
          prompt: 'A resident says, “Let’s just override him.” In the four-step method for working a case, what do you gather first? Type one word.',
          answer: 'facts',
          accept: ['the facts', 'Facts', 'fact'],
          hints: ['It comes before principles, options and deciding.', 'It is the plural of a word meaning “things that are true.”', 'f-a-c-t-s.'],
          solution: 'Step 1 is the facts: the diagnosis, the options, the patient’s wishes and his capacity. Principles, options and the decision come after.',
          after: 'Slow down at step one and the rest goes better.',
        },
      },
      {
        code: {
          title: 'Write the ethics note',
          kind: 'write',
          prompt: 'Write a short ethics note on Mr. Okafor in 3 to 6 sentences: his capacity, two principles in tension, and one option you would offer.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Addresses his capacity', uses: 'capacity', flags: 'i' },
            { name: 'Names two principles', uses: '(autonomy|beneficence|nonmaleficence|justice)[^.]*(autonomy|beneficence|nonmaleficence|justice)', flags: 'i' },
            { name: 'Offers an option', uses: 'trial|palliative|comfort|hospice|consult', flags: 'i' },
            { name: 'Mentions his daughter', uses: 'daughter|family', flags: 'i' },
          ],
          hints: ['Open with the facts: does he have capacity?', 'Name autonomy, and the principle behind keeping him on dialysis.', 'Offer an option, such as a time-limited trial or palliative care, and include his daughter.'],
          solution: 'Mr. Okafor has capacity and understands that stopping dialysis will shorten his life. His choice is a matter of autonomy, while his daughter and the team feel beneficence. We will screen him for depression and offer a time-limited trial or palliative care. His daughter is invited to every talk, and we will record his decision and our reasons.',
          review: 'Look for capacity assessed, two principles named, a real option offered, and the daughter treated with respect.',
          after: 'That note could be read at 3 AM by a stranger and still make sense. That is the goal.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A classmate says, “If the family disagrees, the doctor should side with the family.” How would you answer?',
          look: ['capacity', 'patient', 'voice', 'decide'],
          model: 'A patient with capacity decides about her own care. The family’s views matter and deserve a real hearing, but they inform the decision rather than make it. The team respects the patient’s choice, includes the family, and brings in support.',
        },
      },
      { say: 'Next time we look at what happens when the patient cannot speak at all, and what her earlier words can still do.' },
    ],
    recap: [
      'Gather facts first: the condition, capacity, anything treatable, past wishes, and who is asking.',
      'A capable patient’s informed choice stands. Family is a voice, and you can still support them.',
      'Look for options between yes and no, and write an ethics note with the facts, principles, options and decision.',
    ],
    words: [
      { term: 'time-limited trial', means: 'trying a treatment for a set period, then reviewing whether it helps' },
      { term: 'palliative care', means: 'care that eases symptoms and supports the family, at any stage of illness' },
      { term: 'ethics consult', means: 'a request for a trained group to help think through a hard case' },
      { term: 'surrogate', means: 'a person who decides for a patient who cannot' },
    ],
    homework: {
      deed: 'Work a published teaching case with the four-step method',
      how: '1. Open the AMA Journal of Ethics and pick a case that interests you. 2. Write the facts in four lines. 3. Name two principles in tension. 4. List three options, including one between yes and no. 5. Write a six-sentence ethics note. Keep the page.',
      link: 'https://journalofethics.ama-assn.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hsci102-6',
    title: 'Capacity, surrogates and advance directives',
    minutes: 13,
    goals: [
      'Tell an advance directive, a health care proxy and a POLST apart',
      'Say who usually decides for a patient who cannot, and by what standard',
      'Read a patient’s documents without stretching them',
    ],
    steps: [
      {
        say: 'Last time the patient could speak. Today she cannot. What she said earlier, and the people she named, have to speak for her.',
        board: {
          title: 'Lesson 6: When a Patient Cannot Speak',
          lines: [
            'Advance directive, proxy, POLST',
            'Who decides if nothing is written',
            'Two standards for a surrogate',
            'Reading the papers carefully',
          ],
        },
      },
      { say: 'Case: Mrs. Hale, 83, arrives unresponsive after a stroke. Her son hands you a folder. Her daughter arrives and disagrees with her brother.' },
      { say: 'Before the argument, open the folder. Planning ahead is how a patient keeps autonomy after she loses her voice.' },
      { say: 'Notice what the folder gives you. Not an answer, but her voice. Your job is to read it faithfully and bring the family along.' },
      {
        say: 'Four documents show up again and again. People mix them up, so learn the differences now.',
        board: {
          title: 'Four documents',
          lines: [
            'Advance directive or living will: wishes, in writing',
            'Health care proxy: names who decides (durable power of attorney)',
            'POLST: portable orders for the seriously ill, from a clinician',
            'DNR order: a clinician’s order not to do CPR',
            'Names and forms vary by state',
          ],
        },
      },
      { say: 'A living will speaks to situations someone foresaw. A proxy covers the ones nobody foresaw. In many states both sit on one form.' },
      { say: 'A POLST is for people with serious illness or frailty. It is a medical order that travels with the patient. Healthy people rarely have one.' },
      {
        check: {
          ask: 'Which document names a person to make health decisions if the patient cannot?',
          replies: ['A DNR order', 'A POLST form', 'A health care proxy', 'A hospital bill'],
          right: 2,
          why: 'The proxy, also called a durable power of attorney for health care, names the agent. A living will states wishes, and DNR and POLST are medical orders.',
        },
      },
      { say: 'Since 1990 the Patient Self-Determination Act has made hospitals that take Medicare or Medicaid ask about directives. They may not demand one.' },
      {
        say: 'No proxy and no paper? State law then names who speaks. The order below is common, but states differ.',
        board: {
          title: 'Usual order of surrogates',
          lines: [
            'A court-appointed guardian, if there is one',
            'Spouse or partner',
            'Adult children',
            'Parents, then adult siblings',
            'Check your state: some give no list at all',
          ],
        },
      },
      {
        say: 'A surrogate follows a standard, and it is not “what do I want?”',
        board: {
          title: 'Two standards',
          lines: [
            'Substituted judgment: what would SHE choose, given her values?',
            'Best interest: used only when her wishes are unknown',
            'Never: what would I want, or what would I bear?',
          ],
        },
      },
      {
        check: {
          ask: 'Mrs. Hale’s son says, “I just can’t lose her.” Which question puts him back on the right standard?',
          replies: ['“What would your mother say if she could tell us?”', '“What do you want most?”', '“Who has the most money?”', '“Can you live with the guilt?”'],
          right: 0,
          why: 'The surrogate’s job is to carry her wishes, not his. Asking what she would say moves him from his grief to her voice.',
        },
      },
      {
        lab: {
          title: 'Reading the folder',
          at: 0,
          intro: 'Come to the demonstration table. Dev has three folders. For each, we read what the papers really say.',
          steps: [
            {
              do: 'Read folder one: a proxy form, but the patient is awake',
              ask: 'Mr. Chen is alert, understands and wants surgery. His agent opposes it. Who decides?',
              replies: ['His agent', 'Mr. Chen, because he has capacity', 'His oldest child'],
              right: 1,
              why: 'A proxy acts only when the patient cannot decide. While he has capacity, the choice is his.',
            },
            {
              do: 'Read folder two: a living will that limits CPR',
              ask: 'It refuses CPR in terminal illness. The patient is in a severe allergic reaction, not terminal. Does it apply?',
              replies: ['Yes, any time her heart stops', 'No, read it as written and ask the proxy or the team', 'Yes, because paper beats judgment'],
              right: 1,
              why: 'Directives apply to the conditions they name. Stretching one past its words is a mistake. When unsure, use the proxy and a senior clinician.',
            },
            {
              do: 'Read folder three: a form signed in another state',
              see: 'Dev says many states honor a form that was valid where it was signed, but not all do. “Treat it as strong evidence of her wishes and call the facility’s legal or ethics office. Never throw it out.”',
            },
          ],
          record: 'In your own words: when does a proxy’s authority begin?',
          after: 'The paper is a voice. Read it with care and ask for help when it is unclear.',
        },
      },
      { say: 'When relatives disagree and there is a named agent, the agent’s authority guides the team. You still invite everyone in and ask for an ethics consult.' },
      {
        solve: {
          title: 'The standard',
          prompt: 'A surrogate asks what the patient herself would choose, given her values. Name this standard in two words.',
          answer: 'substituted judgment',
          accept: ['substituted judgement', 'Substituted Judgment', 'substitute judgment', 'substituted judgment standard'],
          hints: ['It comes before the “best interest” standard.', 'The surrogate stands in for the patient.', 'Substituted ______.'],
          solution: 'Substituted judgment asks what the patient would decide. Best interest applies only when her wishes cannot be known.',
          after: 'The surrogate speaks as her, not as himself.',
        },
      },
      {
        code: {
          title: 'Explain it to a family',
          kind: 'write',
          prompt: 'A family member asks the difference between a living will and a proxy. In 3 to 5 sentences, explain both in plain words.',
          starter: '',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Mentions the living will', uses: 'living will|directive', flags: 'i' },
            { name: 'Mentions the proxy', uses: 'proxy|agent|power of attorney', flags: 'i' },
            { name: 'Says the proxy decides', uses: 'decid|choose|speak', flags: 'i' },
            { name: 'Avoids heavy jargon', lacks: 'durable|POLST', flags: 'i' },
          ],
          hints: ['Say what a living will contains: wishes written down.', 'Say what a proxy does: a named person who decides when she cannot.', 'End with why having both helps.'],
          solution: 'A living will is a paper that says what care you would want or not want if you became very ill. A proxy is a person you name to make decisions for you if you cannot. The living will covers the situations you thought of. The proxy can decide about the ones you did not, which is why many people have both.',
          review: 'Look for the two documents explained correctly, in plain words, and why they work together.',
          after: 'Plain words are a clinical skill. Families remember them at the worst moment.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Who would you want to speak for you, and what one thing should they know about what matters to you?',
          example: 'My sister. She should know I want to be at home and not on machines for long.',
        },
      },
      { say: 'In Unit 4 you will do this for yourself. For now, notice how much easier a hard day is when someone planned ahead.' },
    ],
    recap: [
      'A living will states wishes, a proxy names a decider, and a POLST or DNR is a clinician’s order. Names vary by state.',
      'Without papers, state law gives a usual order: guardian, spouse, adult children, parents, siblings.',
      'Surrogates use substituted judgment first. Read directives as written and ask for help when unsure.',
    ],
    words: [
      { term: 'advance directive', means: 'written wishes about care, for a time when a patient cannot speak' },
      { term: 'health care proxy', means: 'the person named to decide when a patient cannot, also called an agent' },
      { term: 'POLST', means: 'a portable medical order for the seriously ill, signed by a clinician' },
      { term: 'substituted judgment', means: 'deciding as the patient would, given her own values' },
      { term: 'best interest', means: 'the standard used when a patient’s wishes are not known' },
    ],
    homework: {
      deed: 'Read your state’s free advance directive form',
      how: '1. Find your state’s free form on CaringInfo. 2. Read it all the way through without filling it in yet. 3. Write down the questions it asks, how many witnesses or whether a notary is needed, and who may not witness. 4. Keep your notes for Unit 4.',
      link: 'https://www.caringinfo.org/planning/advance-directives/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hsci102-7',
    title: 'Privacy cases: HIPAA in everyday work',
    minutes: 13,
    goals: [
      'Judge a use of health information with three questions',
      'Handle a caller or a family member who asks about a patient',
      'Say what to do the moment you make a privacy mistake',
    ],
    steps: [
      {
        say: 'You learned the HIPAA rule in Unit 1. Real privacy is decided in hallways, on phones and in group chats. Let’s practice there.',
        board: {
          title: 'Lesson 7: Privacy in Real Life',
          lines: [
            'The three-question test',
            'Callers, family and friends',
            'Phones, texts and social media',
            'When you make a mistake',
          ],
        },
      },
      { say: 'Case: you are a unit clerk. The phone rings. “This is Sam’s wife. How is he doing?” You do not know her. What now?' },
      {
        say: 'Use three questions before you open, say or send anything about a patient.',
        board: {
          title: 'The three-question test',
          lines: [
            '1. Do I have a work reason?',
            '2. Is this the minimum the person needs?',
            '3. Is this person allowed to have it?',
            'Any “no” or “not sure”: stop and ask',
          ],
        },
      },
      { say: 'On the phone, never confirm anything to a stranger. Even “yes, he is here” tells them something. Say you cannot share, and offer a next step.' },
      { say: 'Family is a special case. If the patient agrees, or does not object when asked, you may share what is relevant to that person’s part in her care.' },
      { say: 'If the patient cannot say, a clinician may use judgment about her interest. Many hospitals use a password or a short script to simplify it.' },
      {
        check: {
          ask: 'A caller says she is a patient’s sister and wants to know his room number. What is the safest response?',
          replies: ['Give it, since she knows his name', 'Check the patient’s wishes and the facility’s rule before saying anything', 'Tell her only if she sounds worried', 'Hang up without a word'],
          right: 1,
          why: 'Follow the patient’s choice and your facility’s policy. Many hospitals have a directory the patient can opt out of. A worried voice is not permission.',
        },
      },
      { say: 'Curiosity is the biggest risk of all. A famous patient, a neighbor, a coworker on the census. Looking without a work reason is a violation.' },
      {
        check: {
          ask: 'A famous singer is admitted to your unit. You are not part of her care but you are curious. Which question fails?',
          replies: ['Is this the minimum?', 'Is the person allowed to have it?', 'Do I have a work reason?', 'Is my screen locked?'],
          right: 2,
          why: 'You have no work reason, so you do not open the chart. Systems log every access, and curiosity about a famous patient is how many staff are caught.',
        },
      },
      { say: 'Now the tools you use. Text messages, photos and group chats are where good people slip, because the tool is already in their hand.' },
      {
        say: 'Rules of thumb that hold almost everywhere.',
        board: {
          title: 'Phones, texts and posts',
          lines: [
            'Use only your employer’s approved secure messaging for PHI',
            'No patient photos on a personal phone',
            'Never post about a patient, even with no name',
            'Lock your screen. Do not leave printouts out',
            'Shred paper with PHI in the right bin',
          ],
        },
      },
      {
        lab: {
          title: 'Permitted, or a slip?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has four situations on cards. For each, we decide: fine, or a slip.',
          steps: [
            {
              do: 'Read card one: a nurse texts a lab result to a friend',
              ask: 'The friend is a doctor, but not on this patient’s care team. Is that okay?',
              replies: ['Yes, doctors may talk freely', 'No, there is no work reason and the channel is not secure', 'Yes, if there is no name'],
              right: 1,
              why: 'No work reason, no approved channel, and details can identify the patient. Use secure messaging only with people involved in care.',
            },
            {
              do: 'Read card two: a husband at the bedside, his wife agrees',
              ask: 'She says, “You can tell him anything.” May you answer his questions?',
              replies: ['Yes, with her agreement, sharing what is relevant', 'No, only a form can allow it', 'No, a husband is a third party'],
              right: 0,
              why: 'When the patient agrees, you may share with the people she says. It helps to note it in the chart.',
            },
            {
              do: 'Read card three: a printout is left on the cafeteria table',
              ask: 'It has two patient names. What do you do?',
              replies: ['Leave it for its owner', 'Take it, secure it and report it to the privacy officer', 'Throw it in the trash'],
              right: 1,
              why: 'Secure it so no one else sees it, then report it. Putting PHI in ordinary trash makes it worse.',
            },
            {
              do: 'Read card four: you emailed a record to the wrong person',
              see: 'Dev: “Report it right now, to your supervisor or the privacy officer. Do not try to fix it quietly. A fast report lets the hospital contain it. A hidden one turns a mistake into a firing.”',
            },
          ],
          record: 'In your own words: what are the three questions before you share anything?',
          after: 'Most privacy slips are tired people with a tool in hand. The three questions are the brake.',
        },
      },
      {
        say: 'When a slip happens, the privacy officer decides whether it is a reportable breach. They weigh four things.',
        board: {
          title: 'Is it a reportable breach?',
          lines: [
            'What kind of information, and how identifying',
            'Who received it',
            'Was it actually seen or used',
            'How well was the risk reduced afterward',
            'You report. The privacy officer decides.',
          ],
        },
      },
      { say: 'If it is a breach, the patient must be told without unreasonable delay and no later than 60 days after it was found.' },
      {
        solve: {
          title: 'How long is left?',
          prompt: 'A clinic discovered a breach 38 days ago. If it uses the full 60 days allowed to notify patients, how many days remain? Type the number.',
          answer: 22,
          unit: 'days',
          hints: ['Subtract what is used from what is allowed.', '60 minus 38.', 'The answer is 22.'],
          solution: 'The outer limit is 60 days after discovery. 60 − 38 = 22 days left. Many notices go out much sooner, because the rule says without unreasonable delay.',
          after: 'The limit is a ceiling, not a target. Faster is kinder.',
        },
      },
      {
        code: {
          title: 'Say it to the caller',
          kind: 'write',
          prompt: 'A stranger calls asking how a patient is doing. In 3 to 5 sentences, write what you would say: polite, firm, and helpful where you can be.',
          starter: '',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Courteous', uses: 'thank|understand|sorry|appreciate', flags: 'i' },
            { name: 'Declines to share details', uses: 'cannot|can’t|can\'t|unable|not able|not allowed', flags: 'i' },
            { name: 'Offers a next step', uses: 'ask the patient|message|supervisor|front desk|call back|patient to|policy|nurse', flags: 'i' },
          ],
          hints: ['Begin with something kind, such as thanking the caller.', 'Say plainly that you cannot share information about a patient on the phone.', 'Offer a next step: the patient can name who may call, or you can take a message.'],
          solution: 'Thank you for calling. I understand you are worried. I am not able to share information about a patient over the phone. If the patient has named you, you can ask the patient to tell the nurse, and I can pass on a message to his nurse.',
          review: 'Look for kindness, a clear no without leaking details, and a useful next step.',
          after: 'A kind no is a skill. You protect the patient and still treat the caller like a person.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why is reporting a privacy mistake right away better than hoping nobody notices?',
          look: ['report', 'contain', 'patient', 'breach'],
          model: 'A fast report lets the privacy officer contain the problem and decide whether patients must be told. Hiding a mistake lets harm spread, breaks trust, and usually costs the employee more than the original slip.',
        },
      },
      { say: 'Next, scope and negligence get the same treatment: real cases, quick decisions, and what to do when you are unsure.' },
    ],
    recap: [
      'Three questions before you share: work reason, minimum necessary, and is this person allowed to have it?',
      'Family may be told what is relevant when the patient agrees or does not object. Use secure messaging only.',
      'Report a slip at once. Breach notice to patients comes without unreasonable delay and within 60 days.',
    ],
    words: [
      { term: 'breach', means: 'an improper use or disclosure of protected health information' },
      { term: 'privacy officer', means: 'the person at an organization who handles HIPAA questions and incidents' },
      { term: 'secure messaging', means: 'an approved, protected tool for sharing patient information at work' },
      { term: 'facility directory', means: 'a list of patients’ names and rooms that a patient may opt out of' },
    ],
    homework: {
      deed: 'Write a privacy script for your own phone calls',
      how: '1. Read the HHS page on HIPAA for individuals. 2. Write a six-line script you could use at work when someone asks about a patient. 3. Role-play it aloud once with a friend or family member, playing the caller. 4. Keep the script.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hsci102-8',
    title: 'Scope, delegation and negligence in practice',
    minutes: 13,
    goals: [
      'Decide whether a task can be delegated, and to whom',
      'Pick out the missing element in a negligence case',
      'Say no to an out-of-scope task in a way that is safe and kind',
    ],
    steps: [
      {
        say: 'Time for the last Unit 2 lesson: scope, delegation and negligence in the middle of a busy shift, when nobody has time to think.',
        board: {
          title: 'Lesson 8: Scope in Practice',
          lines: [
            'Deciding who may do what',
            'Delegation on a busy unit',
            'Spotting the missing element',
            'Saying no, kindly',
          ],
        },
      },
      { say: 'Case: you are the charge nurse. Four tasks are waiting and three people can help: an RN, an LPN and a CNA. You decide who does what.' },
      {
        say: 'Use a quick check for every task. It is the five rights from Unit 1, in a form you can run in ten seconds.',
        board: {
          title: 'Ten-second delegation check',
          lines: [
            'Task: is it inside their scope and training?',
            'Patient: stable and predictable?',
            'Directions: do they know what to do and report?',
            'Backup: who will check the work?',
            'Judgment about the patient stays with the RN',
          ],
        },
      },
      { say: 'The word that matters is predictable. A routine task on a stable patient can be handed on. A task that needs judgment about a changing patient cannot.' },
      {
        check: {
          ask: 'Which task is the most appropriate to delegate to a nursing assistant?',
          replies: ['Assessing a patient with new chest pain', 'Choosing the pain plan for a new post-op patient', 'Helping a stable patient bathe and walk to the chair', 'Teaching a new diabetic how to give insulin'],
          right: 2,
          why: 'Bathing and walking a stable patient is routine and within a CNA’s training. Assessment, planning and teaching need an RN’s judgment.',
        },
      },
      { say: 'Your license is on the line too. The RN who delegates stays accountable for the choice, so a clear, specific hand-off protects everyone.' },
      { say: 'Delegation goes both ways. The person receiving a task may refuse it if it is outside their scope or training. That is part of being accountable.' },
      {
        lab: {
          title: 'Who gets the task?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has task cards for the unit. For each, we decide who may do it.',
          steps: [
            {
              do: 'Read card one: take vital signs on a stable patient',
              ask: 'The RN is in a procedure. Who can do it?',
              replies: ['The CNA, with the RN reviewing the numbers', 'No one, until the RN is free', 'The unit clerk'],
              right: 0,
              why: 'Vital signs on a stable patient are a core CNA task. The RN still decides what a worrying number means.',
            },
            {
              do: 'Read card two: a patient’s pulse and breathing have changed',
              ask: 'Who assesses what the change means?',
              replies: ['The CNA', 'The RN, who may call the provider', 'The dietitian'],
              right: 1,
              why: 'A changing patient needs assessment and judgment, which stay with the RN. The CNA’s job is to report the change right away.',
            },
            {
              do: 'Read card three: give a routine oral medication',
              ask: 'Medication rules differ by state and role. What is the safest first step?',
              replies: ['Assume the CNA can', 'Check your state’s rules and the facility policy for who may give it', 'Let the patient give it to himself'],
              right: 1,
              why: 'Medication authority depends on state law and facility policy, so check both instead of guessing. When unsure, an RN or LPN gives it.',
            },
            {
              do: 'Ask what the cards show',
              see: 'Dev: “Tasks go to the lowest level that is safe and allowed, with a clear report-back. Judgment goes to the RN. Saying why you chose is part of the job.”',
            },
          ],
          record: 'In your own words: what stays with the RN when a task is delegated?',
          after: 'Hand on tasks, never your responsibility for the patient.',
        },
      },
      {
        say: 'Now negligence in practice. All four parts must be present, and any one of them can be the weak link.',
        board: {
          title: 'Four elements, again',
          lines: [
            'Duty: was there a duty to this patient?',
            'Breach: did care fall below the standard?',
            'Causation: did the breach cause the harm?',
            'Damages: was the patient actually hurt?',
          ],
        },
      },
      { say: 'Records matter here. When care is questioned, the chart is the main evidence. If a thing was done but not written, it is hard to show it was done.' },
      {
        check: {
          ask: 'A clinic returned a lab call an hour late. The patient’s later heart attack was shown to be unrelated to the delay. Which element is missing?',
          replies: ['Duty', 'Breach', 'Causation', 'Damages'],
          right: 2,
          why: 'There was a duty, and a late call may be a breach, and the patient was hurt. But the delay did not cause the heart attack, so causation fails.',
        },
      },
      { say: 'If an order or a task looks wrong, speak up and go up the chain of command: charge nurse, manager, then the provider. Silence is the dangerous choice.' },
      { say: 'A near miss has no damages, yet it is gold for learning. Report it. Units that report near misses catch the real accidents before they happen.' },
      {
        say: 'When you are asked to do something outside your scope, you need words ready.',
        board: {
          title: 'Saying no safely',
          lines: [
            'Say what you cannot do, and why',
            'Offer what you can do',
            'Name who can do it, and call them',
            'Stay with the patient until help arrives',
            'Document facts afterward',
          ],
        },
      },
      {
        solve: {
          title: 'Which element?',
          prompt: 'A nurse’s mistake breaks the standard of care, but the patient is not harmed at all. Which of the four negligence elements is missing? Type one word.',
          answer: 'damages',
          accept: ['Damages', 'damage', 'no damages', 'the damages', 'harm'],
          hints: ['The nurse owed a duty and fell short of it.', 'Nothing actually happened to the patient.', 'It starts with d and ends with s.'],
          solution: 'Without actual harm there are no damages, even if there was a duty and a breach. The near miss still belongs in an incident report so the unit can learn.',
          after: 'No harm is not the same as no lesson.',
        },
      },
      {
        code: {
          title: 'The kind no',
          kind: 'write',
          prompt: 'A busy nurse asks you, a nursing assistant, to adjust a patient’s IV drip. Write what you would say in 3 to 5 sentences.',
          starter: '',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Says it is outside your scope', uses: 'scope|not allowed|not trained|outside', flags: 'i' },
            { name: 'Offers what you can do', uses: 'I can|I will|I’ll|I\'ll', flags: 'i' },
            { name: 'Names who can do it', uses: 'nurse|RN|charge|licensed', flags: 'i' },
          ],
          hints: ['Say plainly that adjusting an IV is outside your scope.', 'Offer something you can do, such as stay with the patient or watch for changes.', 'Name who can do it, and ask them to come.'],
          solution: 'I can’t adjust an IV drip because it is outside my scope. I can stay with the patient and tell you right away if anything changes. Please ask the nurse or the charge nurse to adjust it. I will stay here until someone comes.',
          review: 'Look for a clear no tied to scope, an offer of real help, and a licensed person named.',
          after: 'Polite, clear and helpful. That is how a team stays safe and still works well together.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the words you will use the first time you are asked to do something you are not trained for.',
          example: 'I am not trained for that, so I do not want to risk hurting him. Who can do it? I can help in another way.',
        },
      },
      { say: 'Unit 2 is done. Next you step into real workplaces: a consent talk, a privacy incident, a safety report and your first week on the job.' },
    ],
    recap: [
      'Delegate routine tasks on stable, predictable patients to people trained and allowed. Judgment about the patient stays with the RN.',
      'Any one of duty, breach, causation or damages can be the missing element. A near miss still gets reported.',
      'Say no to an out-of-scope task kindly: say why, offer help, name who can do it, and stay until they come.',
    ],
    words: [
      { term: 'predictable', means: 'stable enough that the likely course and risks are known' },
      { term: 'incident report', means: 'an internal form that records an error or near miss so the unit can learn' },
      { term: 'near miss', means: 'a mistake caught before it reached the patient' },
      { term: 'chain of command', means: 'the path of people to call, in order, when you need help or have a concern' },
    ],
    homework: {
      deed: 'Make a one-page scope card for a profession you may enter',
      how: '1. Pick one profession, such as CNA, medical assistant or pharmacy technician. 2. Find your state board or certifying body’s page on what the role may do. 3. Write five things it may do and three it may not. 4. Add the words you would use to say no politely. Keep the card.',
      link: 'https://www.ncsbn.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hsci102-9',
    title: 'The consent conversation at the bedside',
    minutes: 13,
    goals: [
      'Run a consent talk with an interpreter and the teach-back method',
      'Handle a patient who hesitates, or who says no',
      'Write a chart note that records what was said and decided',
    ],
    steps: [
      {
        say: 'Unit 3 is the real job. Each lesson is one case from a workplace, with the tools people use and the words they send afterward.',
        board: {
          title: 'Lesson 9: The Consent Talk',
          lines: [
            'The case: a patient who speaks another language',
            'Using a qualified interpreter',
            'Teach-back: checking understanding',
            'Writing the chart note',
          ],
        },
      },
      { say: 'Case: Mrs. Nguyen, 66, speaks Vietnamese and little English. She needs a heart catheterization, a tube threaded in to look at her arteries.' },
      { say: 'The cardiologist has asked you to be there as the team’s student. Her husband says, “I can translate. Don’t bother the interpreter.”' },
      {
        say: 'Consent is a conversation, and it has a shape. Teams that use the same shape every time miss fewer steps.',
        board: {
          title: 'The consent conversation',
          lines: [
            'Introduce yourself, and ask what she already knows',
            'Use a qualified interpreter if she needs one',
            'Explain: the test, risks, benefits and alternatives',
            'Teach-back: she says it in her own words',
            'Ask for questions, then her decision. No pressure.',
          ],
        },
      },
      { say: 'Hospitals that take federal money must give language help to patients with limited English: a qualified interpreter, by phone, video or in person.' },
      {
        say: 'A family member is not the same thing. Even a loving husband may leave things out, soften risks or answer for her.',
        board: {
          title: 'Working with an interpreter',
          lines: [
            'Use a qualified interpreter, not a child or a relative',
            'Talk to the PATIENT, not to the interpreter',
            'Short sentences, one idea at a time, no slang',
            'Pause so the interpreter can finish',
            'A relative may stay if she wants. They do not translate.',
          ],
        },
      },
      {
        check: {
          ask: 'Her husband offers to translate and says it will save time. What is the best response?',
          replies: ['Accept, since he knows her best', 'Use his help only for the risks', 'Thank him, use a qualified interpreter, and invite him to stay', 'Send him out of the room'],
          right: 2,
          why: 'A qualified interpreter is accurate and neutral. The husband is welcome as support, but he should not be the channel for risks and consent.',
        },
      },
      { say: 'Consent also has a clock. Unless it is an emergency, nobody should sign in a hurry in a hallway. Find a quiet spot and enough time for questions.' },
      { say: 'After you explain, check understanding. “Do you understand?” gets a polite yes from almost everyone. It tells you nothing.' },
      { say: 'The better way is teach-back. Put the burden on yourself: “I want to be sure I explained it well. Can you tell me in your own words what we will do?”' },
      {
        check: {
          ask: 'Which question is a teach-back?',
          replies: ['“Any questions?”', '“Is that clear?”', '“You understand all this, right?”', '“Can you tell me what you will tell your family about this test?”'],
          right: 3,
          why: 'Teach-back asks the patient to say it back in her own words. If she cannot, you explain again in a new way. The gap is yours to fix, not hers.',
        },
      },
      {
        lab: {
          title: 'Mrs. Nguyen’s consent talk',
          at: 0,
          intro: 'Come to the demonstration table. Dev plays Mrs. Nguyen. We work through three moments in the conversation.',
          steps: [
            {
              do: 'Start the talk with the interpreter on a video screen',
              ask: 'Where do you look while you speak?',
              replies: ['At the screen, since that is who talks', 'At Mrs. Nguyen, as if she heard you directly', 'At the chart'],
              right: 1,
              why: 'Speak to the patient and look at her. The interpreter carries your words, but the relationship is between you and her.',
            },
            {
              do: 'Ask for teach-back after your explanation',
              see: 'Mrs. Nguyen says the test will “fix” her heart. Teach-back caught a gap: this test is meant to look at her arteries, not fix them. You explain again with a drawing, and ask the cardiologist to cover a blockage.',
            },
            {
              do: 'She says, “I need to think about it.”',
              ask: 'What is the right response?',
              replies: ['Say the schedule is tight and ask for a signature', 'Give her time, answer questions, and tell her when to let you know', 'Ask her husband to decide'],
              right: 1,
              why: 'Consent must be voluntary. Pressure makes it invalid. Unless it is an emergency, she may take time.',
            },
            {
              do: 'She finally declines the test',
              see: 'Dev says this is informed refusal. You explain the risks of declining, make sure she understands, and record it. She can still change her mind, and she still gets the care she does accept.',
            },
          ],
          record: 'In your own words: why is “Do you understand?” a weak question?',
          after: 'Good consent is slow, plain and kind, and the clinician owns the explaining.',
        },
      },
      { say: 'Now the paper trail. The form shows a talk happened. The chart note shows what the talk actually was.' },
      {
        say: 'A chart note should be short, factual and complete enough that a stranger could follow it.',
        board: {
          title: 'The consent note holds',
          lines: [
            'Date, time and who was present',
            'Interpreter: name or ID number, and the method used',
            'What was explained: test, risks, benefits, alternatives',
            'Teach-back result, and her questions',
            'Her decision, in her words if possible',
          ],
        },
      },
      {
        solve: {
          title: 'The name of the method',
          prompt: 'The method where a patient says the explanation back in her own words, so you can find gaps, has a hyphenated name. Type it.',
          answer: 'teach-back',
          accept: ['teach back', 'teachback', 'Teach-back', 'the teach-back method', 'teach-back method'],
          hints: ['It starts with the clinician’s job.', 'Teach, then she says it back.', 'teach-b___.'],
          solution: 'It is called teach-back. The clinician explains, the patient says it back in her own words, and the clinician explains again if there are gaps.',
          after: 'It is a habit worth building now, before you have a shift to rush through.',
        },
      },
      {
        code: {
          title: 'Write the consent note',
          kind: 'write',
          prompt: 'Write a chart note for Mrs. Nguyen’s talk in 3 to 6 sentences: the interpreter, what was explained, teach-back, and her decision.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Names the interpreter', uses: 'interpreter', flags: 'i' },
            { name: 'Covers risks', uses: 'risk', flags: 'i' },
            { name: 'Records teach-back or understanding', uses: 'teach-back|teach back|understood|understanding|in her own words', flags: 'i' },
            { name: 'Records her decision', uses: 'agreed|declined|consent|decision|chose', flags: 'i' },
          ],
          hints: ['Open with the date, who was present and the interpreter used.', 'Say what was explained: the test, its risks and the alternatives.', 'End with teach-back and her decision.'],
          solution: 'On June 3 at 10 AM, Dr. Shah and I met Mrs. Nguyen with a Vietnamese video interpreter, ID 4471. We explained the catheterization, its risks, its benefits and the alternatives. Using teach-back, she stated the test in her own words, and we corrected one point. She asked about recovery time and we answered. She agreed to the test and signed the form.',
          review: 'Look for the interpreter, the content of the talk, the teach-back, and the decision, all in plain, factual words.',
          after: 'Short, factual and complete. A lawyer, an auditor and the next nurse can all use that note.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the teach-back question you would ask after explaining something to a friend or relative.',
          example: 'I want to be sure I explained it well. Can you tell me in your own words what we are going to do?',
        },
      },
      { say: 'Next, a different kind of case: a privacy mistake on a busy unit, and what a professional does in the first ten minutes.' },
    ],
    recap: [
      'Use a qualified interpreter, speak to the patient, and welcome a relative as support, not as the translator.',
      'Check understanding with teach-back, not “Do you understand?” Give time, never pressure, and record informed refusal.',
      'Chart who was there, the interpreter, what was explained, the teach-back result and her decision.',
    ],
    words: [
      { term: 'qualified interpreter', means: 'a trained person who interprets accurately and neutrally between languages' },
      { term: 'teach-back', means: 'asking a patient to say the explanation back, to check how well you explained it' },
      { term: 'limited English proficiency', means: 'not speaking or reading English well enough for care without language help' },
      { term: 'informed refusal', means: 'a patient’s no, given after understanding the risks of saying no' },
    ],
    homework: {
      deed: 'Rewrite one paragraph of a consent form in plain words',
      how: '1. Find a sample surgical or procedure consent form from a hospital website. 2. Pick one paragraph. 3. Rewrite it in plain words a ninth grader could follow. 4. Ask a friend to tell it back in their own words, using teach-back, and note what they missed. Keep both versions.',
      link: 'https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hsci102-10',
    title: 'A privacy incident on the unit',
    minutes: 13,
    goals: [
      'Take the right first steps when information goes to the wrong person',
      'Read an access log and spot a use that needs an explanation',
      'Write a factual incident email to the privacy officer',
    ],
    steps: [
      {
        say: 'A privacy mistake will happen to someone on your team. What matters is how fast and how honestly the people around it respond.',
        board: {
          title: 'Lesson 10: A Privacy Incident',
          lines: [
            'The first ten minutes',
            'Reading an access log',
            'What an incident report holds',
            'Writing to the privacy officer',
          ],
        },
      },
      { say: 'Case: you work on a surgical unit. A nurse hands Mr. Dale his discharge packet. Walking out, he sees the name on the top page: Mr. Dane.' },
      { say: 'Two patients got each other’s papers. Mr. Dale’s packet, with his diagnosis and medicines, is now in Mr. Dane’s bag.' },
      {
        say: 'Move in this order. Speed counts, because every hour the papers are out is an hour they can travel.',
        board: {
          title: 'The first ten minutes',
          lines: [
            'Stop: do not hand out anything else until it is sorted',
            'Retrieve the papers, or reach the patient by phone',
            'Tell your charge nurse or supervisor now',
            'Report to the privacy officer through your facility’s system',
            'Chart facts only. Never change or delete a record.',
          ],
        },
      },
      { say: 'Ask the patient with the wrong papers to hand them back, kindly. Do not discuss the other person’s details. The privacy officer decides who is told.' },
      { say: 'Do not hide it, do not fix it quietly, and do not decide for yourself whether it counts. The privacy officer makes that call.' },
      {
        check: {
          ask: 'You realize a packet went to the wrong patient. What comes first?',
          replies: ['Wait to see if he notices', 'Stop the spread, try to retrieve the papers, and tell your supervisor', 'Edit the chart so it looks correct', 'Post in the staff group chat'],
          right: 1,
          why: 'Containment and a fast report come first. Altering a chart is serious misconduct, and a group chat just spreads the information further.',
        },
      },
      {
        check: {
          ask: 'Which line belongs in an incident report?',
          replies: ['“The nurse was careless and probably lazy”', '“Papers for Mr. Dale went to Mr. Dane at 2:15 PM and were returned unread at 2:50 PM”', '“I think the hospital will be sued”', '“Everyone knows this unit is a mess”'],
          right: 1,
          why: 'Reports hold observable facts: who, what, when and what was done. Guesses, labels and gossip do not belong, and they make a report easier to dismiss.',
        },
      },
      { say: 'The privacy officer will weigh four things: what the information was, who got it, whether it was seen, and how well the risk was reduced.' },
      { say: 'Some incidents are not reportable breaches, such as papers returned unread. But the officer decides, never the person who made the slip.' },
      {
        say: 'Hospital records systems log every opening of a chart. Compliance staff audit those logs, so you should know how to read one.',
        board: {
          title: 'Reading an access log',
          lines: [
            'Who opened it, and their role',
            'When, and from where',
            'What they did: viewed, printed, edited',
            'Was there a care or work link to this patient?',
            'No link means a question, not a verdict',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Mr. Dane’s access log',
          at: 0,
          intro: 'Come to the demonstration table. Dev has Mr. Dane’s access log on a card. We decide which lines need an explanation.',
          steps: [
            {
              do: 'Line one: his assigned nurse opens it each shift',
              ask: 'Does this need an explanation?',
              replies: ['Yes, any opening does', 'No, she is caring for him', 'Yes, because it was at night'],
              right: 1,
              why: 'An assigned nurse has an obvious work reason. The log shows a pattern that fits the care.',
            },
            {
              do: 'Line two: a clerk from another unit opens it at 2:14 AM',
              ask: 'What is the right reaction?',
              replies: ['It is fine, clerks have access', 'It needs an explanation, and the privacy officer will ask for one', 'Delete the log entry'],
              right: 1,
              why: 'Having access is not the same as having a reason. Compliance asks the person to explain, and may find a legitimate cause or a violation.',
            },
            {
              do: 'Line three: the surgeon opens it a week after discharge',
              ask: 'What would make it fine?',
              replies: ['Nothing, discharge ends access', 'A follow-up visit or a billing question for his own patient', 'Curiosity about the outcome'],
              right: 1,
              why: 'A surgeon may review his own patient’s records for follow-up or documentation. A work reason makes it appropriate, and curiosity alone does not.',
            },
            {
              do: 'Ask Dev what the log can and cannot tell you',
              see: 'Dev: “It shows what happened, not why. A line that looks odd is a question for the person, not a conviction. And it works the other way too: it clears people who did nothing wrong.”',
            },
          ],
          record: 'In your own words: why does an odd log entry call for a question, not a verdict?',
          after: 'Logs protect patients and staff alike. They are fair when people use them fairly.',
        },
      },
      { say: 'Afterward the unit asks why. Perhaps two packets printed together. Fixing the process is the real goal, so the next tired nurse does not repeat it.' },
      {
        say: 'Now the report. A good incident report is short and sticks to facts. It leaves out blame and guesses.',
        board: {
          title: 'What a report holds',
          lines: [
            'What happened, in plain words',
            'When and where, and who was involved by role',
            'What was done right away to contain it',
            'Who has been told so far',
            'Facts, not blame, and no guessing about motives',
          ],
        },
      },
      {
        solve: {
          title: 'How many need an answer?',
          prompt: 'A chart was opened 9 times in a week. Six openings match staff with a documented care role. How many openings need an explanation? Type the number.',
          answer: 3,
          hints: ['Subtract the explained from the total.', '9 minus 6.', 'The answer is 3.'],
          solution: 'Nine openings less six with a clear care role leaves 3 that compliance will ask about. Asking is not accusing. They may all have good reasons.',
          after: 'Questions first, conclusions later. That is how a fair review works.',
        },
      },
      {
        code: {
          title: 'Email the privacy officer',
          kind: 'write',
          prompt: 'Write an email to the privacy officer in 4 to 6 sentences about the packet mix-up. Include what, when, and what you did.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Says what happened', uses: 'wrong|mixed|swapped|other patient|misdirected', flags: 'i' },
            { name: 'Gives a time or place', uses: 'AM|PM|morning|afternoon|today|\\d', flags: 'i' },
            { name: 'Says what was done', uses: 'retriev|recover|secured|called|told|notified', flags: 'i' },
            { name: 'Offers follow-up', uses: 'please|let me know|available|follow', flags: 'i' },
          ],
          hints: ['Open with what happened, in one plain sentence.', 'Give the time, the unit and the patients by initials or record number.', 'Say what you did right away, and offer to help with the review.'],
          solution: 'I am reporting a mix-up of discharge papers on 4 West. At 2:15 PM today, Mr. D. received another patient’s packet. I notified my charge nurse right away and called him, and the papers were returned unread at 2:50 PM. The correct packet was then given to him. No papers remain outside the unit. Please let me know what else you need for the review.',
          review: 'Look for facts in order, times, what was done to contain it, and no blame or guesses.',
          after: 'Calm, factual and quick. That is the email every privacy officer hopes to get.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why is a fast, honest report better for the patient and for you than a quiet fix?',
          look: ['report', 'contain', 'patient', 'honest'],
          model: 'A fast report lets the team contain the problem, decide whether the patient must be told, and fix the process behind it. A quiet fix lets harm spread and turns a small mistake into a hidden one, which costs the employee and the hospital far more.',
        },
      },
      { say: 'Next, a wider habit: speaking up when something looks unsafe, and what happens to the concern after you raise it.' },
    ],
    recap: [
      'Stop the spread, retrieve what went out, tell your supervisor and report to the privacy officer, who decides what counts as a breach.',
      'An access log shows who opened a chart, not why. An odd line means a question, not a verdict.',
      'A good incident report is brief and factual: what, when, who, what was done, and who knows. No blame, no guessing.',
    ],
    words: [
      { term: 'access log', means: 'a record of who opened or changed a patient’s chart, and when' },
      { term: 'containment', means: 'the steps taken at once to stop a problem from spreading' },
      { term: 'audit', means: 'a planned review of records or logs to check that rules were followed' },
      { term: 'compliance', means: 'the work of making sure an organization follows laws and policies' },
    ],
    homework: {
      deed: 'Write a one-page “what to do if…” privacy guide',
      how: '1. Read the HHS summary of the breach notification rule. 2. Write a five-step guide for a new employee who sent PHI to the wrong person. 3. Add one sentence for each step on why it matters. 4. Read it aloud once. Keep the page.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hsci102-11',
    title: 'Speaking up: errors, safety and reporting duties',
    minutes: 13,
    goals: [
      'Raise a safety concern with clear words and up the chain of command',
      'Tell a human error from at-risk and reckless behavior',
      'Name what health workers must report by law, and why it varies',
    ],
    steps: [
      {
        say: 'Hospitals are full of smart, careful people. Most serious harm still comes from one person who saw something and said nothing.',
        board: {
          title: 'Lesson 11: Speaking Up',
          lines: [
            'The case: a mislabeled specimen',
            'Words that stop the line',
            'Just culture: what happens next',
            'What the law requires you to report',
          ],
        },
      },
      { say: 'Case: you are a phlebotomy student. A nurse hands you a tube labeled early. The label says Carla Ruiz. The wristband on the patient says Clara Ruiz.' },
      { say: 'The nurse is already moving on. It is probably nothing. Most of the time it is. This is when the habit has to beat the doubt.' },
      {
        say: 'Hospitals teach scripts for this moment, because stress turns people’s words to mush. One common script is CUS.',
        board: {
          title: 'CUS: say it plainly',
          lines: [
            'I am CONCERNED: name what you see',
            'I am UNCOMFORTABLE: say why',
            'This is a SAFETY issue: stop. We need to fix it',
            'Say the patient’s name and the exact problem',
            'Then wait. Do not proceed.',
          ],
        },
      },
      {
        say: 'Before you speak, check your own facts. Two quick looks keep you credible.',
        board: {
          title: 'Check, then speak',
          lines: [
            'Read the label and the wristband again, slowly',
            'Ask the patient to say her name, if she can',
            'Do not guess which one is wrong',
            'Say what you see, not what you think happened',
          ],
        },
      },
      { say: 'The words are blunt on purpose. “Safety issue” is a signal every professional is trained to stop for, whatever their rank.' },
      {
        check: {
          ask: 'Which phrase from the CUS script means everyone should stop and fix the problem now?',
          replies: ['“I am concerned”', '“I am uncomfortable”', '“This is a safety issue”', '“Maybe we should think about it”'],
          right: 2,
          why: 'Naming a safety issue is the strongest step of the script. Soft words like “maybe” are easy to ignore, which is exactly why teams drill the plain ones.',
        },
      },
      { say: 'The fix is standard too. Hospitals check two patient identifiers, such as name and date of birth, against the wristband before any sample or medicine.' },
      { say: 'If your first try does not work, go up the chain of command: the nurse in charge, then the manager, and further if the risk is still there.' },
      {
        lab: {
          title: 'Speaking up, three ways',
          at: 1,
          intro: 'Come to the word wall. Dev has three moments that need a clear voice. We pick the strongest first words.',
          steps: [
            {
              do: 'Moment one: the label says Carla, the band says Clara',
              ask: 'What do you say to the nurse?',
              replies: ['“Probably fine, but…”', '“Sorry to bother you.”', '“I am concerned: the label says Carla, the wristband says Clara.”'],
              right: 2,
              why: 'Plain, specific and about the patient. Skip the apologies and the hedges. A fact and a name are hard to brush off.',
            },
            {
              do: 'Moment two: she waves you off and says to just draw it',
              ask: 'What now?',
              replies: ['Draw the sample as asked', 'Do not draw it, repeat “This is a safety issue,” and call the charge nurse', 'Wait and say nothing'],
              right: 1,
              why: 'A repeated concern and the chain of command are exactly what the script is for. Drawing the sample would put a possible mislabel into the lab.',
            },
            {
              do: 'Moment three: the charge nurse thanks you',
              see: 'Dev: “She prints a new label at the bedside after two identifiers. Never fix one by writing on it. Then you file a short report: the near miss helps the whole unit.”',
            },
          ],
          record: 'In your own words: why are the words of a safety script blunt on purpose?',
          after: 'Say it plainly, say it once more if needed, and then go up. That is courage in a trained form.',
        },
      },
      { say: 'What happens after a report? Good hospitals follow a just culture. It is a way of sorting what happened without blaming everyone or no one.' },
      {
        say: 'There are three kinds of behavior, and each calls for a different response.',
        board: {
          title: 'Just culture',
          lines: [
            'Human error: an honest slip. Console and fix the system',
            'At-risk behavior: a shortcut that has become normal. Coach',
            'Reckless: a known, serious risk taken anyway. Discipline',
            'Near misses are reported, and not punished',
          ],
        },
      },
      {
        check: {
          ask: 'A tired nurse mixes up two look-alike vials. The pharmacy shelved them side by side. What is the best response?',
          replies: ['Fire her at once', 'Console her, report it, and move the vials apart', 'Ignore it, since no one was hurt', 'Tell the patient it never happened'],
          right: 1,
          why: 'An honest slip in a flawed system is a human error. The team fixes the system so the next tired person does not repeat it, and tells the patient if there was harm.',
        },
      },
      { say: 'Some reports go outside the hospital by law. In the U.S., health workers must report suspected child abuse. Many states add other cases.' },
      { say: 'Certain diseases must be reported to the health department too. If you are unsure, ask your supervisor or compliance office. Do not guess.' },
      {
        solve: {
          title: 'How many identifiers?',
          prompt: 'Before a sample is taken or a medicine given, the Joint Commission’s patient safety goal calls for at least how many patient identifiers? Type the number.',
          answer: 2,
          hints: ['Think name and date of birth.', 'One alone is not enough.', 'The answer is 2.'],
          solution: 'Using two identifiers, such as name and date of birth, checked against the wristband, is a standard patient safety goal. Room numbers do not count as identifiers.',
          after: 'Two checks catch what one misses. It is a small step that prevents very large errors.',
        },
      },
      {
        code: {
          title: 'Write the concern to your manager',
          kind: 'write',
          prompt: 'The nurse still would not stop. Write a message to your unit manager in 4 to 6 sentences: the facts, your concern and what you want.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'States the facts', uses: 'label|wristband|specimen|tube', flags: 'i' },
            { name: 'Names the concern', uses: 'concern|safety|risk', flags: 'i' },
            { name: 'Says what was done', uses: 'did not|didn’t|didn\'t|held|stopped|paused|called', flags: 'i' },
            { name: 'Makes a request', uses: 'please|could we|can we|would you|I would like|I\'d like|I’d like', flags: 'i' },
          ],
          hints: ['Start with the facts: what the label said and what the wristband said.', 'Say that you see it as a safety concern and what you did.', 'End with a clear request: a review, a talk, or a fix.'],
          solution: 'This morning on 3 East, a blood tube was labeled Carla Ruiz, but the patient’s wristband read Clara Ruiz. I am concerned that this is a patient safety risk. I did not draw the sample and I called the charge nurse, who printed a new label at the bedside. I would like us to review how the labeling was done. Could we meet this week to talk about it?',
          review: 'Look for facts first, a clear safety concern, what was done, and a specific, respectful request.',
          after: 'Facts, concern, request. It works for a manager, an instructor or any boss you will ever have.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the exact words you would say the first time you see something unsafe at work or in a clinic.',
          example: 'I am concerned. The label says one name and the wristband says another. I am not going to draw this until we sort it out.',
        },
      },
      { say: 'Next: the first week at a real job, and the checks and boundaries that come with a license.' },
    ],
    recap: [
      'Use plain, specific words such as CUS (concerned, uncomfortable, safety issue), and go up the chain of command if the risk stays.',
      'Just culture treats an honest error, at-risk shortcuts and reckless acts differently, and welcomes near-miss reports.',
      'Health workers in the U.S. must report suspected child abuse and certain diseases. Other duties vary by state, so ask.',
    ],
    words: [
      { term: 'CUS', means: 'a safety script: I am concerned, I am uncomfortable, this is a safety issue' },
      { term: 'chain of command', means: 'the order of people to go to, up the ladder, when a concern is not resolved' },
      { term: 'just culture', means: 'a way of responding to errors that sorts honest mistakes, risky shortcuts and reckless acts' },
      { term: 'mandated reporter', means: 'a person the law requires to report suspected abuse or neglect' },
      { term: 'patient identifiers', means: 'details like name and date of birth used to be sure who the patient is' },
    ],
    homework: {
      deed: 'Write and rehearse three “speak up” scripts',
      how: '1. Read the AHRQ TeamSTEPPS overview. 2. Write three short scripts using CUS for three different situations (a lab, a classroom, a shared kitchen are fine). 3. Say each one aloud, then record yourself on your phone. 4. Keep the scripts and the recording.',
      link: 'https://www.ahrq.gov/teamstepps-program/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hsci102-12',
    title: 'Your first week: credentials, boundaries and policy',
    minutes: 13,
    goals: [
      'Say what an employer checks about a new health worker, and why',
      'Handle a gift, a friendly patient or a social post within professional boundaries',
      'Write an email that clarifies your scope with a manager',
    ],
    steps: [
      {
        say: 'You have the job. In the first week the paperwork matters almost as much as the patients, because it is what makes you legal to work.',
        board: {
          title: 'Lesson 12: Your First Week',
          lines: [
            'The case: a new hire on day one',
            'What the employer checks',
            'Boundaries and gifts',
            'Asking about your scope',
          ],
        },
      },
      { say: 'Case: you start as a patient care technician on a medical unit. A cheerful HR coordinator hands you a folder and a long checklist.' },
      {
        say: 'Here is what is usually behind that folder. It is routine, and every part has a purpose.',
        board: {
          title: 'A new hire’s checklist',
          lines: [
            'Identity and work eligibility forms',
            'Credential check: license or certification',
            'Background check, health screening and immunizations',
            'Orientation: HIPAA, safety, fire and infection control',
            'Your job description and the policy handbook',
          ],
        },
      },
      { say: 'The employer does not take your word on your credential. They check the original source, such as a state board’s lookup, and note when it expires.' },
      { say: 'For nurses, many states connect to Nursys, an online service for license verification. Other professions use their own board’s lookup.' },
      {
        check: {
          ask: 'Which is the strongest proof of a nurse’s license status?',
          replies: ['A photocopy she brings', 'Her résumé', 'The state board’s own verification service', 'A coworker’s word'],
          right: 2,
          why: 'Employers verify with the issuing source. A copy can be altered and a résumé is a claim. Verification shows if the license is active and whether there is discipline.',
        },
      },
      { say: 'Employers also check that new hires are not on the federal exclusion list. Billing Medicare or Medicaid for work by an excluded person is not allowed.' },
      {
        say: 'Now the quiet part of the job: boundaries. Patients are vulnerable, and the professional is responsible for keeping the line.',
        board: {
          title: 'Professional boundaries',
          lines: [
            'Gifts: follow policy, and small tokens often need approval',
            'No money, no loans, no business with patients',
            'No romantic or sexual relationship with a current patient',
            'No friend requests or private chats with patients',
            'When unsure, ask your supervisor before you act',
          ],
        },
      },
      { say: 'A friendly patient is not a problem. Friendly is part of good care. The line is crossed when the relationship begins to serve you, not them.' },
      {
        check: {
          ask: 'A grateful patient offers you $100 in cash on his last day. What is the best response?',
          replies: ['Accept it quietly, since he is happy', 'Thank him warmly, decline the money, and tell your supervisor', 'Accept it and donate it later', 'Take it only if no one is watching'],
          right: 1,
          why: 'Cash gifts are almost always against policy. A warm thank-you and a clear no keep the relationship professional, and telling your supervisor protects you.',
        },
      },
      {
        lab: {
          title: 'The first-week checklist',
          at: 0,
          intro: 'Come to the demonstration table. Dev has a new-hire checklist. We work out what each item is for.',
          steps: [
            {
              do: 'Item one: orientation training on privacy',
              ask: 'Why does it come before you see patients?',
              replies: ['Because it is a formality', 'Because you will handle PHI from the first hour', 'Because HR likes paperwork'],
              right: 1,
              why: 'You can slip on day one. Training gives you the three questions and a person to report to before you have a chance to make the mistake.',
            },
            {
              do: 'Item two: a job description with your duties',
              ask: 'What is it for, besides HR?',
              replies: ['It defines the tasks you were hired and trained for', 'It overrides your state’s scope rules', 'It lists your salary only'],
              right: 0,
              why: 'The job description says what your employer expects. State scope still limits it. If a task is not on it, or you are not trained, ask.',
            },
            {
              do: 'Item three: a social media policy',
              see: 'Dev: “It says what you may post about work. The simple rule is nothing about patients, even with no names. And be careful with complaints about coworkers or the unit. Public posts reach everyone.”',
            },
          ],
          record: 'In your own words: why do employers check credentials at the source?',
          after: 'Every line on the checklist exists because someone once got hurt without it.',
        },
      },
      {
        say: 'Three questions settle most doubts about a task. Keep them where you can find them.',
        board: {
          title: 'Before you do a new task',
          lines: [
            'Does my license or certification allow it?',
            'Have I been trained and checked off for it?',
            'Does my employer’s policy say I may?',
            'Any “no”: stop, say so politely, and ask',
          ],
        },
      },
      { say: 'Say a manager asks you to do something that is not on your job description, such as place a catheter. You have never been trained for it.' },
      { say: 'The right move is a calm question: is it in my scope, am I trained for it, and is it in policy? If not, ask for training or a different assignment.' },
      {
        solve: {
          title: 'Keeping your license active',
          prompt: 'Your license needs 30 hours of continuing education every two years. You have completed 18 hours. How many more hours do you need? Type the number.',
          answer: 12,
          unit: 'hours',
          hints: ['Subtract what is done from what is needed.', '30 minus 18.', 'The answer is 12.'],
          solution: '30 − 18 = 12 hours. Real requirements vary by state and profession, so check your board’s rules and keep your certificates in one place.',
          after: 'A simple folder of records saves a lot of panic at renewal time.',
        },
      },
      {
        code: {
          title: 'Email your manager about scope',
          kind: 'write',
          prompt: 'Write an email to your manager in 4 to 6 sentences. A task is not on your job description and you have not been trained for it.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Refers to your role or job description', uses: 'job description|role|scope', flags: 'i' },
            { name: 'Mentions training', uses: 'training|trained|competen|certif', flags: 'i' },
            { name: 'Mentions safety or patients', uses: 'safe|patient', flags: 'i' },
            { name: 'Makes a polite request', uses: 'please|could|would you|can we|I would like|I’d like|I\'d like', flags: 'i' },
          ],
          hints: ['Start by thanking your manager and naming the task.', 'Say it is not in your job description and you have not been trained.', 'Ask politely for training, or for someone qualified to do it.'],
          solution: 'Thank you for trusting me with this unit. You asked me to place urinary catheters, which is not on my job description, and I have not been trained for it. I want to keep patients safe and follow our policy. Could we arrange training, or could a nurse do these for now? I am happy to help in other ways in the meantime.',
          review: 'Look for a courteous tone, a clear statement of the gap, a patient-safety reason and a specific request.',
          after: 'That email protects the patient, the manager and you. Managers value people who ask early.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why an employer verifies a license with the state board rather than accepting a copy.',
          look: ['verify', 'source', 'active', 'patients'],
          model: 'The state board is the source of truth. It shows whether the license is active, when it expires and whether there is discipline. A copy or a résumé can be out of date or altered, and patients depend on people being who they say they are.',
        },
      },
      { say: 'Unit 3 is done. In Unit 4 the work becomes yours: one project, done in your own life, that you can keep and show.' },
    ],
    recap: [
      'Employers verify credentials at the source and check exclusion lists, and new hires complete orientation before they see patients.',
      'Keep professional boundaries on gifts, money, relationships and social media. When unsure, ask before you act.',
      'If a task is outside your job description or training, ask politely in writing for training or another assignment.',
    ],
    words: [
      { term: 'credential check', means: 'an employer’s verification of a license or certification at its source' },
      { term: 'exclusion list', means: 'a federal list of people barred from federally funded health programs' },
      { term: 'professional boundary', means: 'the line that keeps a relationship about the patient’s needs, not the worker’s' },
      { term: 'job description', means: 'the written list of duties an employer hires you for' },
      { term: 'continuing education', means: 'required learning that keeps a license or certification current' },
    ],
    homework: {
      deed: 'Study a real job posting and write three scope questions',
      how: '1. Find a posting for a health job you might want, such as nursing assistant or medical assistant, on a hospital careers page. 2. Highlight five duties and the credential it asks for. 3. Look up what your state’s board or certifier says about those duties. 4. Write three questions you would ask a manager in the first week. Keep the page.',
      link: 'https://www.nursys.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hsci102-13',
    title: 'Plan it: your care-planning packet',
    minutes: 13,
    goals: [
      'Say what goes into a personal care-planning packet and why',
      'Choose a health care agent and an alternate, and ask them well',
      'Plan the project in four sittings with a clear finish',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. This is one project, in four lessons, done in your own life. It uses capacity, consent, privacy and the law, all at once.',
        board: {
          title: 'Lesson 13: Plan the Packet',
          lines: [
            'The project: your own care-planning packet',
            'What goes in it',
            'Choosing the person who speaks for you',
            'Four sittings, one plan',
          ],
        },
      },
      { say: 'Meet Maya, a sophomore. She is 20 and healthy. She knows an accident does not wait until you are ready, and she wants her wishes on paper.' },
      {
        say: 'Maya’s packet has five parts. By Lesson 16 you will have yours, and you keep it.',
        board: {
          title: 'The care-planning packet',
          lines: [
            '1. Health care proxy: names your agent and an alternate',
            '2. Living will: your wishes about treatment',
            '3. HIPAA release: who may see your information',
            '4. A one-page “what matters to me” sheet',
            '5. A wallet card and a list of who has copies',
          ],
        },
      },
      { say: 'These forms are for adults, 18 or older. If you are younger, do the talk and the one-page sheet now, and sign the forms when you turn 18.' },
      { say: 'Many states publish free forms, and often you need no lawyer. If your family or finances are complicated, ask an attorney. This is not legal advice.' },
      { say: 'One mix-up to clear. A directive is not a will. A will handles property after death. A directive handles health choices while you cannot speak.' },
      {
        check: {
          ask: 'Maya asks if her advance directive also says who gets her laptop and savings if she dies. What is the answer?',
          replies: ['Yes, the directive covers all her belongings', 'Yes, but only her savings', 'Only if her agent agrees', 'No, that is a will, and a directive covers health decisions'],
          right: 3,
          why: 'A directive guides health care while you are alive. A will distributes property after death. They are different documents with different rules.',
        },
      },
      {
        say: 'The biggest choice is your agent, the person who speaks for you. Maya made a list of what to look for.',
        board: {
          title: 'Choosing an agent',
          lines: [
            'Willing, and says yes out loud',
            'Will follow YOUR wishes, even if they disagree',
            'Calm under pressure, and easy to reach',
            'Not the person who witnesses your form',
            'Name an alternate in case the first cannot serve',
          ],
        },
      },
      { say: 'Not on the list: oldest, closest, or who would be hurt if left out. Pick the person who will honor you, not the easiest one.' },
      {
        check: {
          ask: 'Which is the strongest reason for Maya to pick her sister Dana as agent?',
          replies: ['She is the oldest', 'She lives nearest', 'She is calm, agreed to the role, and will follow Maya’s wishes even if she disagrees', 'She would feel bad if not asked'],
          right: 2,
          why: 'An agent’s job is to speak for you. Willingness and the ability to carry your wishes beat birth order or guilt.',
        },
      },
      { say: 'Write down your reasons for each choice. A name on a form with no reason behind it is easy to second-guess later, by you or by your family.' },
      { say: 'Ask before you write the name. A surprise on the worst day is unfair to your agent. Say: “Would you be willing to speak for me if I couldn’t?”' },
      {
        say: 'A form asks about treatments, but your answers come from your values. Maya wrote hers first.',
        board: {
          title: 'Questions for your values sheet',
          lines: [
            'What makes a good day for you?',
            'What would be unacceptable to live with?',
            'If you were very ill, where would you want to be?',
            'What do you fear most about being ill?',
            'Who should be at your side? Who should not?',
          ],
        },
      },
      {
        lab: {
          title: 'Planning Maya’s packet',
          at: 1,
          intro: 'Come to the word wall. Dev has Maya’s planning cards. We sort out what goes where.',
          steps: [
            {
              do: 'Card one: “I want to be at home if I am dying”',
              ask: 'Which part of the packet captures this best?',
              replies: ['The wallet card', 'The values sheet and the living will', 'The HIPAA release'],
              right: 1,
              why: 'It is a wish about care, so it goes on the values sheet, and the living will can state it. Your agent then knows how to read the form.',
            },
            {
              do: 'Card two: “My agent lives three states away”',
              ask: 'Does that rule her out?',
              replies: ['Yes, an agent must be nearby', 'No, but she should be reachable, and an alternate could be local', 'Yes, unless she moves'],
              right: 1,
              why: 'Distance is a trade-off, not a rule. Phone and video work, and an alternate nearby can cover an emergency.',
            },
            {
              do: 'Card three: a schedule for four sittings',
              see: 'Dev: “Sitting one, plan and ask. Sitting two, fill in and sign. Sitting three, test it with your agent. Sitting four, copy it and tell the story. Thirty minutes each is plenty.”',
            },
          ],
          record: 'In your own words: who would you ask to be your agent, and why that person?',
          after: 'A packet is built in four small sittings. That is how it gets done.',
        },
      },
      {
        solve: {
          title: 'The name of the role',
          prompt: 'The person named on a proxy form to decide for you when you cannot is called your health care what? Type one word.',
          answer: 'agent',
          accept: ['proxy', 'health care agent', 'health care proxy', 'the agent', 'an agent', 'Agent'],
          hints: ['Some states say “proxy,” others use another word.', 'It is the person who acts for you.', 'a-g-e-n-t.'],
          solution: 'The person is called your health care agent, or proxy, depending on the state. They speak for you only when you cannot decide for yourself.',
          after: 'Know the word. You will see it on every form.',
        },
      },
      {
        code: {
          title: 'Write the ask',
          kind: 'write',
          prompt: 'Write the message Maya sends to Dana in 3 to 5 sentences. Ask her to be willing to be her agent, and propose a time to talk.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Asks if she is willing', uses: 'willing|would you|could you|would you be', flags: 'i' },
            { name: 'Explains the role', uses: 'speak for me|make decisions|decide|health care|agent', flags: 'i' },
            { name: 'Mentions wishes or what matters', uses: 'wishes|what matters|values|want', flags: 'i' },
            { name: 'Proposes a time', uses: 'talk|coffee|call|time|weekend|this week', flags: 'i' },
          ],
          hints: ['Open with why you are asking, in a sentence.', 'Ask directly if she would be willing to speak for you if you could not.', 'Offer a time to talk and say you want to share what matters to you.'],
          solution: 'Dana, I am putting my health care plans on paper. Would you be willing to be my agent, the person who speaks for me if I cannot decide for myself? I want to tell you what matters to me so you know my wishes. Could we talk for half an hour this weekend, over coffee or on a call?',
          review: 'Look for a direct question, a plain explanation of the role, and a specific, easy invitation to talk.',
          after: 'A clear, kind ask makes it easy to say yes, and easy to say no, which is fair too.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own first answer to “What makes a good day for you?” in two or three sentences.',
          example: 'A good day is time outdoors, a clear head, and a conversation with someone I love.',
        },
      },
      { say: 'Next time you fill in the forms, in words that cannot be misread, and sign them the right way.' },
    ],
    recap: [
      'The packet has a proxy, a living will, a HIPAA release, a one-page values sheet and a wallet card with a list of copies.',
      'Choose an agent who is willing and will honor your wishes, name an alternate, and ask in person first.',
      'A directive covers health decisions while you are alive. A will covers property after death. Plan it in four sittings.',
    ],
    words: [
      { term: 'health care agent', means: 'the person named to make health decisions for you when you cannot' },
      { term: 'alternate', means: 'a backup agent who steps in if the first cannot serve' },
      { term: 'living will', means: 'a written statement of the care you would or would not want' },
      { term: 'will', means: 'a legal document for property after death, which is not a directive' },
      { term: 'values sheet', means: 'a short page on what matters to you, to guide your agent' },
    ],
    homework: {
      deed: 'Plan your care packet: choose an agent and write your values',
      how: '1. Make a list of two people who could be your agent and one who could be your alternate. 2. Write the reason for each choice in a line. 3. Answer the five values questions in half a page. 4. Ask your first choice in person if you can, and write down what they said. 5. Put the four sittings on your calendar.',
      link: 'https://prepareforyourcare.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hsci102-14',
    title: 'Do it: fill in and sign your forms',
    minutes: 13,
    goals: [
      'Fill in a state directive with clear, specific wishes',
      'Sign it correctly, with the witnesses or notary your state requires',
      'Explain what a HIPAA release adds',
    ],
    steps: [
      {
        say: 'Sitting two. Maya has her agent’s yes and her values sheet. Today she fills in the real forms, and so do you.',
        board: {
          title: 'Lesson 14: Fill In and Sign',
          lines: [
            'Filling in the form',
            'Words that cause trouble',
            'Signing it correctly',
            'The HIPAA release',
          ],
        },
      },
      {
        say: 'Start with your state’s own form. Its instructions beat anything general, including this lesson.',
        board: {
          title: 'Filling in the form',
          lines: [
            'Your full name, address and birth date',
            'Your agent and alternate, with phone numbers',
            'Any limits on your agent’s powers',
            'Your wishes about life-prolonging treatment',
            'Optional parts: organ donation and other choices',
          ],
        },
      },
      { say: 'Work in pencil first, or in a copy. Read the whole form once before you write anything, so no question catches you by surprise halfway down the page.' },
      { say: 'The living-will choices usually cover CPR, a breathing machine, tube feeding and comfort care. Read each one and answer from your values sheet.' },
      { say: 'An honest answer can be “I don’t know.” Many forms let you leave a choice to your agent. That is better than a guess you do not mean.' },
      { say: 'Now the biggest trap: vague words. They feel safe to write and they fail when someone has to use them.' },
      {
        say: 'Compare these. Only one tells your agent what to do.',
        board: {
          title: 'Vague against clear',
          lines: [
            'Vague: “no heroic measures”',
            'Vague: “quality of life”',
            'Clear: “If I cannot recognize my family and doctors expect',
            'no recovery, I do not want a breathing machine.”',
            'Name the condition, the treatment and what you want.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence would help Maya’s agent most?',
          replies: ['“Don’t keep me alive like a vegetable.”', '“Do whatever you think is right.”', '“If I am in a permanent coma, I do not want a feeding tube or a ventilator.”', '“I want the best care.”'],
          right: 2,
          why: 'It names a condition and the treatments. The others sound like wishes but leave an agent guessing at the hardest moment.',
        },
      },
      {
        lab: {
          title: 'Rewriting vague wishes',
          at: 0,
          intro: 'Come to the demonstration table. Dev has three vague wishes. We make each one usable.',
          steps: [
            {
              do: 'Card one: “No heroic measures”',
              ask: 'What is the first thing to ask about this wish?',
              replies: ['Which treatments, and in what condition?', 'Who said it?', 'Is it printed neatly?'],
              right: 0,
              why: 'People mean different things by “heroic.” Naming treatments and conditions turns a feeling into an instruction.',
            },
            {
              do: 'Card two: “I want to be comfortable”',
              ask: 'How can this be stronger?',
              replies: ['Leave it as it is', 'Add that comfort care and pain relief should always continue', 'Cross it out'],
              right: 1,
              why: 'It already matters. Saying comfort care and pain relief continue whatever else you decide makes it a clear direction.',
            },
            {
              do: 'Card three: “Let my agent decide”',
              see: 'Dev says this can be a wise choice. “If you trust your agent, say so, and add your values sheet. They can read your wishes and judge new cases better than a rule written too tightly.”',
            },
          ],
          record: 'In your own words: what makes a wish usable for your agent?',
          after: 'A usable wish names the situation and the treatment. Everything else is a feeling.',
        },
      },
      { say: 'Do not rush this part. A form with a missing witness may not be honored, and nobody can fix it once you are unable to sign again.' },
      { say: 'Now signing, where more directives fail than anywhere else. The rules are the state’s, and they differ.' },
      {
        say: 'Most states ask for one of these. Read the form’s own instructions to see which yours wants.',
        board: {
          title: 'Signing it right',
          lines: [
            'Sign and date where the form says',
            'Often two adult witnesses, or a notary',
            'Your agent usually may not be a witness',
            'Some states bar relatives or care providers as witnesses',
            'Do not sign until witnesses are in the room',
          ],
        },
      },
      {
        check: {
          ask: 'Maya’s form needs two witnesses and says her agent may not witness. Who could sign?',
          replies: ['Her agent, Dana', 'Two adult friends, if the form’s other rules allow it', 'Nobody, it needs a lawyer', 'Maya, as her own witness'],
          right: 1,
          why: 'Adults who are allowed by the form can witness. Check the form’s exclusions. If you are unsure, a hospital social worker or a notary can help.',
        },
      },
      { say: 'Then the HIPAA release. A proxy form usually gives your agent power only when you cannot decide. A release lets named people see your records now.' },
      {
        solve: {
          title: 'Witnesses still needed',
          prompt: 'Maya’s form asks for two adult witnesses. One has already signed in her presence. How many more witnesses does she need? Type the number.',
          answer: 1,
          hints: ['Subtract the one signed from the two needed.', '2 minus 1.', 'The answer is 1.'],
          solution: 'Two are required and one has signed, so she needs 1 more. She should not sign or date until both are present, as her form instructs.',
          after: 'A missed signature can sink a good document. Count before you close the folder.',
        },
      },
      {
        code: {
          title: 'Make a vague wish usable',
          kind: 'write',
          prompt: 'Rewrite “no heroic measures” as 2 to 4 clear sentences for your living will. Name a condition and at least one treatment.',
          starter: '',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Between 2 and 5 sentences', sentences: [2, 5] },
            { name: 'Names a condition', uses: 'if |coma|cannot|unable|terminal|dementia|never recover', flags: 'i' },
            { name: 'Names a treatment', uses: 'ventilator|breathing machine|CPR|feeding tube|dialysis|resuscitat', flags: 'i' },
            { name: 'Keeps comfort', uses: 'comfort|pain', flags: 'i' },
            { name: 'Avoids the vague phrase', lacks: 'heroic', flags: 'i' },
          ],
          hints: ['Start with “If I…” and name a condition.', 'Name one or two treatments you would decline in that case.', 'End by saying comfort care and pain relief should continue.'],
          solution: 'If doctors expect I will never recover enough to know my family, I do not want a breathing machine or a feeding tube. I do want comfort care and pain relief at all times. My agent may use my values sheet for any case not listed here.',
          review: 'Look for a named condition, named treatments, comfort care kept, and no vague phrase.',
          after: 'That is a sentence your agent can use at three in the morning.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why is “I want the best care” a weaker instruction than a sentence that names a condition and a treatment?',
          look: ['vague', 'agent', 'condition', 'treatment'],
          model: 'The best care means different things to different people, so an agent cannot tell what to choose. A sentence that names a condition and a treatment turns a feeling into an instruction the agent can follow when it matters.',
        },
      },
      { say: 'Next time you test your packet on a real person, find what is unclear, and fix it before it counts.' },
    ],
    recap: [
      'Follow your state’s form. Fill in your agent, your alternate and your wishes, and leave a choice to your agent if you truly are unsure.',
      'Replace vague words with a condition and a treatment. Keep comfort care in writing.',
      'Sign with the witnesses or notary your state requires, never before they are present. A HIPAA release lets named people see your information now.',
    ],
    words: [
      { term: 'witness', means: 'an adult who watches you sign and signs to confirm it' },
      { term: 'notary', means: 'an official who verifies identity and the signing of a document' },
      { term: 'HIPAA release', means: 'a signed form that lets named people see your health information' },
      { term: 'life-prolonging treatment', means: 'care such as a breathing machine or feeding tube that keeps the body going' },
      { term: 'comfort care', means: 'treatment for pain and other symptoms, whatever else is decided' },
    ],
    homework: {
      deed: 'Fill in your state’s directive and HIPAA release',
      how: '1. Download your state’s free form, and a HIPAA release form if the packet has one. 2. Fill it in with your agent, your alternate and clear wishes. 3. Check the instructions for witnesses or a notary. 4. Sign only with them present. If you are under 18, write your wishes now and keep them until you can sign. If anything is confusing, a hospital social worker or a lawyer can help.',
      link: 'https://www.caringinfo.org/planning/advance-directives/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hsci102-15',
    title: 'Check and improve: test it on a real person',
    minutes: 13,
    goals: [
      'Test your packet with teach-back and three what-if cases',
      'Find and fix vague words, conflicts and gaps',
      'Check that the packet respects both you and your agent',
    ],
    steps: [
      {
        say: 'Sitting three. A packet is not finished when it is signed. It is finished when someone else can use it. Today you test it on a real person.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'The three tests',
            'Three what-if cases',
            'Fixing what you find',
            'A last check on privacy and fairness',
          ],
        },
      },
      { say: 'Maya sits with her sister Dana, with the signed forms on the table. She does not ask, “Do you understand?” She uses teach-back.' },
      {
        say: 'Three tests, in this order. Each finds a different kind of mistake.',
        board: {
          title: 'The three tests',
          lines: [
            'Teach-back: can she say your wishes in her words?',
            'What-ifs: does she act the way you would want?',
            'Paper: signed, dated, witnessed, no conflicts?',
            'Write down every gap you find',
          ],
        },
      },
      { say: 'Pick a quiet time and tell your agent in advance that this tests the forms, not her. People answer better when they are not afraid of failing.' },
      { say: 'Teach-back first. Ask, “So I know I explained it well, can you tell me what you would do if I could not speak?” Listen. Do not correct her yet.' },
      {
        check: {
          ask: 'Dana says, “I’ll do whatever is best for you.” What does that tell Maya?',
          replies: ['Dana understands everything', 'The wishes are clear', 'It is a promise, not a plan, so Maya should ask what Dana would actually do', 'Maya should stop the test'],
          right: 2,
          why: 'It is kind, but it is not teach-back. Asking what Dana would do in a particular case shows whether she can carry Maya’s wishes.',
        },
      },
      {
        say: 'Now the what-ifs. Use cases that are very different from each other, because that is where the form gets stressed.',
        board: {
          title: 'Three what-if cases',
          lines: [
            'A crash: young, likely to recover, on a ventilator',
            'A stroke: cannot speak, recovery unknown',
            'Advanced dementia: does not recognize family',
            'For each, ask: what would you do, and why?',
          ],
        },
      },
      { say: 'After each case, compare Dana’s answer with what Maya wants. A mismatch is not a failure. It is the whole point of testing.' },
      {
        lab: {
          title: 'Reading Dana’s answers',
          at: 0,
          intro: 'Come to the demonstration table. Dev has Dana’s answers on cards. We decide what Maya should fix.',
          steps: [
            {
              do: 'Case one: Dana would say no to the breathing machine',
              ask: 'Maya wants short-term life support after a crash. What is the fix?',
              replies: ['Say nothing and trust Dana', 'Add a line: short-term life support is fine if recovery is likely', 'Cross out the whole section'],
              right: 1,
              why: 'Temporary support is a common wish that a flat “no machines” would block. Writing the condition lets Dana honor the wish in both situations.',
            },
            {
              do: 'Case two: Dana says “I could never stop treatment”',
              ask: 'What does Maya do?',
              replies: ['Keep Dana and have a frank talk about whether she can follow Maya’s wishes', 'Ignore it', 'Rewrite her wishes to match Dana’s'],
              right: 0,
              why: 'An agent must be able to carry out your wishes even when it is hard. If she cannot, choose another agent, or talk until she can.',
            },
            {
              do: 'Case three: Dana’s answer matches exactly',
              see: 'Dev: “Good. Write that case down in the margin as an example. If your agent ever doubts, a worked example is the best guide you can leave.”',
            },
          ],
          record: 'In your own words: what should you do if your agent’s answer does not match your wishes?',
          after: 'Finding a mismatch now is a gift. It would be a tragedy to find it in a hospital.',
        },
      },
      { say: 'Write each answer down as she gives it, in her words. The notes become your fix list, and they show you where the form and the person differ.' },
      { say: 'Fix what you found, on a clean new copy, never on a signed one. Sign the new copy again with witnesses.' },
      {
        say: 'The paper test is quick. Run through it with a pen in hand.',
        board: {
          title: 'The paper test',
          lines: [
            'Every signature and date is in place',
            'Witnesses or notary match the form’s rules',
            'Agent and alternate names are spelled the same everywhere',
            'No two sections give opposite instructions',
          ],
        },
      },
      {
        solve: {
          title: 'How many to fix?',
          prompt: 'Maya asked Dana six what-if questions. Dana’s answers matched Maya’s wishes on four. How many questions show a gap to fix? Type the number.',
          answer: 2,
          hints: ['Subtract the matches from the total.', '6 minus 4.', 'The answer is 2.'],
          solution: 'Six questions less four matches leaves 2 gaps. Each gap is a sentence to rewrite or a talk to have.',
          after: 'Two gaps found now, instead of in a crisis. That is what testing is for.',
        },
      },
      { say: 'One last check, on fairness. Does the packet say what you want, not what you think your family expects? And is it fair to the person who carries it?' },
      {
        check: {
          ask: 'Dana says she is nervous about the role. What is the best next step?',
          replies: ['Tell her she has no choice', 'Talk it through, share the values sheet, and let her decline if she prefers', 'Remove her without telling her', 'Say nothing and hope'],
          right: 1,
          why: 'The role works best when the person is willing. Honest talk, a values sheet, and a real chance to decline respect both of you.',
        },
      },
      {
        code: {
          title: 'Write the revision note',
          kind: 'write',
          prompt: 'Write a revision note in 3 to 5 sentences. Describe one gap the test found, what you changed, and why.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Describes the gap', uses: 'gap|match|unclear|vague|disagree|surprised|missing', flags: 'i' },
            { name: 'Says what changed', uses: 'changed|rewrote|revised|added|clarified|replaced', flags: 'i' },
            { name: 'Gives the reason', uses: 'because|so that|so she|so he|so my', flags: 'i' },
            { name: 'Refers to the agent', uses: 'agent|Dana|sister|brother|friend|mother|father', flags: 'i' },
          ],
          hints: ['Open with the case that showed a gap.', 'Say what you changed in the form.', 'Add why: how it helps your agent.'],
          solution: 'In the stroke case, Dana’s answer did not match my wishes about a feeding tube. I rewrote that section to say I want a short trial, and then comfort care if I do not improve. I changed it because my agent needs a clear line to follow. I also added the case as an example in my values sheet so that Dana can see how I think.',
          review: 'Look for a specific gap, a concrete change and a reason that serves the agent.',
          after: 'A dated revision note shows careful work, and makes the next review faster.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the question you most want to ask your agent, and the answer you hope to hear.',
          example: 'Question: could you stop treatment if I clearly asked? Hope: yes, because it is what I would want.',
        },
      },
      { say: 'Next, the last sitting: copies in the right hands, and how to tell the story of this work to a school or an employer.' },
    ],
    recap: [
      'Test your packet in order: teach-back, three very different what-if cases, then a paper check of signatures, dates and names.',
      'A mismatch is the purpose of testing. Fix vague words, add the missing case, and settle any conflicts.',
      'Check fairness too: your own wishes, and an agent who is truly willing and able to carry them.',
    ],
    words: [
      { term: 'what-if case', means: 'a made-up situation used to test whether a plan gives clear direction' },
      { term: 'conflict', means: 'two parts of a document that give opposite instructions' },
      { term: 'revision note', means: 'a dated line saying what you changed and why' },
      { term: 'review', means: 'a planned re-reading of a document to see whether it is still right' },
    ],
    homework: {
      deed: 'Test your packet with your agent and write a revision note',
      how: '1. Set a 20-minute talk with your agent. 2. Use teach-back, then ask about the three what-if cases. 3. Write down every gap. 4. Change your forms where needed by making a clean new copy, never by writing on a signed one, and sign it again with witnesses or a notary as your form requires. 5. Write a short dated revision note.',
      link: 'https://theconversationproject.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hsci102-16',
    title: 'Finish and show: copies, résumé and what next',
    minutes: 13,
    goals: [
      'Put copies where they can be found when they are needed',
      'Describe the project honestly on a résumé, in a portfolio and in an interview',
      'Choose a next step toward a health career',
    ],
    steps: [
      {
        say: 'The last sitting. Maya has a tested, signed packet. A packet in a drawer does nothing, so today it goes where it can help.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Copies in the right hands',
            'When to review it',
            'Showing the project honestly',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with who holds a copy. The goal is simple: whoever needs it on the worst day can find it in minutes.',
        board: {
          title: 'Who gets a copy',
          lines: [
            'Your agent and your alternate: full copies',
            'Your doctor or clinic: ask to add it to your record',
            'Your phone: a PDF or photo you can reach quickly',
            'A wallet card: says you have one, and where copies are',
            'Not a locked box. Nobody can open it in an emergency.',
          ],
        },
      },
      { say: 'Many clinics let you upload a document to your patient portal or hand it to the front desk. A copy in your record helps your doctors see it.' },
      { say: 'A directive is not permanent. Plan to read it again every few years, and after a big change.' },
      {
        say: 'These are the moments when most guides tell you to take it out again.',
        board: {
          title: 'When to review',
          lines: [
            'Every few years, on a date you set now',
            'A new diagnosis for you or someone close',
            'Marriage, divorce or a move to another state',
            'Your agent’s situation changes, or the agent dies',
            'You change your mind. You can, at any time.',
          ],
        },
      },
      {
        check: {
          ask: 'Where is the best place to keep the signed original?',
          replies: ['In a safe-deposit box at the bank', 'Somewhere easy to find, and told to your agent', 'Buried in a pile of old papers', 'Only on your agent’s laptop'],
          right: 1,
          why: 'It must be found fast. A bank box may be shut when you need it, and a lost pile helps nobody. Tell your agent where it is.',
        },
      },
      { say: 'Tell your agent where everything is, in person, before you leave the table. A copy nobody knows about cannot be found on the day it matters.' },
      { say: 'Now showing the work. A project is something you did. It is not a credential, and it must never be described as one.' },
      {
        say: 'Say what you did, what you used and what you learned. Leave the personal parts out.',
        board: {
          title: 'Showing it honestly',
          lines: [
            'Résumé: one line under Projects, with verbs and results',
            'Portfolio: a redacted one-page summary, no private details',
            'Interview: a 30-second story, with a lesson in it',
            'Never claim a license, or say you gave legal advice',
            'Never show signed forms or your agent’s contact details',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Certified in advance care planning', 'Expert in health law', 'Researched state rules; drafted and tested a care packet with my agent', 'Provided legal services to my family'],
          right: 2,
          why: 'It says what you did, with verbs. The others claim a credential or a legal service that a student does not have, which could hurt you.',
        },
      },
      { say: 'In an interview, use four beats: the Situation, the Task, the Action and the Result. It keeps a story to thirty seconds and on the point.' },
      {
        lab: {
          title: 'Telling the story',
          at: 0,
          intro: 'Come to the demonstration table. Dev plays an interviewer. We test three ways to tell your project.',
          steps: [
            {
              do: 'Interviewer: “Tell me about a project you’re proud of.”',
              ask: 'Which opening works best?',
              replies: ['“I did an advance directive. It was fine.”', '“I wanted my family prepared, so I planned and tested a care packet.”', '“I’m not sure that counts.”'],
              right: 1,
              why: 'Lead with why you did it and what you did. It sets up the action and result, and sounds like someone who takes initiative.',
            },
            {
              do: 'Interviewer: “What was hardest?”',
              ask: 'Which answer shows the most?',
              replies: ['“Nothing was hard.”', '“Asking my sister, and then finding out my wishes were vague. I rewrote them.”', '“The paperwork.”'],
              right: 1,
              why: 'A real difficulty and what you did about it shows honesty and growth. “Nothing was hard” sounds untrue.',
            },
            {
              do: 'Interviewer: “What did you learn?”',
              see: 'Dev: “Say one thing about consent or privacy you now see differently. Something like: ‘I learned a form only works if the person can say it back.’ That tells them you will do the same for patients.”',
            },
          ],
          record: 'In your own words: what is the one lesson of this project you would say aloud?',
          after: 'Stories are remembered. Lists of tasks are not.',
        },
      },
      {
        solve: {
          title: 'The interview frame',
          prompt: 'The STAR method for telling a story stands for Situation, Task, Action and what last word? Type it.',
          answer: 'result',
          accept: ['Result', 'results', 'the result'],
          hints: ['It is what happened after your action.', 'The outcome.', 'r-e-s-u-l-t.'],
          solution: 'STAR is Situation, Task, Action and Result. The result should say what changed or what you learned.',
          after: 'Four beats, thirty seconds. Practice it once aloud.',
        },
      },
      {
        code: {
          title: 'Write your 30-second story',
          kind: 'write',
          prompt: 'Write your project story in 4 to 6 sentences using Situation, Task, Action and Result. Say what you did, and what changed.',
          starter: '',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Names the project', uses: 'packet|directive|care plan|care-plan|proxy', flags: 'i' },
            { name: 'Describes actions', uses: 'I wrote|I asked|I tested|I rewrote|I filled|I drafted|I met|I talked|I made|I chose', flags: 'i' },
            { name: 'Gives a result or lesson', uses: 'learned|result|now|changed|so that|as a result', flags: 'i' },
            { name: 'Avoids claiming a credential', lacks: 'certified|licensed|expert', flags: 'i' },
          ],
          hints: ['Start with why you began, in one sentence.', 'Name what you did: asked an agent, filled in the form, tested it.', 'Finish with what changed or what you learned.'],
          solution: 'I wanted my family to know my wishes if I were ever badly hurt. I planned a care packet, asked my sister to be my agent and filled in my state’s directive. I tested it with teach-back and rewrote two vague sections after her answers surprised me. Now my agent has copies and knows where the original is. I learned that a document only works when someone can say it back.',
          review: 'Look for a clear start, concrete actions in the first person, an honest result, and no claim of a credential.',
          after: 'Read that aloud once. If you can say it in thirty seconds, you are ready.',
        },
      },
      { say: 'What next? Real steps that a student can take now. Pick one, and put a date on it.' },
      {
        say: 'Here are good doors to open. None needs a degree first.',
        board: {
          title: 'What to do next',
          lines: [
            'Take HSCI 202 (medication safety) or HSCI 203 (research) here',
            'Earn a CPR and BLS card from the Red Cross or AHA',
            'Volunteer or shadow, and write what you see',
            'Try a CNA or other entry course, and check state rules',
            'Add your review date to your calendar today',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why the packet is described as a project and not a credential.',
          look: ['project', 'credential', 'license', 'honest'],
          model: 'A project is something you did and can describe with verbs and results. A credential is an official qualification, such as a license. Claiming a credential you do not have is dishonest and can hurt your career, while an honest project line is true and shows initiative.',
        },
      },
      { say: 'That is the end of the class. You know the people, the principles and the law, and you have used them on something that is yours. Well done.' },
    ],
    recap: [
      'Give your agent and alternate full copies, ask your clinic to file it, keep a copy on your phone and a card in your wallet.',
      'Review on a date you set and after big changes. Describe the project honestly, with verbs, and never as a credential.',
      'Tell the story in four beats, Situation, Task, Action and Result, and pick one real next step with a date.',
    ],
    words: [
      { term: 'redacted', means: 'with private details removed before something is shared' },
      { term: 'portfolio', means: 'a collection of your work to show a school or employer' },
      { term: 'STAR method', means: 'telling a story as Situation, Task, Action and Result' },
      { term: 'BLS', means: 'basic life support, a CPR course for health workers and students' },
      { term: 'shadowing', means: 'watching a professional at work to learn what the job is like' },
    ],
    homework: {
      deed: 'Finish the packet and write your résumé line and story',
      how: '1. Give full copies to your agent and your alternate, and tell them where the original is. 2. Ask your clinic how to add it to your record, and upload it if they allow. 3. Put a PDF on your phone and fill in a wallet card. 4. Write a one-line résumé entry and a 30-second story. 5. Put a review date on your calendar.',
      link: 'https://www.redcross.org/take-a-class',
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
  {
    ask: 'A man with a cold, which is a virus, demands antibiotics and says that autonomy means he must get them. Which reply is right?',
    replies: ['Autonomy requires the doctor to give any drug requested', 'Autonomy applies only to surgery', 'Autonomy is the right to refuse care, not to demand treatment that will not help', 'Justice requires giving him the drug'],
    right: 2,
    why: 'Patients may refuse treatment, but clinicians need not give treatment that will not help and may harm. They explain why and offer what does help.',
  },
  {
    ask: 'A man is awake and capable. He refuses a test. His wife, named as his health care agent, wants the test. Who decides?',
    replies: ['The man himself', 'His wife, because she is the agent', 'The doctor alone', 'The hospital’s lawyer'],
    right: 0,
    why: 'An agent acts only when the patient cannot decide. While he has capacity, the choice is his, even if his wife disagrees.',
  },
  {
    ask: 'A nurse sends a patient’s records to the wrong fax number. Who decides whether it is a reportable breach?',
    replies: ['The nurse who made the mistake', 'The privacy officer, after a review', 'The patient who was sent the fax', 'Whoever finds out first'],
    right: 1,
    why: 'The nurse reports at once and the privacy officer assesses it. The person who made the slip does not decide whether it counts.',
  },
  {
    ask: 'Which task is most appropriate for an RN to delegate to a nursing assistant?',
    replies: ['Assessing a patient whose breathing has just changed', 'Teaching a new diabetic about insulin', 'Choosing the pain plan for a post-op patient', 'Taking vital signs on a stable patient'],
    right: 3,
    why: 'Routine tasks on a stable, predictable patient can be delegated. Assessment, teaching and planning need an RN’s judgment.',
  },
  {
    ask: 'A patient with limited English needs consent for a procedure. Her teenage son offers to translate. What is best?',
    replies: ['Let him translate to save time', 'Use a qualified interpreter and let the son stay if she wishes', 'Skip the explanation of risks', 'Have him sign for her'],
    right: 1,
    why: 'A qualified interpreter is accurate and neutral. A child may soften or omit things, and should not carry a parent’s risks and consent.',
  },
  {
    ask: 'Which sentence belongs in a privacy incident report?',
    replies: ['“The nurse was clearly careless”', '“Everyone knows this unit is a mess”', '“I think the hospital will be sued”', '“Papers for Mr. Dale went to Mr. Dane at 2:15 PM and were returned unread at 2:50 PM”'],
    right: 3,
    why: 'A report holds facts: who, what, when and what was done. Labels, rumors and guesses do not belong.',
  },
  {
    ask: 'A tired nurse mixes up two look-alike vials that were shelved side by side. In a just culture, what is the best response?',
    replies: ['Fire her at once', 'Ignore it, since nobody was hurt', 'Hide it from the patient', 'Console her, report it and fix the shelving'],
    right: 3,
    why: 'An honest slip in a flawed system is a human error. The team fixes the system so the next tired person does not repeat it.',
  },
  {
    ask: 'A grateful patient tries to give you $100 in cash as he leaves. What is the best response?',
    replies: ['Take it, since he insists', 'Thank him warmly, decline the money and tell your supervisor', 'Take it and spend it on the unit', 'Take it if no one is watching'],
    right: 1,
    why: 'Cash gifts almost always break policy. A warm thanks, a clear no and a word to your supervisor keep the relationship professional.',
  },
  {
    ask: 'Which choice of health care agent is best?',
    replies: ['The oldest sibling, so no one is offended', 'Whoever lives closest, whatever their view', 'A person who agreed to serve and will follow your wishes even if they disagree', 'A person who has never been asked'],
    right: 2,
    why: 'The agent’s job is to carry your wishes. Willingness and the ability to follow them matter more than rank or convenience.',
  },
  {
    ask: 'Your agent says, “I’ll do whatever is best for you.” What should you do in a packet test?',
    replies: ['Stop, because the packet is done', 'Ask what she would actually do in specific what-if cases', 'Replace her at once', 'Remove your wishes from the form'],
    right: 1,
    why: 'It is kind but vague. Specific what-if cases show whether she can carry your wishes, and where your form needs a clearer sentence.',
  },
];
