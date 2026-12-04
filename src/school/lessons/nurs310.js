// NURS 310 — Evidence-Based Nursing Practice. Professor Andre Villaverde, the
// Rounds Room in the Teaching Infirmary at Heartsease (stations: the
// demonstration table, the evidence board; Carla the returning nurse). For the
// working RN: writing a clinical question in PICO form and knowing what kind of
// question it is, searching CINAHL / PubMed / Cochrane and rating the level of
// evidence, the models that carry evidence onto a unit (Iowa, Johns Hopkins,
// ACE Star; Lewin), and measuring a change (outcome, process and balancing
// measures, rates, the run chart) and keeping it going. Introductory level;
// U.S. practice. HSCI 203 already taught how to read and appraise a study, so
// this class uses that and does not repeat it. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs310-1',
    title: 'Asking a clinical question (PICO)',
    minutes: 13,
    goals: [
      'Tell a background question from a foreground question',
      'Turn a worry from your unit into a clinical question in PICO form',
      'Match the kind of question to the kind of study that can answer it',
    ],
    steps: [
      {
        say: 'Welcome to NURS 310. I’m Professor Villaverde. Sit down, tired as you are. Today we start where all evidence-based practice starts: with a question.',
        board: {
          title: 'NURS 310 · Lesson 1: Asking a Clinical Question',
          lines: [
            'Background questions and foreground questions',
            'PICO: Patients, Intervention, Comparison, Outcome',
            'Five kinds of clinical question',
            'Which study can answer which question',
          ],
        },
      },
      { say: 'Every unit has habits. “We always do it this way.” “The night nurse showed me.” Some habits are sound. Some are just old.' },
      { say: 'Evidence-based practice does not mean throwing habits out. It means checking them, and you can only check what you can ask clearly.' },
      {
        say: 'There are two kinds of question. You already ask both every shift.',
        board: {
          title: 'Two kinds of clinical question',
          lines: [
            'BACKGROUND: asks for general facts. Who, what, why, how.',
            '  “What causes a pressure injury?”  (a textbook answers it)',
            'FOREGROUND: asks you to choose between actions.',
            '  “Does turning every 2 hours beat every 4 hours?”',
            'Evidence searches are for foreground questions.',
          ],
        },
      },
      { say: 'Background questions build knowledge, and a textbook or a drug reference is the right place. Foreground questions decide what you do tomorrow.' },
      {
        check: {
          ask: 'Which of these is a foreground question?',
          replies: [
            'What is the normal range for a potassium level?',
            'In adults on dialysis, does a medicated dressing, compared with plain, lower infections?',
            'How does insulin lower blood sugar?',
            'What does a pressure injury look like at stage 2?',
          ],
          right: 1,
          why: 'It compares two actions for a named group and names a result. The other three ask for facts that a reference book already holds.',
        },
      },
      {
        say: 'A foreground question has four parts. You met PICO in research class. Now it becomes a working tool, the way a stethoscope is.',
        board: {
          title: 'PICO',
          lines: [
            'P  Patient or problem: who, in what setting, with what risk',
            'I  Intervention: the action you are thinking of taking',
            'C  Comparison: usual care, no treatment, or another option',
            'O  Outcome: a result you can count or measure',
            'Often a T: over what Time (PICOT)',
          ],
        },
      },
      { say: 'Be specific, because the question becomes your search. “Patients” matches every study ever written. “Adults over 65 on a medical unit” does not.' },
      { say: 'The outcome must be measurable. “Better care” is a hope. “Falls per 1,000 patient-days” is a number you can compare.' },
      {
        say: 'Let me do one slowly, from a real worry to a question you could search.',
        board: {
          title: 'From a worry to a question',
          lines: [
            'Worry: “Do we really need hourly rounding on nights?”',
            'P: hospitalized adults on a medical-surgical unit',
            'I: scheduled hourly rounding',
            'C: rounding as needed (usual care)',
            'O: falls per 1,000 patient-days, over 3 months',
          ],
        },
      },
      { say: 'Now read it as one sentence: “In hospitalized adults, does hourly rounding, compared with rounding as needed, lower falls over three months?”' },
      {
        check: {
          ask: 'A question reads: “In women in labor, does a warm compress, compared with none, reduce perineal tears?” What is the C?',
          replies: ['Women in labor', 'A warm compress', 'Perineal tears', 'No compress'],
          right: 3,
          why: 'C is the comparison, here doing nothing extra. Women in labor are P, the warm compress is I, and perineal tears are O.',
        },
      },
      {
        say: 'Not every question asks “does it work?” The kind of question decides which study can answer it.',
        board: {
          title: 'Kind of question → best study',
          lines: [
            'Therapy or prevention: does X work? → randomized trial',
            'Diagnosis or screening: does the test work? → accuracy study',
            'Prognosis: what will happen to them? → cohort study',
            'Harm or cause: does X hurt? → cohort or case-control',
            'Meaning: what is it like? → qualitative study',
          ],
        },
      },
      { say: 'You cannot randomize people to smoke to see if it harms them. For harm we watch exposed groups: a cohort or case-control study.' },
      {
        lab: {
          title: 'Carla’s card: worry into question',
          at: 0,
          intro: 'Come to the demonstration table. Carla has written her unit’s worry on a card. We will turn it into a question you can search.',
          steps: [
            {
              do: 'Read Carla’s card',
              see: 'It says: “Our older patients keep getting up alone and falling. Someone said bed alarms fix that.” It is a worry. It is not a question yet.',
            },
            {
              do: 'Choose the patients (P)',
              ask: 'Which wording makes the best P for this question?',
              replies: ['Patients', 'Adults over 65 admitted to a medical unit', 'Older people at risk of anything'],
              right: 1,
              why: 'A good P names who: age, setting and risk. “Patients” fits everyone, so no one study can answer it.',
            },
            {
              do: 'Choose the I and the C',
              ask: 'Which pair is a real intervention and comparison?',
              replies: ['Bed alarms; usual fall precautions without alarms', 'Bed alarms; falls', 'Safety; no safety'],
              right: 0,
              why: 'You can do one action, and you know what you do now. “Falls” is an outcome, and “safety” cannot be measured.',
            },
            {
              do: 'Choose the outcome (O)',
              ask: 'Which outcome could a study count?',
              replies: ['Safer patients', 'Nurses feeling more at ease', 'Falls per 1,000 patient-days'],
              right: 2,
              why: 'A count over time with a clear denominator can be compared. “Safer” and “at ease” are feelings that no one can total.',
            },
            {
              do: 'Say it as one question',
              see: 'In adults over 65 on a medical unit, do bed alarms, compared with usual fall precautions, lower falls per 1,000 patient-days? Carla says, “Now I know what to type in the box.”',
            },
          ],
          record: 'In your own words: why does a vague question make a poor search?',
          after: 'Nothing here was hard. The skill is the habit of not stopping at the worry.',
        },
      },
      { say: 'Your turn to write one. Take your time, and think about each part as you go.' },
      {
        code: {
          title: 'Write a PICO question',
          kind: 'write',
          prompt: 'Nurses on a surgical unit wonder whether chewing gum after abdominal surgery gets the bowels moving sooner. Write that as ONE PICO question: who, what you do, the comparison, and an outcome you can time or count.',
          starter: 'Is gum good for patients after surgery?',
          tests: [
            { name: 'One sentence ending in a question mark', sentences: [1, 1] },
            { name: 'Ends with a question mark', uses: '\\?\\s*$' },
            { name: 'Specific enough: between 18 and 60 words', words: [18, 60] },
            { name: 'Names a comparison (compared with, versus, instead of…)', uses: '\\b(compared (with|to)|versus|vs\\.?|instead of|rather than)\\b', flags: 'i' },
            { name: 'Gives a measurable outcome (time, number, rate…)', uses: '\\b(time|number|rate|days|hours|percent|length)\\b', flags: 'i' },
            { name: 'No vague words (good, better, safer, improve)', lacks: '\\b(good|better|safer|improve[sd]?|well)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the people: adults, what happened to them, where they are. “In adults recovering from…”',
            'Then the I and the C in one stretch: “does chewing gum, compared with…” what?',
            'End with an outcome you could put a clock or a count on, such as the time to the first bowel movement.',
          ],
          solution: 'In adults recovering from abdominal surgery, does chewing gum after the operation, compared with no gum, shorten the time to the first bowel movement?',
          review: 'The professor looks for a specific P (who, setting), a real intervention, a real comparison (no gum or usual care) and an outcome that can be measured. No vague words like better.',
          after: 'That is a question a librarian could search in one sitting. It is also a question your manager could not wave away.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says, “Why bother with PICO? I’ll just search for ‘hand hygiene.’” What would you tell her?',
          look: ['specific', 'compare', 'outcome', 'search', 'population'],
          model: 'A single topic gives thousands of results on every side of it. PICO forces me to say who, what I would change, what I compare it with and what result I will measure, so the search and the answer both fit my unit.',
        },
      },
      { say: 'Next time: where the answers live, and how to tell a strong study from a weak one. Bring the question you wrote today.' },
    ],
    recap: [
      'Background questions ask for facts. Foreground questions choose between actions, and those are the ones you search.',
      'PICO: patient or problem, intervention, comparison, outcome, often with a time. Be specific, and make the outcome measurable.',
      'The kind of question decides the best study: trials for therapy, cohorts for prognosis and harm, qualitative studies for meaning.',
    ],
    words: [
      { term: 'foreground question', means: 'a question that compares actions for a named group and names a result' },
      { term: 'background question', means: 'a question asking for general facts, answered by a reference book' },
      { term: 'PICO', means: 'patient or problem, intervention, comparison, outcome: the parts of a clinical question' },
      { term: 'PICOT', means: 'PICO plus a time frame for the outcome' },
      { term: 'comparison', means: 'what the intervention is measured against: usual care, no treatment or another option' },
      { term: 'outcome', means: 'a result that can be counted or measured, such as falls per 1,000 patient-days' },
    ],
    homework: {
      deed: 'Turn one habit from your unit into a PICO question',
      how: 'Pick one routine you have wondered about: how often to turn, a dressing type, a handoff method. Write it as one PICO sentence with a measurable outcome. Then spend ten minutes in PubMed typing its main nouns, and note what kinds of study you see.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs310-2',
    title: 'Searching databases and levels of evidence',
    minutes: 13,
    goals: [
      'Build a search from a PICO question with AND, OR and truncation',
      'Name the main nursing databases and what each is good for',
      'Rate a study’s level of evidence and say why level is not the whole story',
    ],
    steps: [
      {
        say: 'Last time you wrote a question. Today you go and find the answer, and then decide how far to trust it.',
        board: {
          title: 'Lesson 2: Finding and Rating Evidence',
          lines: [
            'Where to search: CINAHL, PubMed, Cochrane',
            'Building a search: OR, AND, quotes, asterisk',
            'The levels of evidence',
            'Level is not the same as quality',
          ],
        },
      },
      { say: 'Most of us look things up in a search engine and take the top answer. For a clinical decision, that is not good enough.' },
      {
        say: 'Nurses have a few databases worth knowing. Most hospital and school libraries open them for you.',
        board: {
          title: 'Where to search',
          lines: [
            'CINAHL: nursing and allied health journals (library login)',
            'PubMed / MEDLINE: free, from the National Library of Medicine',
            'Cochrane Library: systematic reviews, already pooled',
            'Google Scholar: wide but loose; use it as a backup',
            'A librarian will help you for free. Use one.',
          ],
        },
      },
      { say: 'Cochrane is a good first stop, because someone has already searched, rated and pooled the trials for you.' },
      { say: 'Now build the search from your PICO. One box for each idea, and inside each box, every word someone might use for it.' },
      {
        say: 'Three connecting words, called Boolean operators, work like sets in a Venn diagram.',
        board: {
          title: 'Search tools',
          lines: [
            'OR  widens: falls OR “falling”   (same idea, many words)',
            'AND narrows: falls AND rounding  (both ideas must appear)',
            'NOT removes: use with care; it can drop good articles',
            '“ ”  keeps a phrase together: “bed alarm”',
            '*  truncation: fall* finds fall, falls, falling',
          ],
        },
      },
      { say: 'So Carla’s search reads: (fall* OR “patient fall”) AND (“bed alarm” OR “bed exit alarm”). OR inside each box, AND between the boxes.' },
      {
        check: {
          ask: 'You search: pressure AND ulcer AND prevention. You miss articles that say “pressure injury.” What helps most?',
          replies: [
            'Add NOT surgery',
            'Join the synonyms with OR: (ulcer OR injury)',
            'Search only the title',
            'Remove the word prevention and the AND',
          ],
          right: 1,
          why: 'Authors use different words for one idea. OR gathers them. NOT could drop good papers, and the other choices make the search less complete.',
        },
      },
      {
        solve: {
          title: 'What does the search return?',
          prompt: 'Four records: A is about falls, rounding. B: falls, bed alarms. C: rounding. D: falls, rounding, bed alarms. How many does the search `falls AND rounding NOT bed alarms` return?',
          answer: 1,
          unit: 'record',
          hints: [
            'First keep only records that contain BOTH falls and rounding.',
            'Of those, remove any that mention bed alarms.',
            'A and D contain both ideas. D also mentions bed alarms.',
          ],
          solution: 'Falls AND rounding keeps A and D. NOT bed alarms removes D, which mentions alarms. Only A is left: 1 record.',
          after: 'That is exactly why NOT is risky: D might have been the best paper on the shelf.',
        },
      },
      { say: 'Two more helps. PubMed has subject headings called MeSH, and CINAHL has its own headings. They catch papers that use other words for your idea.' },
      { say: 'Filters, like the last five years or humans only, are useful. Add them last and know what they hide.' },
      {
        say: 'You have a pile of articles. Now rate them. Studies are not all equally trustworthy, and a common nursing scale ranks them like this.',
        board: {
          title: 'Levels of evidence (one common scale)',
          lines: [
            'I   systematic review of randomized trials',
            'II  a single randomized controlled trial',
            'III controlled trial without randomization',
            'IV  case-control or cohort study',
            'V–VII  reviews of descriptive studies, one such study, opinion',
          ],
        },
      },
      { say: 'Different programs number it a little differently. This scale is the one in many nursing texts. Learn the idea, not the number.' },
      {
        check: {
          ask: 'A unit finds a well-run randomized trial and a respected nurse leader’s opinion piece that disagree. Which weighs more?',
          replies: ['The opinion piece, because she knows the unit', 'The trial, because its design guards against bias', 'Neither; they cancel out', 'Whichever is newer'],
          right: 1,
          why: 'Expert opinion sits at the base because it is the most open to bias. A sound trial weighs more, though her experience still counts when you choose what fits your patients.',
        },
      },
      {
        say: 'But level is not quality. A badly run trial can be weaker than a careful cohort study, and a trial may not fit your patients at all.',
        board: {
          title: 'After the level, three questions',
          lines: [
            'Are the results valid?  (was it well done?)',
            'What are the results?  (how big, how sure?)',
            'Do they apply to my patients and my unit?',
            'Use what you learned in HSCI 203 to answer them.',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting five articles',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned five article summaries on it. Put each one at its level.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A review pooled the results of twelve randomized trials of bed alarms. What level is it?',
              replies: ['Level I', 'Level IV', 'Level VII'],
              right: 0,
              why: 'A systematic review of randomized trials is at the top. It gathers many trials and weighs them together.',
            },
            {
              do: 'Read the second card',
              ask: 'Eighty patients were randomly assigned to alarms or no alarms, and falls were counted. What level is it?',
              replies: ['Level I', 'Level II', 'Level V'],
              right: 1,
              why: 'One randomized controlled trial is Level II. It is strong, but one trial can still be wrong or small.',
            },
            {
              do: 'Read the third card',
              ask: 'Researchers compared patients who fell with matched patients who did not, looking back at their charts. Level?',
              replies: ['Level II', 'Level III', 'Level IV'],
              right: 2,
              why: 'Case-control studies, like cohort studies, are Level IV on this scale. They cannot randomize, so hidden differences can confuse the result.',
            },
            {
              do: 'Read the fourth card',
              see: 'A nurse manager’s editorial says bed alarms “obviously work.” It gives no data. It is Level VII, expert opinion: worth reading, but never enough to change practice alone.',
            },
            {
              do: 'Read the fifth card',
              ask: 'Interviews with twelve patients about how it feels to be alarmed in bed. What is it good for?',
              replies: ['Showing how many falls alarms prevent', 'Showing what the experience is like for patients', 'Proving alarms cause harm'],
              right: 1,
              why: 'A qualitative study answers “what is it like?” It cannot count falls, but it can tell you why patients switch the alarm off.',
            },
          ],
          record: 'In your own words: why is the lowest level on the pyramid still worth reading?',
          after: 'You just did in five minutes what a unit’s practice council does for weeks. Speed comes with practice.',
        },
      },
      {
        check: {
          ask: 'Your search returns about 4,000 articles. What should you do first?',
          replies: ['Read the first fifty', 'Add another PICO idea with AND and set sensible filters', 'Give up and ask a coworker', 'Delete the comparison and search again'],
          right: 1,
          why: 'AND narrows. Adding the outcome or the setting, and a date range, cuts the list down to papers that fit your question.',
        },
      },
      {
        solve: {
          title: 'The wider search',
          prompt: 'Records: A falls, rounding. B falls, bed alarms. C rounding. D falls, rounding, bed alarms. How many records does `falls AND (rounding OR bed alarms)` return?',
          answer: 3,
          unit: 'records',
          hints: [
            'Work the part in parentheses first: which records mention rounding OR bed alarms?',
            'A, B, C and D all do. Now keep only those that also mention falls.',
            'C has no falls. A, B and D have falls.',
          ],
          solution: 'The parentheses give A, B, C, D (each has rounding or bed alarms). AND falls removes C, which does not mention falls. A, B and D remain: 3 records.',
          after: 'OR inside the brackets widened the search, and the AND outside held it to your topic.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new graduate says, “I found one study that says it works, so we should switch.” How do you respond?',
          look: ['level', 'randomized', 'valid', 'review', 'apply'],
          model: 'One study is a start. I would ask what level it is, whether it was done well, how big the effect was, and whether its patients look like ours. I would also look for a systematic review that pools more trials.',
        },
      },
      { say: 'Next time: you have the evidence, so how do you get a whole unit to change? That is harder than any search.' },
    ],
    recap: [
      'Search from PICO. Put synonyms together with OR, join ideas with AND, and use quotes and an asterisk.',
      'CINAHL, PubMed and Cochrane are the main nursing databases. Cochrane holds ready-made systematic reviews. Ask a librarian.',
      'Levels run from systematic reviews of trials at the top to expert opinion at the base, and each level answers different questions.',
      'Level is not quality. Ask whether the study was done well, what it found, and whether it applies to your patients.',
    ],
    words: [
      { term: 'Boolean operator', means: 'AND, OR or NOT: words that join search terms' },
      { term: 'truncation', means: 'an asterisk that finds every ending of a word stem: fall* finds falls and falling' },
      { term: 'MeSH', means: 'Medical Subject Headings, the set of standard topic headings in PubMed' },
      { term: 'systematic review', means: 'a study that searches for, rates and pools all the research on one question' },
      { term: 'level of evidence', means: 'a rank for the strength of a study design, from reviews of trials down to opinion' },
      { term: 'filter', means: 'a limit on a search, such as the last five years or humans only' },
    ],
    homework: {
      deed: 'Run one real PubMed search and rate the first three studies',
      how: 'Take your PICO question from last time. Write a search with OR inside each box and AND between them. Run it in PubMed. Open the first three articles and write each one’s study design and its level on the scale from class.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs310-3',
    title: 'Models for putting evidence into practice',
    minutes: 13,
    goals: [
      'Say what evidence-based practice combines besides research',
      'Name the steps that Iowa, Johns Hopkins and similar models share',
      'Plan a small pilot and a way to bring a unit along with a change',
    ],
    steps: [
      {
        say: 'You found the evidence. Here is the hard truth: a good paper in a drawer helps no one. Today is about carrying it onto the floor.',
        board: {
          title: 'Lesson 3: From the Paper to the Unit',
          lines: [
            'What evidence-based practice really combines',
            'Models: Iowa, Johns Hopkins, ACE Star',
            'The steps they share',
            'Pilots, champions and the people side of change',
          ],
        },
      },
      { say: 'People often think evidence-based practice means “do what the study says.” It does not. A study is one leg of three.' },
      {
        say: 'Look at what you are balancing every time you change something at the bedside.',
        board: {
          title: 'Evidence-based practice: three parts',
          lines: [
            'The best research evidence',
            'Clinical expertise: what you and your team know',
            'Patient values and preferences',
            'All within the setting: staff, supplies, culture, budget',
          ],
        },
      },
      { say: 'A trial might show a treatment works, but if a patient refuses it, or your unit cannot do it safely, it will not help her.' },
      { say: 'Models are maps for this journey. Many hospitals adopt one and expect every project to use it, so it pays to know the common ones.' },
      {
        say: 'The Iowa Model starts from a trigger and walks a team through to a lasting change.',
        board: {
          title: 'The Iowa Model, in short',
          lines: [
            'Trigger: a problem or a new piece of knowledge',
            'Is it a priority? Form a team',
            'Gather, appraise and combine the evidence',
            'Is there enough? Design and pilot the change',
            'Adopt, integrate and sustain it; share the results',
          ],
        },
      },
      { say: 'The Johns Hopkins model is PET: Practice question, Evidence, Translation. The ACE Star model has five points, from discovery to evaluation.' },
      { say: 'Different names, same shape. You will see it in each of them, so learn the shape.' },
      {
        say: 'Here is the shape in plain words.',
        board: {
          title: 'The shared loop',
          lines: [
            'Notice a problem or a chance',
            'Ask: write the PICO question',
            'Find and appraise the evidence',
            'Decide: does it fit here? Then pilot it small',
            'Measure, adjust, then spread it and keep it going',
          ],
        },
      },
      { say: 'A trigger can be a problem, like rising infection rates, or knowledge, like a new guideline. Both are valid starts.' },
      {
        check: {
          ask: 'Your unit’s fall rate has doubled since spring. Which kind of trigger is that?',
          replies: ['A problem-focused trigger', 'A knowledge-focused trigger', 'Not a trigger; there is no evidence yet', 'A patient preference'],
          right: 0,
          why: 'A local problem showing in your own data starts the project from the bottom up. A new guideline would be a knowledge-focused trigger.',
        },
      },
      { say: 'Everyone who will do, order, pay for or be touched by the change is a stakeholder. Get them in the room early.' },
      { say: 'Before you pilot, decide whether the change fits: is the evidence strong, can we really do it here, what does it cost, and what could go wrong?' },
      { say: 'Then the people side, where most projects fail. Kurt Lewin saw change as unfreeze, move, refreeze: people must first see why the old way has to go.' },
      { say: 'Nurses often resist not change but being told to change with no say. Put a frontline nurse on the team, and find a champion who works the floor.' },
      {
        check: {
          ask: 'You want to try a new catheter-removal routine. Which pilot is the best first step?',
          replies: ['Roll it out to the whole hospital at once', 'One unit for eight weeks, with a trained champion and agreed measures', 'Post a memo and see what happens', 'Wait until every unit agrees'],
          right: 1,
          why: 'A small pilot has a clear start and end, someone leading it, and numbers to judge it by. If it fails, little is lost; if it works, you have proof.',
        },
      },
      { say: 'A pilot needs a baseline: the same measure, taken before you change anything, so you have something to compare against.' },
      {
        lab: {
          title: 'The catheter that stays “just in case”',
          at: 0,
          intro: 'Come to the demonstration table. Carla’s unit leaves urinary catheters in after surgery “just in case.” Walk it through a model with me.',
          steps: [
            {
              do: 'Name the trigger',
              ask: 'Carla says the unit’s catheter-related infections are up. What kind of trigger is that?',
              replies: ['A new guideline', 'A problem in her own data', 'A patient complaint about a nurse'],
              right: 1,
              why: 'A rise in the unit’s own numbers is a problem-focused trigger. It makes the question urgent and local.',
            },
            {
              do: 'Form the team',
              ask: 'Who belongs on the team?',
              replies: ['Only the nurse manager', 'Bedside nurses, a charge nurse, a physician, and the infection preventionist', 'Only the physicians who order catheters'],
              right: 1,
              why: 'The people who will do the work, order it and track the infections all need a seat. A team of one never carries a change.',
            },
            {
              do: 'Gather the evidence',
              see: 'The search finds a CDC guideline: insert a catheter only for a clear reason, and leave it in only as long as it is needed. It also finds studies of nurse-driven removal protocols. Carla appraises them.',
            },
            {
              do: 'Decide and design a pilot',
              ask: 'The team agrees to try a daily “does this catheter still need to stay?” check. Which is the right pilot?',
              replies: ['Every unit starts Monday', 'Carla’s unit only, for eight weeks, with infection counts tracked from the start', 'Each nurse decides alone'],
              right: 1,
              why: 'One unit, a fixed time, a champion and numbers: that is a pilot. Without a baseline you could never tell if it worked.',
            },
            {
              do: 'Plan to keep it',
              see: 'The team will add a daily prompt to the order screen and teach it at orientation, so the habit does not depend on one champion remembering. That is how a pilot becomes the way things are done.',
            },
          ],
          record: 'In your own words: why does a good pilot need a baseline measure?',
          after: 'That is the Iowa loop in a morning’s work. A real project takes months, but the steps are the same.',
        },
      },
      { say: 'Now put it on paper. A short, clear pilot proposal is the thing your manager will actually read.' },
      {
        code: {
          title: 'Propose a pilot',
          kind: 'write',
          prompt: 'Write 2 to 4 sentences to your nurse manager proposing a pilot of a daily catheter check on your unit. Cite the evidence, say how long the pilot runs, and say what you will measure.',
          starter: 'We should change how we do catheters because everyone knows it is better.',
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'At least two sentences', sentences: [2, 5] },
            { name: 'Uses the word pilot', uses: '\\bpilot\\b', flags: 'i' },
            { name: 'Points to evidence (guideline, study, review…)', uses: '\\b(evidence|guideline|studies|study|review)\\b', flags: 'i' },
            { name: 'Says how long (weeks or months)', uses: '\\b(weeks?|months?)\\b', flags: 'i' },
            { name: 'Says what will be measured', uses: '\\b(measure|count|track|rate|compare)\\w*', flags: 'i' },
            { name: 'No empty claims (obviously, everyone knows)', lacks: '\\b(obviously|everyone knows|clearly better)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the reason: a guideline says to remove a catheter as soon as it is no longer needed.',
            'Then the ask: “I would like to run an eight-week pilot on our unit…”',
            'Finish with the numbers you will track, such as catheter days and infections, compared with the last quarter.',
          ],
          solution: 'A national guideline says a urinary catheter should stay in only as long as it is needed, and studies show nurse-driven checks can shorten catheter use. I would like to run an eight-week pilot of a daily catheter review on our unit. We will track catheter days and infections each week and compare them with last quarter.',
          review: 'The professor wants a plain, specific ask: evidence named, a time limit, a measure and a baseline comparison. No claims that rest on “everyone knows.”',
          after: 'Notice that you asked for a small, time-limited trial. Managers say yes to that far more often than to “change everything.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A colleague says the new protocol failed because “nurses just resist change.” What might really have gone wrong?',
          look: ['team', 'champion', 'involve', 'pilot', 'fit'],
          model: 'People resist being told with no say, not change itself. Maybe the frontline was not on the team, there was no champion, the change did not fit the workflow, or no one measured and shared early wins.',
        },
      },
      { say: 'Next time we measure the change, and then keep it from fading, which is the part most projects skip.' },
    ],
    recap: [
      'Evidence-based practice combines the best research, your clinical expertise, and the patient’s values, within your setting.',
      'Iowa, Johns Hopkins and ACE Star share a loop: trigger, question, evidence, fit, pilot, measure, spread and sustain.',
      'Start small: a pilot with a champion, a fixed time and baseline numbers lets you fix problems cheaply.',
      'Change is a people problem. Involve the frontline, and expect to unfreeze habits before you move them.',
    ],
    words: [
      { term: 'trigger', means: 'the problem or new knowledge that starts an evidence-based practice project' },
      { term: 'pilot', means: 'a small, time-limited trial of a change before it spreads' },
      { term: 'champion', means: 'a respected frontline nurse who leads a change on the unit' },
      { term: 'Iowa Model', means: 'a step-by-step model that carries a trigger to a lasting practice change' },
      { term: 'stakeholder', means: 'anyone who will do, order, pay for or be affected by the change' },
      { term: 'baseline', means: 'the measure taken before a change, to compare against afterward' },
    ],
    homework: {
      deed: 'Sketch a pilot for one change you would like on your unit',
      how: 'Pick one change you believe in. On one page, write: the trigger, the PICO question, who must be on the team, one champion, how long a pilot would run, one number you would track and where that number would come from today.',
      link: 'https://www.ihi.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs310-4',
    title: 'Measuring and sustaining a change',
    minutes: 14,
    goals: [
      'Pick outcome, process and balancing measures for a change',
      'Work out a rate per 1,000 patient-days and a percent change',
      'Read a run chart, and keep a change from fading',
    ],
    steps: [
      {
        say: 'Last step, and the one projects skip. Did the change work, and will it still be working next year? Both need numbers.',
        board: {
          title: 'Lesson 4: Measuring and Sustaining',
          lines: [
            'Three kinds of measure: outcome, process, balancing',
            'Rates with a denominator',
            'The run chart and its rules',
            'Keeping a change alive',
          ],
        },
      },
      { say: 'A change you cannot measure is a story. Some stories are true, but a manager decides on numbers.' },
      {
        say: 'Measure three different things. Each answers a different worry.',
        board: {
          title: 'Three kinds of measure',
          lines: [
            'OUTCOME: did patients get better? (the catheter-infection rate)',
            'PROCESS: did we do the new thing? (% of catheters with a reason)',
            'BALANCING: did it cause a problem elsewhere? (re-insertions)',
            'Outcomes move slowly; process measures move first',
          ],
        },
      },
      { say: 'Process measures tell you early whether people are really doing it. If the process is not changing, the outcome will not.' },
      {
        check: {
          ask: 'Your pilot tracks the percent of catheter patients who have a documented reason each day. What kind of measure is that?',
          replies: ['An outcome measure', 'A balancing measure', 'A process measure', 'A baseline'],
          right: 2,
          why: 'It counts whether the new routine is being done. An outcome would be the infection rate itself, and a balancing measure watches for side effects.',
        },
      },
      {
        say: 'Counts alone mislead. A big unit has more falls than a small one. So we use a rate: events divided by the time people were at risk.',
        board: {
          title: 'Rate per 1,000 patient-days',
          lines: [
            'Rate = (events ÷ patient-days) × 1,000',
            'Example: 6 falls in 2,000 patient-days',
            '6 ÷ 2,000 = 0.003',
            '0.003 × 1,000 = 3.0 falls per 1,000 patient-days',
            'Percent change = (old − new) ÷ old × 100',
          ],
        },
      },
      { say: 'Patient-days is the number of patients on the unit each day, added up. Fifty patients for thirty days is 1,500 patient-days.' },
      { say: 'Pick the base that matches the risk. Falls use patient-days. Catheter infections use catheter-days: the days patients had a catheter.' },
      {
        solve: {
          title: 'Falls after the change',
          prompt: 'After the pilot, the unit had 4 falls in 2,500 patient-days. What is the fall rate per 1,000 patient-days?',
          answer: 1.6,
          unit: 'falls per 1,000 patient-days',
          tolerance: 0.05,
          hints: [
            'Divide the falls by the patient-days: 4 ÷ 2,500.',
            'That gives 0.0016. Now multiply by 1,000.',
            '0.0016 × 1,000 = 1.6.',
          ],
          solution: '4 ÷ 2,500 = 0.0016. Multiply by 1,000: 1.6 falls per 1,000 patient-days. Before the change the rate was 3.0, so it fell.',
          after: 'Notice 4 falls is fewer than 6, but the unit also had more patient-days. The rate keeps the comparison fair.',
        },
      },
      { say: 'Now the size of the drop. Old rate 3.0, new rate 1.6. Subtract: 1.4. Divide by the old rate: 1.4 ÷ 3.0 is about 0.47. That is a 47 percent drop.' },
      {
        solve: {
          title: 'How big was the drop?',
          prompt: 'A unit’s pressure-injury rate fell from 4.0 to 3.0 per 1,000 patient-days. By what percent did it fall?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Subtract the new rate from the old one to see how much it fell.',
            'The drop is 1.0. Divide the drop by the OLD rate.',
            '1.0 ÷ 4.0 = 0.25, which is 25 percent.',
          ],
          solution: 'Old minus new = 4.0 − 3.0 = 1.0. Divide by the old rate: 1.0 ÷ 4.0 = 0.25, or 25 percent.',
          after: 'Always divide by where you started. Dividing by the new number would give a wrong answer.',
        },
      },
      {
        say: 'One before-and-after number can be luck. Nurses use a run chart: the measure plotted week by week, with a middle line, the median.',
        board: {
          title: 'Reading a run chart',
          lines: [
            'Plot the measure over time; draw the median of the baseline',
            'Shift: six or more points in a row on one side of the median',
            'Trend: five or more points in a row all rising or all falling',
            'These patterns are unlikely to be luck',
            'Skip any point that sits exactly on the median',
          ],
        },
      },
      { say: 'A real baseline should have eight to twelve points if you can get them. Carla has only six, to keep our arithmetic short.' },
      {
        lab: {
          title: 'Reading Carla’s run chart',
          at: 1,
          intro: 'Come to the evidence board. Carla has plotted twelve weeks of her unit’s fall rate. Weeks 1 to 6 are before the change, and weeks 7 to 12 after.',
          steps: [
            {
              do: 'Read the baseline weeks',
              see: 'Weeks 1 to 6 read 3.1, 2.8, 3.4, 3.0, 2.9 and 3.2. Sorted: 2.8, 2.9, 3.0, 3.1, 3.2, 3.4. The middle two are 3.0 and 3.1.',
            },
            {
              do: 'Find the median',
              ask: 'What is the median of the six baseline weeks?',
              replies: ['3.05', '3.4', '2.8'],
              right: 0,
              why: 'With six values, the median is halfway between the middle two: (3.0 + 3.1) ÷ 2 = 3.05. Draw the line there.',
            },
            {
              do: 'Plot weeks 7 to 12',
              see: 'After the change the weeks read 2.5, 2.2, 2.4, 2.0, 2.3 and 2.1. Every one of them sits below the median line.',
            },
            {
              do: 'Apply the rule',
              ask: 'Six points in a row below the baseline median. What does that tell you?',
              replies: ['Luck: one good month proves nothing', 'A shift, which is probably a real change', 'Nothing without a p-value'],
              right: 1,
              why: 'Six or more in a row on one side of the median is a shift, which is unlikely to happen by chance. The change likely did something.',
            },
            {
              do: 'Plot week 13',
              see: 'Week 13 reads 3.3, above the old median. One point does not break a shift. If several follow, ask what changed. This is why you keep measuring after the project “ends.”',
            },
          ],
          record: 'In your own words: why is a run chart more convincing than one before-and-after number?',
          after: 'No statistics course needed. A run chart is how most hospital quality teams show a change.',
        },
      },
      {
        say: 'Now the hard part. Most changes fade. Projects rise with the champion’s energy and sink when she transfers or the unit gets busy.',
        board: {
          title: 'Keeping a change alive',
          lines: [
            'Build it in: policy, order set, a prompt in the record',
            'Teach it to every new hire at orientation',
            'Give it an owner, with a name',
            'Keep measuring on a schedule; share results with staff',
            'Watch the process measure for drift',
          ],
        },
      },
      { say: 'Sharing results matters most. When nurses see the number go down, they know their extra effort counted, and they keep doing it.' },
      {
        check: {
          ask: 'Six months after a successful pilot, the new routine is slipping. What is the best fix?',
          replies: ['Send a stern email reminder', 'Rely on the original champion to keep nudging everyone', 'Build the routine into the order set and orientation, and show the monthly numbers', 'Stop measuring so staff feel less watched'],
          right: 2,
          why: 'Systems last longer than reminders. A built-in prompt, a place in orientation, and visible results keep the change going without one person’s energy.',
        },
      },
      { say: 'The loop never closes. Plan a small change, try it, study the numbers, act on them, go round again. Quality teams call it Plan-Do-Study-Act.' },
      {
        solve: {
          title: 'Patient-days first',
          prompt: 'A 30-bed unit averages 25 patients a day for a 30-day month. How many patient-days is that?',
          answer: 750,
          unit: 'patient-days',
          hints: [
            'Patient-days add up the patients present on every day.',
            'Multiply the average patients per day by the number of days.',
            '25 × 30 = 750.',
          ],
          solution: 'Patient-days are the daily patient counts added up. 25 patients × 30 days = 750 patient-days. The 30 beds only show capacity; use who was actually there.',
          after: 'Use the real daily count, not the number of beds. Beds are empty some days, and the rate would be too low.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Your pilot cut infections, but your manager asks why you also tracked re-insertions. What do you say?',
          look: ['balancing', 'side effect', 'harm', 'outcome', 'process'],
          model: 'Re-insertions are a balancing measure. If catheters come out too early and have to go back in, patients get discomfort and risk. I track it to be sure the fix is not causing a new problem.',
        },
      },
      { say: 'That is the course in a loop: ask, find, appraise, try small, measure, and keep it. You can do this with any habit on any unit.' },
    ],
    recap: [
      'Track an outcome measure, a process measure and a balancing measure. Process moves first, and balancing catches side effects.',
      'A rate is events divided by patient-days times 1,000. Percent change is old minus new, divided by old, times 100.',
      'A run chart plots a measure over time. Six points in a row on one side of the median is a shift, so the change is likely real.',
      'To keep a change, build it into the system, teach it to new staff, name an owner and share the numbers.',
    ],
    words: [
      { term: 'outcome measure', means: 'a result that shows whether patients got better, such as an infection rate' },
      { term: 'process measure', means: 'a count of whether the new routine is actually being done' },
      { term: 'balancing measure', means: 'a measure that watches for a new problem caused by the change' },
      { term: 'patient-days', means: 'the number of patients present each day, added up over a period' },
      { term: 'run chart', means: 'a plot of a measure over time with a median line' },
      { term: 'shift', means: 'six or more points in a row on one side of the median, unlikely to be luck' },
      { term: 'PDSA', means: 'Plan-Do-Study-Act: a small test of change, studied, then repeated' },
    ],
    homework: {
      deed: 'Plot twelve weeks of one real rate and find its median',
      how: 'Ask your manager for one rate your unit tracks (falls, infections or pressure injuries). Write the formula with its numerator and denominator. Plot the last twelve points on paper, find the median of the first six, and mark any shift. No unit data? Track one habit of yours for twelve days and chart it the same way.',
      link: 'https://www.ihi.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a foreground question?',
    replies: [
      'What are the signs of dehydration in an infant?',
      'In older adults with delirium, does early mobilization, compared with usual care, shorten its length?',
      'What is the normal resting heart rate range for a healthy adult?',
      'How does heparin work in the blood?',
    ],
    right: 1,
    why: 'A foreground question names a group, an action, a comparison and a result. The others ask for facts a reference book already holds.',
  },
  {
    ask: 'A question reads: “In children with asthma, does a written action plan, compared with verbal teaching only, lower emergency visits in a year?” What is the I?',
    replies: ['Children with asthma', 'Verbal teaching only', 'A written action plan', 'Emergency visits'],
    right: 2,
    why: 'The intervention is the action you would add: the written plan. Children with asthma are P, verbal teaching is C, and emergency visits are O.',
  },
  {
    ask: 'You want to know whether a new drug raises the risk of birth defects. Which design is the realistic way to study this?',
    replies: ['A randomized trial that assigns pregnant women to the drug', 'A cohort or case-control study of women who already took it', 'A qualitative interview study', 'A single case report'],
    right: 1,
    why: 'You cannot ethically assign people to a possibly harmful drug. Watching groups already exposed, in a cohort or case-control study, is how harm is studied.',
  },
  {
    ask: 'Your search for “falls” returns tens of thousands of articles. Which change narrows it most sensibly?',
    replies: ['Remove the search words', 'Join the synonyms with NOT', 'Add AND (rounding) and a date range', 'Search only for opinion articles'],
    right: 2,
    why: 'AND adds a second idea that every result must contain, and a date range trims it further. NOT and opinion articles risk throwing out the studies you need.',
  },
  {
    ask: 'A unit’s baseline median is 3.0 falls per 1,000 patient-days. After a change, the next seven weekly rates all fall below 3.0. What does this show?',
    replies: ['A shift, which is unlikely to be luck', 'Nothing, because one chart can never show a change', 'Luck, because the weekly rates are not all identical', 'A balancing measure'],
    right: 0,
    why: 'Six or more points in a row on one side of the median is a shift, which is unlikely to be chance. A balancing measure is a different thing: it watches for side effects.',
  },
  {
    ask: 'Which finding has the highest level of evidence on a common nursing scale?',
    replies: ['A well-known nurse’s opinion', 'A cohort study of 500 patients', 'A single randomized controlled trial', 'A systematic review of several randomized trials'],
    right: 3,
    why: 'A systematic review of randomized trials pools many trials and sits at the top. A single trial comes next, then cohort studies, with opinion at the base.',
  },
  {
    ask: 'A new guideline arrives and your nurse manager asks the unit to adopt it. Which is the best first step?',
    replies: [
      'Ask whether it fits the unit, form a team, and pilot it',
      'Announce it on Monday for all shifts',
      'Wait a year in case it changes',
      'Let each nurse decide whether to follow it',
    ],
    right: 0,
    why: 'Evidence has to fit the setting. A team, a small pilot and baseline measures show whether it works here before it spreads.',
  },
  {
    ask: 'A project’s early data shows every nurse now documents a reason for each catheter. What kind of measure is that?',
    replies: ['An outcome measure', 'A balancing measure', 'A risk factor', 'A process measure'],
    right: 3,
    why: 'A process measure counts whether the new routine is being done. It moves before the outcome does.',
  },
  {
    ask: 'A unit had 9 falls in 3,000 patient-days. What is its rate per 1,000 patient-days?',
    replies: ['9.0', '3.0', '0.3', '30'],
    right: 1,
    why: '9 ÷ 3,000 = 0.003. Multiply by 1,000 to get 3.0 falls per 1,000 patient-days.',
  },
  {
    ask: 'Eight weeks after a successful pilot ends, the new routine starts to fade. Which step would have protected it best?',
    replies: [
      'Asking the champion to remind staff more often',
      'Stopping the measurements',
      'Building it into the order set and orientation, with an owner and shared monthly results',
      'Taking down the chart so staff feel less watched',
    ],
    right: 2,
    why: 'A routine built into the system and fed by visible results survives staff turnover. Reminders and one champion do not.',
  },
];
