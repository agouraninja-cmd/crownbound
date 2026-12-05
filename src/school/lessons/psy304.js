// PSY 304 — Counseling & Community Psychology. Professor Luz Echeverri, the
// Community Room in the Agora (stations: the demonstration table, the survey
// wall; Priyanka the graduate assistant). Listening skills and the helping
// relationship; the major approaches to therapy (CBT, person-centered,
// psychodynamic); ethics, boundaries and confidentiality (American codes, state
// law varies); and prevention and community mental health. An introduction to
// the skills, not training to be a therapist. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy304-1',
    title: 'Listening skills and the helping relationship',
    minutes: 13,
    goals: [
      'Name the conditions that make a helping relationship work',
      'Use open questions, reflections and summaries, and avoid common blockers',
      'Write a reflection of feeling and content that gives no advice',
    ],
    steps: [
      {
        say: 'Welcome back to the Community Room. Today is a skill, not a theory. Most of helping is listening, and listening can be learned.',
        board: {
          title: 'PSY 304 · Lesson 1: Listening and Helping',
          lines: [
            'What makes a helping relationship work',
            'Open questions, reflections, summaries',
            'The blockers: advice, reassurance, “why?”',
          ],
        },
      },
      { say: 'Think of the last time someone truly listened to you. They probably looked at you, did not rush, and did not try to fix it. Keep that feeling in mind.' },
      {
        say: 'Carl Rogers, a psychologist who studied what helps, named three qualities of a good helper.',
        board: {
          title: 'The helping relationship (Carl Rogers)',
          lines: [
            'Empathy: understanding the person’s world from inside',
            'Unconditional positive regard: respect without judging',
            'Genuineness: being real, not playing a role',
            'Research: the quality of the relationship predicts outcomes',
            'This bond is called the working alliance',
          ],
        },
      },
      { say: 'Empathy is not agreeing or pity. It is saying, accurately, what you understand the other person feels. Sympathy looks down. Empathy sits beside.' },
      {
        say: 'Your body listens first. Attending means showing, without words, that you are with them.',
        board: {
          title: 'Attending skills',
          lines: [
            'Face the person, relaxed posture, steady eye contact',
            'Culture varies: let the person set the comfort level',
            'Quiet voice, unhurried pace, phone away',
            'Silence: wait three breaths before you speak',
          ],
        },
      },
      { say: 'Now the words. Open questions start with what or how and invite a story. Closed questions get a yes or no and close the door.' },
      {
        say: 'Here are the core moves, with an example of each.',
        board: {
          title: 'Core listening moves',
          lines: [
            'Open question: “What has this been like for you?”',
            'Closed question: “Are you upset?” (yes or no)',
            'Reflection: “It sounds like you feel let down.”',
            'Summary: “So far you’ve told me three things…”',
            'Affirmation: “It took courage to say that.”',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says, “My boss just criticized my report.” Which reply is an open question?',
          replies: [
            'Did that make you mad?',
            'Was it a good report?',
            'What was that like for you?',
            'Did you talk to HR?',
          ],
          right: 2,
          why: 'It starts with “what” and invites a story. The others are closed (yes or no), and the last one jumps to a solution.',
        },
      },
      { say: 'The reflection is the heart. A simple one rephrases the content. A deeper one names the feeling under it: overwhelmed, let down, ashamed, hopeful.' },
      { say: 'Skip the blockers. They feel helpful to you and dismissive to them: early advice, quick reassurance, judging, interrogating, the silver lining.' },
      {
        say: 'Here they are, as people really say them.',
        board: {
          title: 'Common blockers',
          lines: [
            'Advice: “You should just…”',
            'Reassurance: “Don’t worry, it’ll be fine.”',
            'Judging: “That was a mistake.”',
            'Why-questions: “Why did you do that?” (sounds accusing)',
            'Silver lining: “At least you…”',
          ],
        },
      },
      {
        lab: {
          title: 'Priyanka plays the client',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka will be a client. You choose the best response to each thing she says.',
          steps: [
            {
              do: 'Hear client one',
              ask: '“My roommate never helps, and I just yelled at my sister. I feel like a terrible person.” Best response?',
              replies: [
                '“Don’t be so hard on yourself.”',
                '“It sounds like you’re overwhelmed, and you feel guilty about snapping.”',
                '“Why did you yell at your sister?”',
              ],
              right: 1,
              why: 'It reflects both the stress and the guilt, and invites more. The first reassures, the third asks “why,” which sounds like blame.',
            },
            {
              do: 'Hear client two',
              ask: '“I got the internship, but now I’m terrified I’ll fail.” Which response reflects the feeling?',
              replies: [
                '“You’re going to do great!”',
                '“Part of you is glad, and part of you is afraid you’ll fail.”',
                '“Which company is it?”',
              ],
              right: 1,
              why: 'It names both feelings at once. The first is reassurance; she has just said she doubts it, so it will not land.',
            },
            {
              do: 'Wait in silence',
              see: 'Priyanka goes quiet and looks at the floor. You count three slow breaths and say nothing. Then she says, “My dad lost his job last month.” The silence gave room for the real thing.',
            },
            {
              do: 'Hear client three',
              ask: '“Nobody listens to me.” Which response is best?',
              replies: [
                '“That’s not true. I’m listening.”',
                '“It sounds lonely not to feel heard. Tell me more.”',
                '“You should talk to people more.”',
              ],
              right: 1,
              why: 'It names the feeling (lonely) and invites more. The first argues with her, and the third gives advice before understanding.',
            },
          ],
          record: 'In your own words: why does a reflection often help more than advice?',
          after: 'Notice what you did not do: fix, argue or reassure. You made room, and that is the skill.',
        },
      },
      { say: 'Motivational interviewing uses these skills with people weighing a change. Its toolkit is OARS: open questions, affirmations, reflections, summaries.' },
      {
        check: {
          ask: 'A client says, “I know I should study more, but I just can’t make myself.” Which reply is a reflection?',
          replies: [
            'You should make a schedule.',
            'Why can’t you make yourself?',
            'Everyone struggles with studying.',
            'You want to study more, and something keeps getting in the way.',
          ],
          right: 3,
          why: 'It hands back both sides of what the client said without judging or fixing. It leaves her room to say what the obstacle is.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “Just look on the bright side.” Explain why that often does not help, and what you would try instead.',
          look: ['feelings', 'dismiss', 'reflect', 'listen', 'understood'],
          model: 'It can sound like the feeling is wrong, so the person feels dismissed. I would listen and reflect the feeling first. Once someone feels understood, they are more open to perspective.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a reflection',
          kind: 'write',
          prompt: 'A client says: “I’ve been so stressed. My roommate never does her share, and last night I snapped at my sister for no reason.” Write 1 to 3 sentences reflecting the feeling and what happened. No advice, reassurance or “why.”',
          starter: 'You should just talk to your roommate.',
          tests: [
            { name: 'Reflects with “sounds like,” “seems” or “you feel”', uses: 'sounds? like|seems|sense|you feel|you.re feeling|you are feeling', flags: 'i' },
            { name: 'Names a feeling', uses: 'overwhelm|stress|frustrat|let down|guilt|bad|tired|worn|upset|angry|exhaust', flags: 'i' },
            { name: 'Mentions the roommate or the sister (the content)', uses: 'roommate|sister', flags: 'i' },
            { name: 'No advice, reassurance or why-question', lacks: 'you should|you need to|you ought|don.t worry|be fine|at least|\\bwhy\\b', flags: 'i' },
            { name: '1 to 3 sentences', sentences: [1, 3] },
            { name: '12 to 55 words', words: [12, 55] },
          ],
          hints: [
            'Start with “It sounds like you’re feeling…” and name the stress and the guilt in your own words.',
            'Add the facts: the roommate not doing her share and snapping at the sister. Keep it to one or two sentences.',
          ],
          solution: 'It sounds like you’re worn out and frustrated that your roommate isn’t carrying her share, and you feel bad about snapping at your sister.',
          review: 'A good reflection names the feeling (worn out, frustrated, guilty) and the content (roommate, sister) in the listener’s own words, tentatively, and offers no fix.',
          after: 'That is a reflection of feeling and content in one sentence. With practice it becomes natural.',
        },
      },
      { say: 'Next time: the big families of therapy, and what each one asks about why people suffer.' },
    ],
    recap: [
      'A helping relationship rests on empathy, unconditional positive regard and genuineness. The bond itself predicts how well help works.',
      'Use open questions, reflections of feeling and content, affirmations and summaries. Let silence work.',
      'Avoid the blockers: early advice, quick reassurance, judging, “why” questions and the silver lining.',
    ],
    words: [
      { term: 'empathy', means: 'understanding another person’s feelings from their point of view and showing it' },
      { term: 'unconditional positive regard', means: 'respecting a person without judging or setting conditions' },
      { term: 'working alliance', means: 'the bond and shared goals between helper and client, which predicts results' },
      { term: 'open question', means: 'a question that invites a story rather than a yes or no' },
      { term: 'reflection', means: 'saying back the feeling and meaning of what a person told you' },
      { term: 'OARS', means: 'open questions, affirmations, reflections, summaries: the basic skills of motivational interviewing' },
    ],
    homework: {
      deed: 'Practice reflective listening with a friend for five minutes',
      how: 'Ask a friend to tell you about something mildly stressful (not a crisis). For five minutes use only open questions, reflections and summaries: no advice, no “why.” Afterward ask how it felt to be listened to, and write down what was hard for you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy304-2',
    title: 'Major approaches to therapy',
    minutes: 13,
    goals: [
      'Describe the cognitive-behavioral, person-centered and psychodynamic approaches',
      'Tell which approach a therapist’s statement is using',
      'Fill in a thought record to test an unhelpful thought',
    ],
    steps: [
      {
        say: 'There are hundreds of named therapies, but a few families cover most of the field. Today, three of them.',
        board: {
          title: 'Lesson 2: Major Approaches to Therapy',
          lines: [
            'Cognitive-behavioral therapy (CBT)',
            'Person-centered therapy',
            'Psychodynamic therapy',
            'What they share',
          ],
        },
      },
      {
        say: 'Each family starts from a different question about why people suffer. Here is the short version.',
        board: {
          title: 'Three families, three questions',
          lines: [
            'CBT: how do your thoughts and actions keep this going?',
            'Person-centered: how can I help you grow toward your goals?',
            'Psychodynamic: what old patterns repeat in your life now?',
            'Many clinicians blend them (integrative practice)',
          ],
        },
      },
      { say: 'CBT grew from Aaron Beck’s work on depression in the 1960s. Its idea: how you interpret events shapes how you feel and what you do.' },
      {
        say: 'Here is the CBT chain, with an everyday example.',
        board: {
          title: 'The CBT chain',
          lines: [
            'Situation: a friend doesn’t answer your text',
            'Thought: “She’s avoiding me. Nobody likes me.”',
            'Feeling: sad, anxious',
            'Behavior: you withdraw and stop texting',
            'Withdrawing seems to confirm the thought. The loop goes on.',
          ],
        },
      },
      { say: 'CBT is structured and active. Therapist and client set goals, test thoughts against evidence, run experiments and practice between sessions.' },
      {
        say: 'The classic tool is the thought record. It slows the chain down so you can step into it.',
        board: {
          title: 'Thought record: four lines',
          lines: [
            'Situation: what happened, in plain facts',
            'Thought: what went through your mind',
            'Feeling: name it, rate it from 0 to 100',
            'Balanced thought: what the evidence supports',
          ],
        },
      },
      {
        check: {
          ask: 'A client believes, “If I get one wrong answer in class, everyone will think I’m stupid.” Which therapist move is CBT?',
          replies: [
            'Asking about the client’s childhood',
            'Sitting quietly and reflecting the feeling',
            'Asking what happened the last time she gave a wrong answer, as evidence',
            'Telling her not to worry',
          ],
          right: 2,
          why: 'Testing a thought against real evidence is CBT’s signature move. Past experiences and reflection belong to other approaches, and “don’t worry” is only reassurance.',
        },
      },
      { say: 'Carl Rogers’s person-centered therapy trusts that people have a built-in drive to grow.' },
      { say: 'The therapist offers empathy, acceptance and honesty, and follows rather than directs.' },
      { say: 'Psychodynamic therapy grew from Freud, but today’s versions differ a lot.' },
      { say: 'It explores how early relationships and hidden patterns shape present feelings, in open talk.' },
      {
        say: 'Put the three side by side.',
        board: {
          title: 'Comparing the approaches',
          lines: [
            'CBT: structured, goals, homework, present problems',
            'Person-centered: client leads, empathy is the method',
            'Psychodynamic: open talk, patterns, the past in the present',
            'All three help on average; CBT is the most studied',
          ],
        },
      },
      {
        lab: {
          title: 'Two chairs and a third',
          at: 0,
          intro: 'Come to the demonstration table. Three therapists hear the same client. Work out who is using which approach.',
          steps: [
            {
              do: 'Read the client’s line',
              see: 'The client says: “I failed my first quiz. I’m obviously not smart enough to be here.” Three therapists, three answers.',
            },
            {
              do: 'Hear therapist A',
              ask: '“What evidence do you have that one quiz shows whether you belong here? What else has gone well?” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 0,
              why: 'Testing the thought against evidence is the CBT move. It looks for facts the thought skips.',
            },
            {
              do: 'Hear therapist B',
              ask: '“You’re really hurt, and you’re afraid you don’t belong. I’m here. Say more.” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 1,
              why: 'Warmth, reflection of feeling and following the client’s lead, with no direction, is the person-centered method.',
            },
            {
              do: 'Hear therapist C',
              ask: '“Does this fear of not being good enough remind you of other times in your life?” Which approach?',
              replies: ['CBT', 'Person-centered', 'Psychodynamic'],
              right: 2,
              why: 'Connecting a present feeling to older patterns is the psychodynamic way. It looks for the story behind the feeling.',
            },
          ],
          record: 'In your own words: which of the three would you want if you felt the way this client does, and why?',
          after: 'There is no single winner. Fit matters: the problem, the person and the relationship.',
        },
      },
      { say: 'What does the evidence say? Therapy works on average, better than no treatment.' },
      { say: 'The common factors matter a great deal: the alliance, empathy, hope and a shared plan.' },
      { say: 'Method matters most for specific problems: exposure for phobias, trauma-focused therapy for PTSD, DBT for intense emotions. Ask what is best studied.' },
      {
        check: {
          ask: 'A therapist mostly reflects feelings and lets the client choose each topic. Which approach is closest?',
          replies: ['Cognitive-behavioral', 'Person-centered', 'Psychodynamic', 'Behavioral activation'],
          right: 1,
          why: 'Following the client’s lead with empathy and acceptance is Rogers’s person-centered style. CBT is structured and directive by comparison.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why CBT asks a client to practice between sessions, and what a thought record does.',
          look: ['homework', 'practice', 'evidence', 'thought', 'balanced'],
          model: 'Change happens in daily life, not only in the office, so CBT gives practice between sessions. A thought record slows down a stressful moment so the client can write the thought, test it against evidence and find a more balanced one.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fill in a thought record',
          kind: 'write',
          prompt: 'A friend hasn’t answered your text for a day. Fill in a thought record. Start four lines with `Situation:`, `Thought:`, `Feeling:` and `Balanced thought:`.',
          starter: 'Situation: \nThought: \nFeeling: \nBalanced thought: ',
          tests: [
            { name: 'A Situation line', uses: '^\\s*Situation:[ \\t]*\\S', flags: 'im' },
            { name: 'A Thought line', uses: '^\\s*Thought:[ \\t]*\\S', flags: 'im' },
            { name: 'A Feeling line', uses: '^\\s*Feeling:[ \\t]*\\S', flags: 'im' },
            { name: 'A Balanced thought line', uses: '^\\s*Balanced thought:[ \\t]*\\S', flags: 'im' },
            { name: 'The balanced thought weighs other explanations', uses: 'Balanced thought:[^\\n]*(may|might|could|also|busy|evidence|other|before)', flags: 'i' },
            { name: '20 to 100 words', words: [20, 100] },
          ],
          hints: [
            'Situation is only the facts: no mind reading. Thought is what you told yourself. Feeling is a word, with a number if you like.',
            'For the balanced thought, ask: what else could explain it, and what does my past experience say?',
          ],
          solution: 'Situation: My friend hasn’t answered my text since yesterday morning.\nThought: She’s upset with me, or she doesn’t want to be friends.\nFeeling: Anxious and sad, 70 out of 100.\nBalanced thought: She may be busy or have her phone off, and she has answered within a day before. One quiet day is not proof of anything.',
          review: 'A good thought record keeps the situation to facts, states the automatic thought honestly, names the feeling, and ends with a balanced thought that weighs other explanations and evidence rather than just cheering up.',
          after: 'That four-line page is real CBT. Many people use it on their own with a worksheet.',
        },
      },
    ],
    recap: [
      'CBT links situation, thought, feeling and behavior, and tests thoughts against evidence. It is structured, with homework.',
      'Person-centered therapy relies on empathy, acceptance and honesty and follows the client. Psychodynamic therapy explores how old patterns show up now.',
      'All three help on average. The relationship matters a great deal, and some methods are best for specific problems.',
    ],
    words: [
      { term: 'CBT', means: 'cognitive-behavioral therapy: working on the links between thoughts, feelings and actions' },
      { term: 'automatic thought', means: 'a quick interpretation that pops into mind in a situation, often unexamined' },
      { term: 'thought record', means: 'a worksheet that tests an automatic thought against the evidence' },
      { term: 'person-centered therapy', means: 'Rogers’s approach: empathy, acceptance and honesty let the client grow' },
      { term: 'psychodynamic therapy', means: 'therapy that explores how early relationships and hidden patterns shape present feelings' },
      { term: 'common factors', means: 'what works across therapies: the relationship, empathy, hope and a shared plan' },
    ],
    homework: {
      deed: 'Complete a thought record for one real stressful moment',
      how: 'Pick a small stress from this week. On paper write Situation, Thought, Feeling (0 to 100) and Balanced thought. Then rate the feeling again. Note whether the number moved and which line was hardest to write.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy304-3',
    title: 'Ethics, boundaries and confidentiality',
    minutes: 13,
    goals: [
      'Name the core ethical principles and the point of informed consent',
      'Explain confidentiality and its main limits',
      'Handle boundary and confidentiality problems with a clear first step',
    ],
    steps: [
      {
        say: 'A helper has power. People tell us things they tell no one else, when they are most vulnerable. Ethics is how we deserve that trust.',
        board: {
          title: 'Lesson 3: Ethics, Boundaries, Confidentiality',
          lines: [
            'Ethical principles and informed consent',
            'Confidentiality, and where it ends',
            'Boundaries and dual relationships',
          ],
        },
      },
      {
        say: 'Psychologists follow the American Psychological Association’s ethics code. It rests on five principles.',
        board: {
          title: 'Five ethical principles (APA)',
          lines: [
            'Beneficence and nonmaleficence: do good, do no harm',
            'Fidelity and responsibility: keep your word',
            'Integrity: be honest',
            'Justice: fair access and fair treatment',
            'Respect for people’s rights and dignity, including privacy',
          ],
        },
      },
      { say: 'Counselors follow the American Counseling Association’s code, social workers the NASW’s. They share similar values, and state laws add rules.' },
      { say: 'Informed consent comes first. Before starting, the client hears what to expect, the risks and benefits, and fees.' },
      { say: 'They also hear how records are kept and the limits of confidentiality. Then they choose.' },
      { say: 'Confidentiality is the default: what you tell a helper stays with the helper. It belongs to the client, who can sign a release to share it.' },
      {
        say: 'But it has limits. The law and the codes name them, and they vary by state, so always check yours.',
        board: {
          title: 'Limits of confidentiality (check your state)',
          lines: [
            'Serious danger to self: for example, a plan to die',
            'Serious danger to others: duty to protect',
            'Abuse of a child; in many states elders or dependent adults',
            'A court order, or the client’s written consent',
            'Tell clients these limits at the very start',
          ],
        },
      },
      { say: 'Tarasoff v. Regents, a 1976 California case, said a therapist must take reasonable steps to protect a person a client seriously threatens.' },
      { say: 'States differ on how far that duty goes and which steps count. Learn your own state’s rule.' },
      { say: 'In every state some professionals must report suspected child abuse: teachers, doctors, counselors. You report a suspicion. You do not investigate.' },
      { say: 'Even then, share only the minimum, tell the client if safe, and consult a supervisor. Breaking confidentiality is a last resort, not a first move.' },
      {
        check: {
          ask: 'Which of these is NOT a standard limit on confidentiality?',
          replies: [
            'A client discloses abuse of a child',
            'A client has a plan to seriously harm another person',
            'A client describes an old argument with a parent that is over',
            'A court orders the records',
          ],
          right: 2,
          why: 'A past argument with no ongoing danger is just life. The exceptions involve danger, abuse, a court order or consent.',
        },
      },
      {
        lab: {
          title: 'The sealed envelopes',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four sealed envelopes, each a situation a counselor might face. Open them.',
          steps: [
            {
              do: 'Open envelope one',
              ask: 'A client says she cheated on a test last year and feels guilty. Do you break confidentiality?',
              replies: [
                'No: it is not a standard exception; you explore it with her',
                'Yes: report her to the school',
                'Yes: tell her parents',
              ],
              right: 0,
              why: 'Past dishonesty with no ongoing danger is not a standard exception. What she told you stays private unless she consents to share it.',
            },
            {
              do: 'Open envelope two',
              ask: 'A client says he has a plan to hurt his roommate tonight and has a weapon. What now?',
              replies: [
                'Keep quiet; he trusted you',
                'Act to protect: consult your supervisor and warn or notify as your state’s law requires',
                'Tell him to calm down and see him next week',
              ],
              right: 1,
              why: 'Serious danger to an identifiable person is the duty-to-protect exception. Act now, with supervision, and follow your state’s rules.',
            },
            {
              do: 'Open envelope three',
              ask: 'A 15-year-old client says her stepfather hits her. What is your duty?',
              replies: [
                'Promise secrecy; she trusts you',
                'Wait until she turns 18',
                'Report suspected abuse as the law requires, and tell her honestly that you must',
              ],
              right: 2,
              why: 'Suspected child abuse must be reported. Never promise secrecy you cannot keep, and be honest with her about what happens next.',
            },
            {
              do: 'Open envelope four',
              ask: 'A client says: “I’ll only tell you if you promise never to tell anyone.” What do you say?',
              replies: [
                'Promise: it builds trust',
                'Explain the limits first, then let her decide what to share',
                'Refuse to talk to her',
              ],
              right: 1,
              why: 'You cannot honestly promise absolute secrecy. Explaining the limits at the start lets her choose with open eyes.',
            },
          ],
          record: 'In your own words: why is it better to explain the limits of confidentiality at the start?',
          after: 'Notice the pattern: be honest early, break confidentiality as little as possible, and never face it alone.',
        },
      },
      { say: 'Now boundaries. They keep the relationship about the client. A dual relationship (friend, boss, business partner, lover) blurs that line.' },
      {
        say: 'Professional codes bar romance with clients, and most treat it as off limits for years after therapy ends. Read your own code.',
        board: {
          title: 'Keeping boundaries',
          lines: [
            'Keep sessions about the client, not you',
            'No business deals with clients; be careful with gifts',
            'Agreed times and places; start and end on time',
            'Careful with social media and friend requests',
            'Self-disclose only if it serves the client',
          ],
        },
      },
      { say: 'Other duties: stay within your competence, refer on when a case is beyond you, get supervision, and respect each person’s culture.' },
      {
        check: {
          ask: 'At a party a friend asks you, a counselor, “Is Dev one of your clients?” What is the right answer?',
          replies: [
            'Yes, but I’ll only say he’s a client',
            'I can’t say whether anyone is or isn’t a client',
            'Yes, if you promise not to repeat it',
            'No, even if that is untrue',
          ],
          right: 1,
          why: 'Even confirming that someone is a client breaches confidentiality. A calm, standard line protects everyone. Lying is also wrong.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why confidentiality matters in counseling and where it ends.',
          look: ['trust', 'honest', 'danger', 'abuse', 'court'],
          model: 'People will only speak honestly if they trust that it stays private. It ends only for serious danger to self or others, abuse of a child, a court order or the client’s consent, and clients should be told so at the start.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Explain confidentiality at the first session',
          kind: 'write',
          prompt: 'Write 3 to 6 sentences you would say at a first session to explain confidentiality and its limits in plain words. Do not promise total secrecy.',
          starter: 'Everything you say stays here, no matter what.',
          tests: [
            { name: 'Says it is confidential or private', uses: 'confidential|private', flags: 'i' },
            { name: 'Names danger to self or others', uses: 'hurt|harm|danger|safety|suicide', flags: 'i' },
            { name: 'Names child abuse reporting', uses: 'abuse|child', flags: 'i' },
            { name: 'Mentions the law or a court', uses: 'court|law|legally|required', flags: 'i' },
            { name: 'Does not promise total secrecy', lacks: 'no matter what|never tell|nobody will ever|absolutely private|everything (you say )?stays', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Open with the rule, that it is private, and then give the exceptions in plain words.',
            'Include: danger to yourself or someone else, abuse of a child, and a court order. Offer to answer questions.',
          ],
          solution: 'What you tell me here is private, and I will not share it without your permission. There are a few exceptions. If I believe you are in danger of hurting yourself or someone else, I may need to get help to keep people safe. If I learn that a child is being abused, the law requires me to report it. A court can also order records in rare cases. I will tell you first whenever I can, and you can ask me any question about this at any time.',
          review: 'A good script states the rule warmly, lists the standard exceptions in plain words (danger, child abuse, legal orders), does not overpromise, and invites questions.',
          after: 'That is informed consent in your own voice. Clients trust honesty at the start much more than a surprise later.',
        },
      },
    ],
    recap: [
      'Codes rest on beneficence and nonmaleficence, fidelity, integrity, justice and respect for dignity. Informed consent comes first.',
      'Confidentiality is the default. Limits: serious danger to self or others, child abuse, court orders and consent. State laws vary, so check yours.',
      'Keep boundaries. Avoid dual relationships and stay within your competence. Even confirming a client is a breach of confidentiality.',
    ],
    words: [
      { term: 'informed consent', means: 'a client’s agreement to help after hearing what to expect, the risks and benefits, and the limits of privacy' },
      { term: 'confidentiality', means: 'the duty to keep what a client says private, except in limited cases' },
      { term: 'duty to protect', means: 'the duty, from cases like Tarasoff, to act when a client seriously threatens an identifiable person' },
      { term: 'mandated reporter', means: 'a professional the law requires to report suspected child abuse' },
      { term: 'dual relationship', means: 'a second role with a client, such as friend, boss or partner, that blurs the helping relationship' },
      { term: 'scope of competence', means: 'the kinds of problems a helper is trained for; beyond it, refer on' },
    ],
    homework: {
      deed: 'Read a professional ethics code and mark three key lines',
      how: 'Open the APA, ACA or NASW code of ethics. Read the confidentiality section. Write down three limits to confidentiality and one rule about boundaries, in your own words. Note one place where it says to consult or refer.',
      link: 'https://www.apa.org/ethics/code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy304-4',
    title: 'Prevention and community mental health',
    minutes: 14,
    goals: [
      'Name the levels of prevention and give an example of each',
      'Use a need, goal, activity and measure to plan a small program',
      'Tell an output from an outcome',
    ],
    steps: [
      {
        say: 'So far we have helped one person at a time. Today we step back and ask what keeps a whole community well.',
        board: {
          title: 'Lesson 4: Prevention and Community',
          lines: [
            'Three levels of prevention',
            'Community psychology’s principles',
            'Planning a small program, and measuring it',
          ],
        },
      },
      { say: 'Community psychologists tell a story. People keep pulling swimmers out of a river.' },
      { say: 'At last someone walks upstream to see who is pushing them in. That walk is prevention.' },
      {
        say: 'Prevention comes in three levels, by when it acts.',
        board: {
          title: 'Three levels of prevention',
          lines: [
            'Primary: prevent it before it starts',
            'Secondary: find it early and act quickly',
            'Tertiary: lessen lasting harm and prevent relapse',
            'Example: belonging program / screening / treatment',
          ],
        },
      },
      { say: 'Another cut is by who is reached. Universal programs reach everyone.' },
      { say: 'Selective ones reach groups at higher risk, and indicated ones reach people already showing early signs.' },
      { say: 'The Community Mental Health Act of 1963 aimed to move care from big hospitals into communities.' },
      { say: 'Many hospitals closed, but not enough community services were built to replace them.' },
      {
        say: 'Community psychology looks at the setting, not only the person. Changing a place can help many people at once.',
        board: {
          title: 'Community principles',
          lines: [
            'Look at the setting: family, school, work, neighborhood',
            'Strengths first: what does the community already have?',
            'Empowerment: the people affected help design the program',
            'Prevention over crisis response',
            'Measure whether it works',
          ],
        },
      },
      {
        check: {
          ask: 'A high school teaches every student coping skills in health class, before any problems appear. What kind of prevention is that?',
          replies: [
            'Tertiary, because it follows a crisis',
            'Selective, because it targets a high-risk group',
            'Primary and universal: it reaches everyone before problems start',
            'Indicated, because students already show signs',
          ],
          right: 2,
          why: 'It reaches everyone (universal) before a problem begins (primary). Selective and indicated programs reach narrower groups, and tertiary comes after harm.',
        },
      },
      {
        lab: {
          title: 'Reading the survey wall',
          at: 1,
          intro: 'Come to the survey wall. A made-up campus survey is pinned up. Find the need before you plan anything.',
          steps: [
            {
              do: 'Read the survey',
              see: '400 randomly chosen students answered. 38% say they often feel lonely. 22% do not know where to find counseling. 9% have used it.',
            },
            {
              do: 'Look for a cheap fix',
              ask: 'Which finding points to a simple, low-cost fix?',
              replies: [
                'Many do not know where help is: a publicity and referral fix',
                'Students are lonely, so build a new building',
                'Only 9% used counseling, so close it',
              ],
              right: 0,
              why: 'Not knowing where help is can be fixed with clear signs, emails and referrals. It does not prove the services are bad.',
            },
            {
              do: 'Listen to the interviews',
              see: 'Priyanka: “We also interviewed first-years. They say dinner is the loneliest hour.” People closest to the problem know its shape, which a survey alone can miss.',
            },
            {
              do: 'Choose an activity',
              ask: 'Which activity best fits what the survey and interviews found?',
              replies: [
                'A weekly peer-led dinner group',
                'A one-time lecture on loneliness',
                'An ad campaign for a gym',
              ],
              right: 0,
              why: 'It meets the need at the time and place students named. A single lecture rarely changes how connected people feel.',
            },
            {
              do: 'Decide how to measure it',
              ask: 'How would you know the program worked?',
              replies: [
                'Count how much food was eaten',
                'Survey the same students on loneliness before and after',
                'Ask the organizers if they enjoyed it',
              ],
              right: 1,
              why: 'Measuring the same thing before and after shows change in what you cared about. Counting food or asking organizers measures effort, not result.',
            },
          ],
          record: 'In your own words: why start with a need instead of an idea for a program?',
          after: 'Need first, then activity, then measure. That sequence is the whole craft of a small program.',
        },
      },
      { say: 'Planning starts with a need, not an idea. Ask the people affected, look at local data, find the gap.' },
      { say: 'Then set a goal, choose activities and decide how you will measure success.' },
      {
        say: 'A logic model lays the plan out in a line.',
        board: {
          title: 'A simple logic model',
          lines: [
            'Need: the problem, for whom, shown by data',
            'Goal: what will change, and by when',
            'Activities: what you will actually do',
            'Outputs: what you count (people reached)',
            'Outcomes: what changed (less loneliness)',
          ],
        },
      },
      { say: 'Outputs are not outcomes. Fifty students at a workshop is an output. Feeling less alone a month later is an outcome. That is what counts.' },
      { say: 'Real examples: gatekeeper trainings that teach ordinary people to spot warning signs, peer support groups, school coping-skills classes.' },
      { say: 'Evidence varies from program to program, so each one should be evaluated.' },
      {
        solve: {
          title: 'How many reach follow-up?',
          prompt: 'A campus screens 2,000 students. 12% screen positive and are offered a follow-up call. 40% of those accept. How many students take the follow-up?',
          answer: 96,
          hints: [
            'First find how many screen positive: 12% of 2,000.',
            '12% of 2,000 is 240. Then take 40% of 240.',
          ],
          solution: '12% of 2,000 = 0.12 × 2,000 = 240 screen positive. 40% of 240 = 0.40 × 240 = 96 students take the follow-up.',
          after: '96 of 2,000. Notice how many each step loses. That is why programs track every stage, not only the first.',
        },
      },
      {
        check: {
          ask: 'A workshop reached 50 students. Is “50 attended” an outcome?',
          replies: [
            'Yes: 50 is a strong outcome',
            'No: it is an output; an outcome is a change in the students',
            'Yes, because they came on their own',
            'No: workshops never matter',
          ],
          right: 1,
          why: 'Attendance counts reach. An outcome is the change you hoped for, such as less loneliness or more students seeking help.',
        },
      },
      { note: { prompt: 'Name one prevention program you have seen at your school or town. What level is it, and what would you measure?', example: 'A peer tutoring group is primary. I would measure grades and belonging.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan a small prevention program',
          kind: 'write',
          prompt: 'Plan a small prevention program for your campus or town. Start four lines with `Need:`, `Level:`, `Activity:` and `Measure:`.',
          starter: 'Need: \nLevel: \nActivity: \nMeasure: ',
          tests: [
            { name: 'A Need line', uses: '^\\s*Need:[ \\t]*\\S', flags: 'im' },
            { name: 'A Level line naming primary, secondary or tertiary', uses: '^\\s*Level:[^\\n]*(primary|secondary|tertiary)', flags: 'im' },
            { name: 'An Activity line', uses: '^\\s*Activity:[ \\t]*\\S', flags: 'im' },
            { name: 'A Measure line with a way to count or compare', uses: '^\\s*Measure:[^\\n]*(survey|count|number|percent|%|attend|ask|rate|before|after)', flags: 'im' },
            { name: '35 to 150 words', words: [35, 150] },
          ],
          hints: [
            'Need: say who has what problem, and how you know. Level: primary, secondary or tertiary, and why.',
            'Activity should fit the need. Measure should compare before and after, or count something that shows a result.',
          ],
          solution: 'Need: Many first-year students say in our campus survey that they feel lonely and do not know where to get help.\nLevel: Primary and universal: it is open to every first-year student.\nActivity: Weekly dinner groups led by trained upper-class peers, with a short guide to campus counseling.\nMeasure: A short survey on loneliness at the start and after eight weeks, plus the number who attend.',
          review: 'A good plan starts from a need shown by data, names its prevention level, picks an activity that fits, and measures a change, not just attendance.',
          after: 'That page is a real grant outline in miniature. Programs start exactly this way.',
        },
      },
    ],
    recap: [
      'Primary prevention acts before a problem starts, secondary finds it early, tertiary lessens lasting harm. Reach: universal, selective, indicated.',
      'Community psychology looks at settings, builds on strengths, involves the people affected and prefers prevention over crisis response.',
      'Plan from need to goal, activity and measure. An output counts reach; an outcome shows change.',
    ],
    words: [
      { term: 'primary prevention', means: 'acting before a problem starts, to reduce risk and build strength' },
      { term: 'secondary prevention', means: 'finding a problem early, as with screening, so it can be treated quickly' },
      { term: 'tertiary prevention', means: 'lessening lasting harm and preventing relapse after a problem has occurred' },
      { term: 'empowerment', means: 'giving people a real say in the programs that affect them' },
      { term: 'logic model', means: 'a plan laid out as need, goal, activities, outputs and outcomes' },
      { term: 'outcome', means: 'the change a program was meant to bring, not just how many took part' },
    ],
    homework: {
      deed: 'List three mental health supports on your campus and find one gap',
      how: 'Look up three supports your school or town offers (the counseling center, a peer group, a crisis line). For each, write who it reaches and whether it is primary, secondary or tertiary. Name one gap you notice, and one question you would ask the people affected.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A friend says, “I’m so behind on everything.” Which reply is an open question?',
    replies: [
      'Are you overwhelmed?',
      'Have you made a to-do list?',
      'What has been the hardest part?',
      'Did you start too late?',
    ],
    right: 2,
    why: 'It starts with “what” and invites a story. The others are closed questions, or hint at advice or blame.',
  },
  {
    ask: 'A client says, “My brother never calls, and I’m tired of always being the one to reach out.” Which is the best reflection?',
    replies: [
      'It sounds like you feel unappreciated, and you wish he would reach out too.',
      'You should stop calling him.',
      'Why do you keep calling?',
      'At least you have a brother.',
    ],
    right: 0,
    why: 'It names the feeling and the content without advice, judgment or a silver lining. It leaves the next step to the client.',
  },
  {
    ask: 'Which set names the core qualities of a helper in Carl Rogers’s approach?',
    replies: [
      'Authority, advice and diagnosis',
      'Speed, humor and objectivity',
      'Distance, silence and neutrality',
      'Empathy, unconditional positive regard and genuineness',
    ],
    right: 3,
    why: 'Rogers named empathy, unconditional positive regard (respect without judging) and genuineness. Research finds the resulting relationship predicts outcomes.',
  },
  {
    ask: 'In a thought record, what does the “balanced thought” line add?',
    replies: [
      'A more cheerful thought with no regard for facts',
      'A view that weighs the evidence and other explanations',
      'A list of the therapist’s opinions',
      'A rating of how bad the day was',
    ],
    right: 1,
    why: 'The aim is a view the evidence supports, not forced optimism. It weighs other explanations and past experience.',
  },
  {
    ask: 'A therapist asks, “Does this fear remind you of other times in your life when you felt not good enough?” Which approach is that?',
    replies: ['Cognitive-behavioral', 'Person-centered', 'Psychodynamic', 'Motivational interviewing'],
    right: 2,
    why: 'Linking a present feeling to older patterns is the psychodynamic way. CBT would test the thought, and person-centered would reflect the feeling.',
  },
  {
    ask: 'What does the research say about different kinds of therapy?',
    replies: [
      'They help on average, and common factors like the relationship matter a great deal',
      'Only one kind works, so the rest are a waste',
      'Therapy helps no more than doing nothing',
      'The therapist’s method matters and the relationship does not',
    ],
    right: 0,
    why: 'Therapy helps on average. The alliance, empathy, hope and a shared plan matter across methods, though some methods suit specific problems best.',
  },
  {
    ask: 'A client tells her counselor she plans to seriously hurt a named coworker tomorrow. What is the counselor’s best step?',
    replies: [
      'Keep it private, because confidentiality is absolute',
      'Wait and see if she brings it up next week',
      'Tell the coworker’s boss at once, then no one else',
      'Act to protect: consult a supervisor and notify as the state’s law requires',
    ],
    right: 3,
    why: 'Serious danger to an identifiable person is a standard limit on confidentiality. Act promptly, with supervision, and follow the state’s rules.',
  },
  {
    ask: 'A client offers to hire the counselor to design his company’s website. What is the right response?',
    replies: [
      'Accept: it is just a small job',
      'Decline politely: a business relationship is a dual relationship that blurs the helping role',
      'Accept only if he pays in advance',
      'Accept, but keep it secret from the clinic',
    ],
    right: 1,
    why: 'A business deal with a client creates a dual relationship, which can compromise judgment and the client’s trust. A kind, clear refusal protects both.',
  },
  {
    ask: 'A college screens all first-years for depression so that those with symptoms can be offered help early. At which level of prevention is that?',
    replies: ['Primary', 'Tertiary', 'Secondary', 'None: screening is not prevention'],
    right: 2,
    why: 'Finding a problem early so it can be treated quickly is secondary prevention. Primary acts before it starts, and tertiary lessens lasting harm.',
  },
  {
    ask: 'A program says, “120 students came to our workshops, so it was a success.” What is the best reply?',
    replies: [
      'That is an output; we need to know what changed for the students',
      'That is an outcome, so the case is closed',
      'Attendance is meaningless and should be ignored',
      'Workshops cannot be measured',
    ],
    right: 0,
    why: 'Attendance counts reach, an output. An outcome would be a change, such as less loneliness or more help-seeking, measured before and after.',
  },
];
