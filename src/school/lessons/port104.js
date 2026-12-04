// PORT 104 — Getting Around. Professor Thaís Vasconcelos, the Veranda Room, the
// Portuguese House (Manytongues, the Language Campus). The room speaks pt-BR.
// The fourth Portuguese class, in the Portuguese of Brazil: travel (bus and
// plane tickets, ida e volta, times on the 24-hour clock, a hotel room and its
// price); the body, the pharmacy and the doctor (estou com dor de…, dói,
// symptoms, allergies, an emergency); the real difference between ser and
// estar, with adjectives that agree, hair and eyes, and estar + the gerund;
// and the weather, the seasons (reversed south of the equator) and comparing
// with mais… do que. The stations: the demonstration table (0), the juice bar
// with Jussara (1), the ticket window with Seu Raimundo (2).
//
// Pronunciation lines ("say") follow PORT 101 to 103: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that starts
// a word, or rr, is written "h"; an l that ends a syllable is a w sound. Only
// whole numbers are typed in a problem (the answer box ignores commas). The
// medicine is words, not advice: no dose is taught, and the lesson says to ask a
// pharmacist or a doctor. The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about tickets, times, flights or a hotel room. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about the body, dor de or dor no, or the pharmacy. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about ser, estar or the adjectives. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about the weather, the seasons or comparing. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port104-1',
    title: 'Na rodoviária: bus tickets, flights and a hotel',
    minutes: 14,
    goals: [
      'Buy a bus ticket, one way or round trip, and ask about times',
      'Understand the words for an airport and a flight',
      'Book a hotel room and ask the price per night',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to PORT 104. Brazil is the size of a continent, so today you learn to get from one place to another and where to sleep.',
        board: {
          title: 'PORT 104 · Lesson 1: Na rodoviária',
          lines: [
            'Uma passagem para… — a ticket to…',
            'só ida · ida e volta — one way · round trip',
            'sai · chega — leaves · arrives',
            'o voo · o portão · a mala — flight · gate · suitcase',
            'um quarto · a diária — a room · the nightly rate',
          ],
        },
      },
      { say: 'Many Brazilians cross the country by bus. The bus station is a rodoviária, with a window for tickets and a board of departures. Flying is common, too.' },
      {
        say: 'At the window you say Uma passagem para and the place. Passagem is a ticket for a trip. Then the clerk asks if you come back.',
        board: {
          title: 'Comprando a passagem',
          lines: [
            'Uma passagem para Salvador, por favor.',
            'Só ida? — one way?',
            'Ida e volta? — round trip?',
            'Que horas sai o próximo ônibus?',
            'a plataforma · a poltrona — the platform · the seat',
          ],
        },
      },
      { phrase: { text: 'Uma passagem para Salvador, por favor.', say: 'OO-muh pah-SAH-zhayn PAH-ruh sow-vah-DOR poor fah-VOR', means: 'A ticket to Salvador, please.' } },
      { phrase: { text: 'Ida e volta, por favor.', say: 'EE-duh ee VAWW-tuh poor fah-VOR', means: 'Round trip, please.' } },
      { say: 'Long-distance buses come in classes. Convencional is the basic seat, executivo is roomier, and leito is a sleeper seat that reclines almost flat.' },
      { say: 'Ida is the going and volta is the return. Ida e volta is round trip, and só ida is one way. Só means only.' },
      { speak: { text: 'Que horas sai o próximo ônibus?', say: 'kee OH-rahs SY oo PRAW-see-moo OH-nee-boos', means: 'What time does the next bus leave?' } },
      {
        say: 'Sai is leaves, and chega is arrives. On a timetable the hours use the 24-hour clock, so 22h30 is half past ten at night.',
        board: {
          title: 'Sai · chega, em 24 horas',
          lines: [
            'O ônibus sai às 22h30 — at 10:30 p.m.',
            'Chega às 6h — arrives at 6 a.m.',
            '13h = uma da tarde · 18h = seis da tarde',
            'In talk: dez e meia da noite',
            'ao meio-dia = at noon (a + o = ao)',
          ],
        },
      },
      { phrase: { text: 'O ônibus sai às dez e meia da noite.', say: 'oo OH-nee-boos SY ahs DEHS ee MAY-uh dah NOY-chee', means: 'The bus leaves at ten thirty at night.' } },
      {
        check: {
          ask: 'The clerk says “Só ida?” and you want to come back, too. What do you answer?',
          replies: ['Ida e volta, por favor.', 'Só volta, por favor.', 'Sai às oito, por favor.'],
          right: 0,
          why: 'Ida e volta is round trip. Só ida is one way, and só volta would be a ticket only for the return.',
        },
      },
      {
        say: 'To say how you travel, use de plus the transport: vou de ônibus, vou de avião, vou de carro. On foot is the exception: vou a pé.',
        board: {
          title: 'Vou de…',
          lines: [
            'Vou de ônibus. — I go by bus.',
            'Vou de avião. · Vou de carro. · Vou de metrô.',
            'Vou a pé. — I walk.',
            'Vamos de trem. — We go by train.',
          ],
        },
      },
      {
        lab: {
          title: 'Buying a ticket at the window',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is behind the glass with his board of departures, and you are going to buy a real ticket.',
          steps: [
            { do: 'Greet him and say where you are going', see: 'You say “Boa tarde!” Seu Raimundo: “Boa tarde! Passagem para onde?” You tell him: Salvador.' },
            {
              do: 'Ask for your ticket',
              ask: 'How do you ask for one ticket to Salvador?',
              replies: ['Uma passagem de Salvador, por favor.', 'Uma passagem para Salvador, por favor.', 'Uma passagem fica Salvador.'],
              right: 1,
              why: 'Uma passagem para Salvador: a ticket to Salvador. De would mean from, and fica is for where a place is.',
            },
            {
              do: 'Answer his question',
              ask: 'He asks “Só ida ou ida e volta?” You are coming back. What do you say?',
              replies: ['Só ida, por favor.', 'Ida e volta, por favor.', 'Só volta, por favor.'],
              right: 1,
              why: 'Ida e volta is round trip. The other two are one way, and the return only.',
            },
            { do: 'Listen to the time', see: 'Seu Raimundo reads his board: “O ônibus sai às 22h30 e chega às 6h da manhã.” That means the bus leaves at 10:30 at night and arrives at six in the morning.' },
            {
              do: 'Check the departure',
              ask: 'When does the bus leave?',
              replies: ['At 6 in the morning', 'At 10:30 at night', 'At noon'],
              right: 1,
              why: 'Às 22h30 is 10:30 p.m., and the 6h on the board is the arrival. Remember the 24-hour clock.',
            },
            {
              do: 'Ask the price',
              ask: 'He says “Cento e oitenta reais, ida e volta.” How much is the ticket?',
              replies: ['R$ 118', 'R$ 810', 'R$ 180'],
              right: 2,
              why: 'Cento is 100 and oitenta is 80, joined by e: 180 reais. Ida e volta is the round trip.',
            },
          ],
          record: 'Write the whole conversation in Portuguese: where you go, round trip or not, the time and the price.',
          after: 'A seat by the window, a thermos of coffee and a long road. That is how half of Brazil travels.',
        },
      },
      {
        say: 'Now the airport. You will read these words on signs: o voo is the flight, o portão the gate, o embarque the boarding and a mala the suitcase.',
        board: {
          title: 'No aeroporto',
          lines: [
            'o voo — the flight · o aeroporto — the airport',
            'o portão de embarque — the boarding gate',
            'o cartão de embarque — the boarding pass',
            'a mala · o passaporte — suitcase · passport',
            'O voo está atrasado. — The flight is delayed.',
          ],
        },
      },
      { phrase: { text: 'Qual é o portão de embarque?', say: 'KWOW EH oo por-TOW (nasal) jee ayn-BAR-kee', means: 'Which is the boarding gate?' } },
      { say: 'Atrasado means late or delayed. Estar is a verb you will meet in lesson 3. For now treat está atrasado as a block you can use for any delay.' },
      {
        say: 'Hotels. A room is um quarto. A double bed is de casal, a single is de solteiro. The nightly price is a diária, and breakfast is café da manhã.',
        board: {
          title: 'No hotel',
          lines: [
            'Tenho uma reserva no nome de Silva.',
            'um quarto de casal · de solteiro — double · single',
            'Quanto é a diária? — the price per night',
            'O café da manhã está incluído? — breakfast included?',
            'a chave · o check-in · o check-out',
          ],
        },
      },
      { say: 'Two more hotel questions: Tem Wi-Fi? and A que horas é o café da manhã? A que horas always asks at what time.' },
      { phrase: { text: 'Tenho uma reserva no nome de Silva.', say: 'TEN-yoo OO-muh heh-ZEHR-vuh noo NOH-mee jee SEEW-vuh', means: 'I have a reservation under the name Silva.' } },
      { phrase: { text: 'Quanto é a diária?', say: 'KWAN-too EH ah jee-AH-ree-uh', means: 'How much is it per night?' } },
      { speak: { text: 'Eu queria um quarto de solteiro.', say: 'EH-oo keh-REE-uh oom KWAR-too jee sohw-TAY-roo', means: 'I would like a single room.' } },
      { speak: { text: 'Uma passagem para Salvador, por favor.', say: 'OO-muh pah-SAH-zhayn PAH-ruh sow-vah-DOR poor fah-VOR', means: 'A ticket to Salvador, please.' } },
      {
        solve: {
          title: 'The cost of a stay',
          prompt: 'A hotel room costs R$ 140 a night, a diária. You stay três noites (three nights). How many reais is the total? Type the number.',
          answer: 420,
          unit: 'reais',
          hints: [
            'Multiply the nightly rate by the number of nights.',
            '140 × 3.',
            '100 × 3 = 300 and 40 × 3 = 120; add them.',
          ],
          solution: '140 × 3 = 420. Quatrocentos e vinte reais for three nights.',
          after: 'Quatrocentos e vinte reais. Always ask whether breakfast is included.',
        },
      },
      { translate: { ask: 'Write in Portuguese: a round trip ticket', accept: ['uma passagem de ida e volta', 'uma passagem ida e volta', 'passagem de ida e volta', 'passagem ida e volta', 'ida e volta'], hint: 'uma passagem de … e …' } },
      { translate: { ask: 'Write in Portuguese: How much is it per night?', accept: ['Quanto é a diária?', 'quanto é a diária', 'quanto custa a diária', 'quanto é por noite', 'quanto custa por noite', 'qual é a diária', 'qual é o valor da diária', 'qual o valor da diária', 'quanto é a noite', 'quanto custa a noite'], hint: 'Quanto … a diária?' } },
      {
        listen: {
          text: 'O ônibus chega ao meio-dia.',
          ask: 'When does the bus arrive?',
          replies: ['At noon', 'At midnight', 'At eight'],
          right: 0,
          why: 'Meio-dia is noon. Meia-noite, which you learned in PORT 102, is midnight.',
        },
      },
      {
        check: {
          ask: 'At the hotel you want a room for two people sharing one big bed. What do you ask for?',
          replies: ['Um quarto de solteiro', 'Um quarto de casal', 'Um quarto de ida e volta'],
          right: 1,
          why: 'De casal is a room with a double bed. De solteiro is a single, and ida e volta belongs to tickets.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Write a short trip plan in Portuguese: where you go, how, when it leaves and what the hotel costs per night.',
          example: 'Vou de ônibus para Salvador. Sai às 22h30. Quero um quarto de casal. A diária é cento e quarenta reais.',
        },
      },
      { say: 'Ótimo. You can buy a ticket and get a room. Next time something less pleasant but just as useful: saying what hurts.' },
    ],
    recap: [
      'Uma passagem para Salvador, por favor. Then só ida or ida e volta.',
      'Sai is leaves and chega is arrives. Timetables use 24 hours: 22h30 is 10:30 at night.',
      'Vou de ônibus, de avião, de carro, but vou a pé. At the airport: o voo, o portão, a mala.',
      'At a hotel: um quarto de casal or de solteiro, quanto é a diária? and café da manhã.',
    ],
    words: [
      { term: 'a passagem', means: 'the ticket (for a trip)', say: 'ah pah-SAH-zhayn' },
      { term: 'só ida', means: 'one way', say: 'SOH EE-duh' },
      { term: 'ida e volta', means: 'round trip', say: 'EE-duh ee VAWW-tuh' },
      { term: 'a rodoviária', means: 'the bus station', say: 'ah hoh-doh-vee-AH-ree-uh' },
      { term: 'sai / chega', means: 'leaves / arrives', say: 'SY / SHEH-guh' },
      { term: 'o voo', means: 'the flight', say: 'oo VOH-oo' },
      { term: 'o portão', means: 'the gate', say: 'oo por-TOW (nasal)' },
      { term: 'a mala', means: 'the suitcase', say: 'ah MAH-luh' },
      { term: 'o quarto', means: 'the room', say: 'oo KWAR-too' },
      { term: 'de casal / de solteiro', means: 'double / single (a room)', say: 'jee kah-ZOW / jee sohw-TAY-roo' },
      { term: 'a diária', means: 'the nightly rate', say: 'ah jee-AH-ree-uh' },
      { term: 'a reserva', means: 'the reservation', say: 'ah heh-ZEHR-vuh' },
      { term: 'o café da manhã', means: 'breakfast', say: 'oo kah-FEH dah mah-NYUH (nasal)' },
      { term: 'a chave', means: 'the key', say: 'ah SHAH-vee' },
    ],
    homework: {
      deed: 'Find one real bus timetable and read it aloud in Portuguese',
      how: 'Open the website of a Brazilian bus company or ticket seller and pick a route, such as São Paulo to Rio de Janeiro. Write down when it leaves, when it arrives and the price in reais, then say it aloud: O ônibus sai às… e chega às… A passagem custa… reais.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port104-2',
    title: 'Estou com dor…: the body, the pharmacy, the doctor',
    minutes: 14,
    goals: [
      'Name the main parts of the body',
      'Say what hurts with estou com dor de… and dor no/na…',
      'Ask for help at a pharmacy and in an emergency',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today I hope you will not need any of this, but every traveler should know it. How to say what hurts and ask for help.',
        board: {
          title: 'PORT 104 · Lesson 2: Estou com dor…',
          lines: [
            'o corpo — the body',
            'Estou com dor de cabeça. — I have a headache.',
            'Estou com febre. · Estou com tosse.',
            'Na farmácia: Eu queria algo para…',
            'Emergência: 192',
          ],
        },
      },
      {
        say: 'Start with the body. Learn each word with its o or a, as you did with the family.',
        board: {
          title: 'O corpo',
          lines: [
            'a cabeça · a garganta · a barriga — head · throat · belly',
            'o dente · o ouvido · o olho — tooth · ear · eye',
            'o braço · a mão · a perna · o pé — arm · hand · leg · foot',
            'o peito · as costas · o joelho — chest · back · knee',
            'o estômago — the stomach',
          ],
        },
      },
      { phrase: { text: 'a cabeça, a garganta, a barriga', say: 'ah kah-BAY-suh, ah gar-GAN-tuh, ah bah-HEE-guh', means: 'the head, the throat, the belly' } },
      {
        say: 'To say what hurts, use estou com dor. Estar com plus a noun says I have. For some parts it is dor de, and for others dor no or dor na.',
        board: {
          title: 'Estou com dor…',
          lines: [
            'dor de cabeça · de garganta · de barriga',
            'dor de dente · de ouvido · de estômago',
            'dor no braço · no peito · no pé · no joelho',
            'dor na perna · na mão · nas costas',
            'Estou com dor de cabeça.',
          ],
        },
      },
      { say: 'Use dor de for six fixed ones: cabeça, garganta, barriga, dente, ouvido, estômago. For the rest use no, na, nos or nas, from PORT 103.' },
      { phrase: { text: 'Estou com dor de cabeça.', say: 'ees-TOH koh DOR jee kah-BAY-suh', means: 'I have a headache.' } },
      { phrase: { text: 'Estou com dor nas costas.', say: 'ees-TOH koh DOR nahs KAWS-tahs', means: 'My back hurts.' } },
      { speak: { text: 'Estou com dor de garganta.', say: 'ees-TOH koh DOR jee gar-GAN-tuh', means: 'I have a sore throat.' } },
      {
        check: {
          ask: 'Complete: “Estou com dor ___ perna.” (My leg hurts.)',
          replies: ['nos', 'na', 'no'],
          right: 1,
          why: 'Perna is feminine and singular, and it is not one of the dor de words, so dor na perna. No goes with a masculine word like pé, nos with os pés.',
        },
      },
      { say: 'Dor is pain, and it is feminine. Muita dor is a lot of pain, and uma dor forte is a strong pain. Estou com muita dor is a clear message.' },
      { say: 'There is a second way: the verb doer, to hurt. Meu braço dói means my arm hurts. For several things it is doem: minhas costas doem.' },
      {
        say: 'Estar com also gives you symptoms and needs. Estou com febre, fever. Estou com tosse, a cough. Estou com fome, sede or sono: hungry, thirsty, sleepy.',
        board: {
          title: 'Estou com…',
          lines: [
            'febre · tosse · gripe · enjoo — fever · cough · flu · nausea',
            'fome · sede · sono — hungry · thirsty · sleepy',
            'Meu braço dói. · Minhas costas doem.',
            'desde ontem — since yesterday',
            'há dois dias — for two days',
          ],
        },
      },
      { phrase: { text: 'Estou com febre desde ontem.', say: 'ees-TOH koh FEH-bree DAYZ-jee OHN-tayn', means: 'I have had a fever since yesterday.' } },
      { speak: { text: 'Meu braço dói.', say: 'MEH-oo BRAH-soo DOY', means: 'My arm hurts.' } },
      {
        say: 'The pharmacy is a farmácia. You can ask for something for a symptom: algo para dor de cabeça, or Tem remédio para tosse? O remédio is a medicine.',
        board: {
          title: 'Na farmácia',
          lines: [
            'Eu queria algo para dor de cabeça.',
            'Tem remédio para tosse?',
            'Preciso de receita? — do I need a prescription?',
            'Tenho alergia a penicilina.',
            'o comprimido — the tablet',
          ],
        },
      },
      { say: 'In Brazil many common medicines need no receita, but antibiotics do. A pharmacist can help, and for anything serious, see a doctor.' },
      { phrase: { text: 'Tem remédio para tosse?', say: 'TAYN heh-MEH-jyoo PAH-ruh TAW-see', means: 'Do you have medicine for a cough?' } },
      { phrase: { text: 'Tenho alergia a penicilina.', say: 'TEN-yoo ah-lehr-ZHEE-uh ah peh-nee-see-LEE-nuh', means: 'I am allergic to penicillin.' } },
      {
        lab: {
          title: 'At the pharmacy counter',
          at: 0,
          intro: 'Come over to the demonstration table. I have set it up like a pharmacy counter, and I will play the pharmacist. You are the customer.',
          steps: [
            {
              do: 'Tell her what is wrong',
              ask: 'You have a headache. What do you say?',
              replies: ['Estou com dor de cabeça.', 'Eu tenho dói de cabeça.', 'Estou com cabeça dor.'],
              right: 0,
              why: 'Estou com dor de cabeça is the fixed phrase. The other two scramble the verbs and the word order.',
            },
            { do: 'Listen to her question', see: 'The pharmacist asks: “Desde quando?” She wants to know since when. You answer: “Desde ontem.” Since yesterday.' },
            {
              do: 'Ask for medicine',
              ask: 'How do you ask for something for a headache?',
              replies: ['Eu queria algo para dor de cabeça.', 'Eu queria algo de dor de cabeça.', 'Eu quero cabeça para algo.'],
              right: 0,
              why: 'Algo para plus the problem: something for it. Queria is the polite way to ask, as at a juice bar.',
            },
            { do: 'Read the label she gives you', see: 'She points at the box: “Tome um comprimido a cada oito horas, com água.” A tablet every eight hours, with water. This is only an example: follow the label of your own medicine.' },
            {
              do: 'Check what it says',
              ask: 'How often is the tablet taken?',
              replies: ['Every eight hours', 'Eight times a day', 'Once, at eight'],
              right: 0,
              why: 'A cada oito horas is every eight hours. Tome um comprimido is take one tablet.',
            },
            { do: 'Mention your allergy', see: 'You say “Tenho alergia a penicilina.” She nods and checks the box: “Esse remédio não tem penicilina.” Always tell a pharmacist or doctor about an allergy.' },
          ],
          record: 'Write what you would say to a pharmacist about one symptom and one allergy, in Portuguese.',
          after: 'Estou com, desde, tenho alergia. Those few phrases are what a pharmacist needs to help you.',
        },
      },
      {
        say: 'And the doctor. Preciso de um médico, I need a doctor. A doctor will ask Onde dói? and you point and say Dói aqui. In an emergency, you shout Socorro!',
        board: {
          title: 'Doctor and emergency',
          lines: [
            'Preciso de um médico. · Preciso de ajuda!',
            'Onde dói? — Dói aqui. — where does it hurt? · here',
            'Socorro! · Chame uma ambulância!',
            'In Brazil: 192 = ambulance (SAMU)',
            '190 = police · 193 = fire department',
          ],
        },
      },
      { say: 'Brazil’s public health system is the SUS, and an emergency room is a pronto-socorro. Ask: Onde fica o pronto-socorro?' },
      { phrase: { text: 'Chame uma ambulância!', say: 'SHAH-mee OO-muh an-boo-LAN-syuh', means: 'Call an ambulance!' } },
      { speak: { text: 'Preciso de um médico.', say: 'preh-SEE-zoo jee oom MEH-jee-koo', means: 'I need a doctor.' } },
      { translate: { ask: 'Write in Portuguese: I have a headache.', accept: ['Estou com dor de cabeça.', 'estou com dor de cabeça', 'eu estou com dor de cabeça', 'estou com uma dor de cabeça', 'tô com dor de cabeça', 'tenho dor de cabeça', 'eu tenho dor de cabeça'], hint: 'Estou com … de cabeça.' } },
      { translate: { ask: 'Write in Portuguese: I need a doctor.', accept: ['Preciso de um médico.', 'preciso de um médico', 'eu preciso de um médico', 'preciso de médico', 'eu preciso de médico'], hint: 'Preciso … um médico.' } },
      {
        listen: {
          text: 'Estou com dor de ouvido.',
          ask: 'What is the problem?',
          replies: ['A toothache', 'A stomachache', 'An earache'],
          right: 2,
          why: 'Ouvido is the ear. Dente is the tooth and estômago is the stomach.',
        },
      },
      {
        check: {
          ask: 'A friend says “Minhas costas doem.” What is wrong?',
          replies: ['Her back hurts', 'Her head hurts', 'Her feet hurt'],
          right: 0,
          why: 'As costas is the back, and doem is hurt, in the plural because costas is plural. Pé is foot.',
        },
      },
      { pause: PAUSE_2 },
      {
        note: {
          prompt: 'Write a card for your trip in Portuguese: your allergies, any medicine you take, and the number 192.',
          example: 'Tenho alergia a penicilina. Tomo um remédio todo dia. Emergência: 192.',
        },
      },
      { say: 'Good. I hope you only ever use these words at the lesson. Next time we describe people and places, and learn the two verbs for to be.' },
    ],
    recap: [
      'Learn body words with o or a. Estou com dor de cabeça, garganta, barriga, dente, ouvido; dor no pé, dor na perna, dor nas costas.',
      'Meu braço dói, minhas costas doem. Estar com also gives febre, tosse, fome, sede, sono.',
      'At the pharmacy: Eu queria algo para…, Tem remédio para…? Tenho alergia a… Antibiotics need a receita.',
      'Preciso de um médico, Dói aqui, Socorro! In an emergency call 192 for an ambulance.',
    ],
    words: [
      { term: 'a cabeça', means: 'the head', say: 'ah kah-BAY-suh' },
      { term: 'a garganta', means: 'the throat', say: 'ah gar-GAN-tuh' },
      { term: 'a barriga', means: 'the belly', say: 'ah bah-HEE-guh' },
      { term: 'o dente', means: 'the tooth', say: 'oo DEN-chee' },
      { term: 'as costas', means: 'the back', say: 'ahs KAWS-tahs' },
      { term: 'estou com dor de', means: 'I have a pain in; I have a … ache', say: 'ees-TOH koh DOR jee' },
      { term: 'dói / doem', means: 'it hurts / they hurt', say: 'DOY / DAW-ayn' },
      { term: 'a febre', means: 'the fever', say: 'ah FEH-bree' },
      { term: 'a tosse', means: 'the cough', say: 'ah TAW-see' },
      { term: 'o remédio', means: 'the medicine', say: 'oo heh-MEH-jyoo' },
      { term: 'a receita', means: 'the prescription', say: 'ah heh-SAY-tuh' },
      { term: 'o médico', means: 'the doctor', say: 'oo MEH-jee-koo' },
      { term: 'a alergia', means: 'the allergy', say: 'ah ah-lehr-ZHEE-uh' },
      { term: 'socorro!', means: 'help!', say: 'soh-KOH-hoo' },
    ],
    homework: {
      deed: 'Make a travel health card in Portuguese',
      how: 'On a card or in your phone, write in Portuguese: your name, any allergy (Tenho alergia a…), any medicine you take, and the emergency number 192. Say each line aloud twice, then practice pointing and saying Dói aqui and Estou com dor de… for three body parts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port104-3',
    title: 'Ser ou estar? Describing people and places',
    minutes: 14,
    goals: [
      'Choose between ser and estar and say why',
      'Describe people and places with adjectives that agree',
      'Say what someone is doing right now with estar + gerund',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today we tackle the question every learner asks: ser or estar? English has one verb for both, and Portuguese has two.',
        board: {
          title: 'PORT 104 · Lesson 3: Ser ou estar?',
          lines: [
            'ser — what someone or something IS',
            'estar — how or where it is right now',
            'Adjectives agree: alto / alta, cansado / cansada',
            'estar + -ando, -endo, -indo: estou estudando',
          ],
        },
      },
      {
        say: 'You know ser from PORT 101: eu sou, você é, nós somos, eles são. Here is its partner, estar. Both are irregular, and you will need both every day.',
        board: {
          title: 'Ser e estar',
          lines: [
            'ser: eu sou · você é · nós somos · eles são',
            'estar: eu estou · você está',
            '       nós estamos · eles estão',
            'estou = ees-TOH · está = ees-TAH',
            'estamos = ees-TAH-moos · estão = ees-TOW (nasal)',
          ],
        },
      },
      { say: 'Here is the idea. Ser is for what something is: identity, traits that stay, where you are from, time, a profession. Estar is for how something is now.' },
      {
        say: 'Think of ser as the label and estar as the weather. Mood, health, a temporary condition, where someone is: all estar. The label rarely changes.',
        board: {
          title: 'Quando usar?',
          lines: [
            'SER: who, what, where from, when',
            '  Ela é professora. · Sou americano.',
            '  A festa é no sábado. · São duas horas.',
            'ESTAR: how, where right now',
            '  Ela está cansada. · Estou em casa.',
          ],
        },
      },
      { say: 'Time and events use ser: São duas horas, A festa é no sábado. And you answer Como você está? with estar: Estou bem, obrigado.' },
      { say: 'Places: a place that never moves uses ficar, as you know: o banco fica no centro. A person or thing that can move uses estar: o João está no banco.' },
      { phrase: { text: 'Ela é simpática.', say: 'EH-luh EH seem-PAH-chee-kuh', means: 'She is friendly (she is a friendly person).' } },
      { phrase: { text: 'Ela está cansada hoje.', say: 'EH-luh ees-TAH kan-SAH-duh OH-zhee', means: 'She is tired today.' } },
      {
        check: {
          ask: 'Which sentence says what Lucas’s job is?',
          replies: ['Lucas está médico.', 'Lucas é médico.', 'Lucas são médico.'],
          right: 1,
          why: 'A profession is what someone is, so ser: Lucas é médico. Estar would suggest a temporary state, and são is plural.',
        },
      },
      {
        say: 'Adjectives agree with the noun: o for masculine, a for feminine, s for plural. Some, ending in e or z, are the same for both genders.',
        board: {
          title: 'Adjetivos que concordam',
          lines: [
            'alto / alta · baixo / baixa — tall · short',
            'simpático / simpática · cansado / cansada',
            'bonito / bonita · pequeno / pequena',
            'grande · feliz · triste — same for both genders',
            'plural: altos, altas, grandes, felizes',
          ],
        },
      },
      {
        say: 'Here is the pair that shows it best. Como ela é? asks what she is like. Como ela está? asks how she is today. Same words, a different question.',
      },
      { phrase: { text: 'Como ela é?', say: 'KOH-moo EH-luh EH', means: 'What is she like?' } },
      { phrase: { text: 'Como ela está?', say: 'KOH-moo EH-luh ees-TAH', means: 'How is she?' } },
      { speak: { text: 'Como você está?', say: 'KOH-moo voh-SEH ees-TAH', means: 'How are you?' } },
      { say: 'Ser gives height: Ele é alto, Ela é baixa. Ter gives what someone has, such as age, hair and eyes: tem vinte anos, tem cabelo curto.' },
      {
        say: 'The adjective follows the noun and agrees with it: cabelo curto, olhos castanhos. Eyes are plural, so olhos verdes, olhos azuis.',
        board: {
          title: 'Como ele é?',
          lines: [
            'Ele é alto e tem cabelo curto.',
            'Ela tem cabelo comprido e olhos castanhos.',
            'cabelo preto · castanho · loiro · ruivo',
            'olhos verdes · azuis · castanhos',
            'Ela é baixa. · Meu irmão é simpático.',
          ],
        },
      },
      { speak: { text: 'Ela tem cabelo comprido e olhos castanhos.', say: 'EH-luh TAYN kah-BAY-loo kohm-PREE-doo ee AW-lyoos kahs-TAH-nyoos', means: 'She has long hair and brown eyes.' } },
      {
        say: 'One more use of estar: what is happening now. Add -ando, -endo or -indo. Brazil says estou estudando; Portugal says estou a estudar.',
        board: {
          title: 'Estar + gerúndio',
          lines: [
            'falar → falando · comer → comendo · abrir → abrindo',
            'Estou estudando português.',
            'Ela está comendo.',
            'Eles estão trabalhando.',
            'Onde você está? — Estou em casa.',
          ],
        },
      },
      { speak: { text: 'Estou estudando português.', say: 'ees-TOH ees-too-DAN-doo por-too-GAYSS', means: 'I am studying Portuguese.' } },
      {
        lab: {
          title: 'The juice bar: ser or estar?',
          at: 1,
          intro: 'Come over to the juice bar. Jussara is going to describe the juice, herself and the room, and you pick ser or estar every time.',
          steps: [
            { do: 'Take the glass she hands you', see: 'Jussara: “Como está o suco?” She asks how the juice is right now. The question is built on estar, because she wants today’s juice, not juice in general.' },
            {
              do: 'Answer: it is cold',
              ask: 'The juice is cold right now. How do you say it?',
              replies: ['O suco é gelado.', 'O suco está gelado.', 'O suco estão gelado.'],
              right: 1,
              why: 'Cold is how the juice is at this moment, so estar: está gelado. It will not be cold tomorrow.',
            },
            {
              do: 'Describe Jussara',
              ask: 'Jussara is a friendly person, always. Which sentence says that?',
              replies: ['Jussara é simpática.', 'Jussara está simpática.', 'Jussara são simpática.'],
              right: 0,
              why: 'A lasting trait is ser: é simpática. Está simpática would say she is being friendly today.',
            },
            {
              do: 'Describe her at the end of a long day',
              ask: 'Jussara yawns after hours at the blender. How is she?',
              replies: ['Ela é cansada.', 'Ela estão cansada.', 'Ela está cansada.'],
              right: 2,
              why: 'Being tired is a condition that passes, so estar: ela está cansada. Estão is plural, and ela é cansada would not say she is tired right now.',
            },
            { do: 'Look around the room', see: 'You say “A varanda é grande e bonita.” The room is big and beautiful, a trait of the place. Jussara adds: “E hoje está cheia!” Today it is full.' },
          ],
          record: 'Write one sentence with ser and one with estar about a place you know, in Portuguese.',
          after: 'Ser for what it is, estar for how it is today. Asking yourself that question will get you to the right verb almost every time.',
        },
      },
      { translate: { ask: 'Write in Portuguese: She is tired today.', accept: ['Ela está cansada hoje.', 'ela está cansada hoje', 'hoje ela está cansada'], hint: 'Ela … cansada hoje.' } },
      { translate: { ask: 'Write in Portuguese: He is tall.', accept: ['Ele é alto.', 'ele é alto', 'ele e alto'], hint: 'Ele … alto.' } },
      {
        listen: {
          text: 'Ele está estudando na biblioteca.',
          ask: 'What is he doing right now?',
          replies: ['Reading a book', 'Studying', 'Buying a ticket'],
          right: 1,
          why: 'Estudando is studying, and está plus -ando says he is doing it now. Biblioteca is the library.',
        },
      },
      {
        check: {
          ask: 'Complete: “Onde ___ a Ana? Ela ___ em casa.” (Where is Ana? She is at home.)',
          replies: ['é, é', 'está, é', 'é, está', 'está, está'],
          right: 3,
          why: 'Where someone is right now takes estar both times: onde está, ela está em casa. Ser would be for what she is.',
        },
      },
      { pause: PAUSE_3 },
      {
        explain: {
          ask: 'In your own words: how do you choose between ser and estar?',
          look: ['ser', 'estar', 'always', 'now', 'temporary'],
          model: 'Ser says what someone or something is: identity, job, origin, a lasting trait. Estar says how or where something is right now: a mood, a condition, a place, or an action in progress.',
        },
      },
      { say: 'Excelente. Every learner takes a while to feel this. You have the idea, and practice will do the rest. Next time the weather and comparing.' },
    ],
    recap: [
      'Ser is for what something is: identity, job, origin, lasting traits. Estar is for how or where it is right now.',
      'Eu sou, você é, nós somos, eles são. Eu estou, você está, nós estamos, eles estão.',
      'Adjectives agree: alto, alta, altos, altas. Como ela é? is what she is like, and Como ela está? is how she is today.',
      'Estar + -ando, -endo, -indo says what is happening now: estou estudando.',
    ],
    words: [
      { term: 'eu estou / você está', means: 'I am / you are (a state or a place)', say: 'EH-oo ees-TOH / voh-SEH ees-TAH' },
      { term: 'nós estamos / eles estão', means: 'we are / they are (state or place)', say: 'NAWSS ees-TAH-moos / EH-leess ees-TOW (nasal)' },
      { term: 'alto / alta', means: 'tall (m / f)', say: 'AHW-too / AHW-tuh' },
      { term: 'baixo / baixa', means: 'short (m / f)', say: 'BY-shoo / BY-shuh' },
      { term: 'simpático / simpática', means: 'friendly (m / f)', say: 'seem-PAH-chee-koo / seem-PAH-chee-kuh' },
      { term: 'cansado / cansada', means: 'tired (m / f)', say: 'kan-SAH-doo / kan-SAH-duh' },
      { term: 'feliz', means: 'happy', say: 'feh-LEESS' },
      { term: 'triste', means: 'sad', say: 'TREES-chee' },
      { term: 'bonito / bonita', means: 'pretty; nice (m / f)', say: 'boh-NEE-too / boh-NEE-tuh' },
      { term: 'grande / pequeno', means: 'big / small', say: 'GRAN-jee / peh-KAY-noo' },
      { term: 'o cabelo', means: 'the hair', say: 'oo kah-BAY-loo' },
      { term: 'os olhos', means: 'the eyes', say: 'oos AW-lyoos' },
      { term: 'como é? / como está?', means: 'what is it like? / how is it now?', say: 'KOH-moo EH / KOH-moo ees-TAH' },
      { term: 'estudando', means: 'studying (right now)', say: 'ees-too-DAN-doo' },
    ],
    homework: {
      deed: 'Describe three people in Portuguese with ser and estar',
      how: 'Choose three people, such as a friend, a relative and someone famous. For each write one sentence with ser (looks or personality), such as Minha mãe é alta e simpática, and one with estar (mood or what they are doing now), such as Ela está cansada or Ela está trabalhando. Say each aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port104-4',
    title: 'Weather, seasons and comparing: mais… do que',
    minutes: 14,
    goals: [
      'Talk about the weather and temperature in Celsius',
      'Name the seasons and say when they come in Brazil',
      'Compare things with mais… do que, menos… do que, melhor and pior',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Last lesson of the class, and a chance to use everything. Today: the weather, the seasons and how to compare one thing with another.',
        board: {
          title: 'PORT 104 · Lesson 4: O tempo',
          lines: [
            'Como está o tempo? — what’s the weather?',
            'Faz calor · Faz frio · Está chovendo',
            'a primavera · o verão · o outono · o inverno',
            'mais … do que — more … than',
          ],
        },
      },
      {
        say: 'Tempo means weather and time. Como está o tempo? is easy small talk. Some weather phrases use fazer and some use estar.',
        board: {
          title: 'O tempo',
          lines: [
            'Faz calor · Faz frio · Faz sol',
            'Está quente · Está frio',
            'Está chovendo · Chove muito',
            'Está nublado · Está ventando',
            'Faz trinta graus. — It is thirty degrees.',
          ],
        },
      },
      { phrase: { text: 'Hoje faz calor.', say: 'OH-zhee FAHS kah-LOR', means: 'It is hot today.' } },
      { phrase: { text: 'Está chovendo.', say: 'ees-TAH shoh-VEN-doo', means: 'It is raining.' } },
      { speak: { text: 'Como está o tempo hoje?', say: 'KOH-moo ees-TAH oo TEM-poo OH-zhee', means: 'What is the weather like today?' } },
      { phrase: { text: 'Faz trinta graus.', say: 'FAHS TREEN-tuh GROWSS', means: 'It is thirty degrees.' } },
      { speak: { text: 'Faz trinta graus.', say: 'FAHS TREEN-tuh GROWSS', means: 'It is thirty degrees.' } },
      { say: 'Brazil uses Celsius, so faz trinta graus is a hot day, not a freezing one. You will convert in a moment. Faz muito calor is very hot.' },
      {
        say: 'Now the seasons. Brazil is mostly south of the equator, so the seasons are reversed. When it is winter in the U.S., it is summer in Brazil.',
        board: {
          title: 'As estações',
          lines: [
            'a primavera · o verão · o outono · o inverno',
            'spring · summer · fall · winter',
            'Verão: dezembro a março, more or less',
            'Inverno: junho a setembro, more or less',
            'O Natal é no verão! — Christmas is in summer',
          ],
        },
      },
      { say: 'Brazil is huge. The Northeast is warm all year, the South is cool in winter and the Amazon is rainy. São Paulo’s summer is its rainy season.' },
      { phrase: { text: 'No verão faz muito calor.', say: 'noo veh-ROW (nasal) FAHZ MWEEN-too kah-LOR', means: 'In summer it is very hot.' } },
      {
        check: {
          ask: 'It is December in São Paulo. Which season is it?',
          replies: ['O inverno', 'O verão', 'O outono'],
          right: 1,
          why: 'São Paulo is south of the equator, so December is summer there: o verão.',
        },
      },
      {
        solve: {
          title: 'Celsius to Fahrenheit',
          prompt: 'A Brazilian weather report says “Faz 30 graus.” That is 30 degrees Celsius. How many degrees Fahrenheit is that? Use °F = °C × 9 ÷ 5 + 32.',
          answer: 86,
          unit: '°F',
          hints: [
            'First multiply 30 by 9, then divide by 5.',
            '30 × 9 ÷ 5 = 54. Now add 32.',
            '54 + 32.',
          ],
          solution: '30 × 9 = 270, and 270 ÷ 5 = 54. Then 54 + 32 = 86°F. Trinta graus is a hot summer day.',
          after: 'Eighty-six Fahrenheit. A handy check: 10°C is 50°F, 20°C is 68°F, 30°C is 86°F.',
        },
      },
      { say: 'Brazilians love a short cry about the weather: Que calor! Que frio! Está quente demais! Demais after an adjective means too: too hot.' },
      {
        say: 'Now comparing. For more than, put mais before the adjective and do que after it. For less than it is menos… do que.',
        board: {
          title: 'Comparando',
          lines: [
            'mais … do que — more … than',
            'menos … do que — less … than',
            'tão … quanto — as … as',
            'O verão é mais quente do que o inverno.',
            'O ônibus é mais barato do que o avião.',
          ],
        },
      },
      { phrase: { text: 'O verão é mais quente do que o inverno.', say: 'oo veh-ROW (nasal) EH MYSS KEN-chee doo kee oo een-VEHR-noo', means: 'Summer is hotter than winter.' } },
      { speak: { text: 'O ônibus é mais barato do que o avião.', say: 'oo OH-nee-boos EH MYSS bah-RAH-too doo kee oo ah-vee-OW (nasal)', means: 'The bus is cheaper than the plane.' } },
      { say: 'In speech Brazilians often drop the do: mais barato que. Both are right. The adjective agrees with the first noun, not the second.' },
      {
        say: 'A few adjectives are irregular. Bom becomes melhor and ruim becomes pior: never say mais bom. Maior and menor are bigger and smaller.',
        board: {
          title: 'Melhor, pior, maior, menor',
          lines: [
            'bom → melhor: O café é melhor do que o chá.',
            'ruim → pior: O tempo está pior hoje.',
            'grande → maior · pequeno → menor',
            'tão … quanto: Ela é tão alta quanto eu.',
            'o mais caro · o mais barato — the most expensive, the cheapest',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct for “The train is better than the bus”?',
          replies: ['O trem é mais bom do que o ônibus.', 'O trem é melhor do que o ônibus.', 'O trem está melhor o ônibus.'],
          right: 1,
          why: 'Bom has its own comparative: melhor. Mais bom is wrong, and do que is needed before the second thing.',
        },
      },
      { say: 'Tão… quanto means as… as: Ela é tão alta quanto eu, she is as tall as I am. For the most, put o or a before mais: o mais barato, the cheapest.' },
      { say: 'After a superlative use de: o mais barato de todos is the cheapest of all. Now let’s practice with a chart.' },
      {
        lab: {
          title: 'The weather chart',
          at: 0,
          intro: 'Come over to the demonstration table. I have laid out a chart of four cities on one pretend day. Read it with me, and compare them.',
          steps: [
            { do: 'Read the São Paulo tile', see: 'The tile shows a gray cloud and 22 degrees. “Em São Paulo está nublado e faz vinte e dois graus.” It is cloudy and 22 degrees.' },
            {
              do: 'Find the coldest city',
              ask: 'The chart shows Manaus 33°, Rio 30°, São Paulo 22° and Porto Alegre 12°. Which city is the coldest?',
              replies: ['Manaus', 'Rio de Janeiro', 'Porto Alegre'],
              right: 2,
              why: 'Doze graus is the lowest number: Porto Alegre. Manaus, at 33, is the hottest on this pretend day.',
            },
            {
              do: 'Compare Rio and São Paulo',
              ask: 'Rio has 30 degrees and São Paulo 22. Complete: “O Rio está mais ___ do que São Paulo.”',
              replies: ['frio', 'quente', 'nublado'],
              right: 1,
              why: 'Rio, with 30 degrees, is hotter than São Paulo, with 22: mais quente. Frio would mean colder.',
            },
            {
              do: 'Read the Manaus tile',
              ask: 'The Manaus tile has a heavy gray cloud and rain drops. What do you say?',
              replies: ['Está chovendo em Manaus.', 'Faz sol em Manaus.', 'Está ventando em Manaus.'],
              right: 0,
              why: 'Está chovendo is it is raining. Faz sol is sunny, and está ventando is windy.',
            },
            { do: 'Compare two cities out loud', see: 'You say “Porto Alegre é mais fria do que o Rio.” The Professor nods: “Isso! Fria, no feminino, como cidade.” City names usually take the feminine, but o Rio is masculine.' },
          ],
          record: 'Write the weather where you live today in Portuguese, plus one comparison with another city.',
          after: 'Weather is the first thing people talk about anywhere. Now you can join in.',
        },
      },
      { translate: { ask: 'Write in Portuguese: It is very hot today.', accept: ['Hoje faz muito calor.', 'hoje faz muito calor', 'faz muito calor hoje', 'hoje está muito quente', 'está muito quente hoje', 'hoje está fazendo muito calor', 'está fazendo muito calor hoje'], hint: 'Hoje faz … calor.' } },
      { translate: { ask: 'Write in Portuguese: The bus is cheaper than the plane.', accept: ['O ônibus é mais barato do que o avião.', 'o ônibus é mais barato do que o avião', 'o ônibus é mais barato que o avião', 'o ônibus é mais barato do que avião', 'o ônibus é mais barato que avião'], hint: 'O ônibus é … barato … o avião.' } },
      {
        listen: {
          text: 'Hoje está chovendo e faz frio.',
          ask: 'What is the weather like?',
          replies: ['Sunny and hot', 'Rainy and cold', 'Windy and warm'],
          right: 1,
          why: 'Está chovendo is it is raining and faz frio is it is cold: rainy and cold.',
        },
      },
      { pause: PAUSE_4 },
      {
        note: {
          prompt: 'Write about the weather and the season where you live in Portuguese, then compare it with Brazil using mais… do que.',
          example: 'Hoje faz frio e está nublado. É inverno. O inverno aqui é mais frio do que o inverno em São Paulo.',
        },
      },
      { say: 'Parabéns! You have finished PORT 104. You can travel, ask for help, describe people and places and talk about the weather. Até a próxima aula!' },
    ],
    recap: [
      'Como está o tempo? Faz calor, faz frio, faz sol; está chovendo, está nublado. Brazil uses Celsius: faz trinta graus.',
      'Most of Brazil is south of the equator, so the seasons are reversed: Christmas falls in summer.',
      'Mais… do que means more… than; menos… do que means less… than; tão… quanto means as… as.',
      'Bom becomes melhor and ruim becomes pior, never mais bom. Maior and menor mean bigger and smaller.',
    ],
    words: [
      { term: 'o tempo', means: 'the weather; the time', say: 'oo TEM-poo' },
      { term: 'faz calor / faz frio', means: 'it is hot / it is cold', say: 'FAHS kah-LOR / FAHS FREE-oo' },
      { term: 'está chovendo', means: 'it is raining', say: 'ees-TAH shoh-VEN-doo' },
      { term: 'está nublado', means: 'it is cloudy', say: 'ees-TAH noo-BLAH-doo' },
      { term: 'o grau', means: 'the degree', say: 'oo GROW' },
      { term: 'a primavera', means: 'spring', say: 'ah pree-mah-VEH-ruh' },
      { term: 'o verão', means: 'summer', say: 'oo veh-ROW (nasal)' },
      { term: 'o outono', means: 'fall; autumn', say: 'oo oh-TOH-noo' },
      { term: 'o inverno', means: 'winter', say: 'oo een-VEHR-noo' },
      { term: 'mais … do que', means: 'more … than', say: 'MYSS … doo kee' },
      { term: 'menos … do que', means: 'less … than', say: 'MAY-noos … doo kee' },
      { term: 'melhor / pior', means: 'better / worse', say: 'meh-LYOR / pee-OR' },
      { term: 'maior / menor', means: 'bigger / smaller', say: 'my-OR / meh-NOR' },
      { term: 'muito', means: 'very; a lot', say: 'MWEEN-too' },
    ],
    homework: {
      deed: 'Compare the weather in two Brazilian cities, in Portuguese',
      how: 'Look up today’s forecast for two Brazilian cities, such as São Paulo and Salvador, in a weather app or on a website. Write the weather in Portuguese for each, such as Em Salvador faz sol e faz 30 graus. Convert one temperature to °F, then write a comparison: Salvador é mais quente do que São Paulo.',
    },
  },
];

export const EXAM = [
  {
    ask: 'At the bus station you want to travel to Curitiba and come back. What do you ask the clerk for?',
    replies: ['Só ida para Curitiba, por favor.', 'Uma passagem de ida e volta para Curitiba, por favor.', 'Só volta de Curitiba, por favor.', 'Um quarto para Curitiba, por favor.'],
    right: 1,
    why: 'Ida e volta is round trip. Só ida is one way, só volta is only the return, and um quarto is a hotel room.',
  },
  {
    ask: 'A timetable says “O ônibus sai às 21h e chega às 5h.” What does it say?',
    replies: ['It leaves at 5 and arrives at 9 p.m.', 'It leaves at 9 a.m. and arrives at 5 p.m.', 'It leaves at 9 p.m. and arrives at 5 a.m.', 'It leaves at 12 and arrives at 5.'],
    right: 2,
    why: 'Sai is leaves and chega is arrives. 21h on the 24-hour clock is 9 p.m., and 5h is 5 a.m.',
  },
  {
    ask: 'The room costs R$ 150 a night and you stay four nights. How many reais is that?',
    replies: ['R$ 450', 'R$ 600', 'R$ 540', 'R$ 154'],
    right: 1,
    why: 'Multiply the diária by the nights: 150 × 4 = 600. Seiscentos reais.',
  },
  {
    ask: 'Which sentence correctly says your leg hurts?',
    replies: ['Estou com perna dor.', 'Estou com dor no perna.', 'Eu dói a perna.', 'Estou com dor na perna.'],
    right: 3,
    why: 'Perna is feminine, so dor na perna; no is for a masculine word like pé. Dor comes before the body part, and dói takes the part as its subject: minha perna dói.',
  },
  {
    ask: 'You need something for a cough. What do you say at the farmácia?',
    replies: ['Tem remédio para tosse?', 'Tem remédio de tosse cabeça?', 'Estou com remédio tosse.', 'Onde fica a tosse?'],
    right: 0,
    why: 'Tem remédio para… asks whether they have medicine for something. Tosse is cough.',
  },
  {
    ask: 'Which sentence uses the right verb: “Carla is a doctor”?',
    replies: ['Carla está médica.', 'Carla estão médica.', 'Carla é médica.', 'Carla são médica.'],
    right: 2,
    why: 'A profession is what someone is, so ser: Carla é médica. Estar is for conditions that pass.',
  },
  {
    ask: 'Your friend looks exhausted after a long day. Which is right?',
    replies: ['Ele é cansado.', 'Ele está cansado.', 'Ele são cansado.', 'Ele estão cansado.'],
    right: 1,
    why: 'Being tired is a passing state, so estar: ele está cansado. Ser would not say he is tired right now.',
  },
  {
    ask: 'Which sentence says that she is studying right now?',
    replies: ['Ela estuda sempre.', 'Ela é estudando.', 'Ela estão estudando.', 'Ela está estudando.'],
    right: 3,
    why: 'Estar plus a verb with -ando is right now: está estudando. Ser does not combine with -ando.',
  },
  {
    ask: 'It is Christmas Day in Rio de Janeiro. What is the season?',
    replies: ['O inverno', 'O outono', 'A primavera', 'O verão'],
    right: 3,
    why: 'Rio is south of the equator, so December is summer there: o verão. The seasons are reversed.',
  },
  {
    ask: 'Which sentence says the train is better than the bus?',
    replies: ['O trem é melhor do que o ônibus.', 'O trem é mais bom do que o ônibus.', 'O trem é mais melhor que o ônibus.', 'O trem está melhor o ônibus.'],
    right: 0,
    why: 'Bom has its own comparative, melhor, and do que introduces the second thing. Mais bom is wrong.',
  },
];
