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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'port104-5',
    title: 'Reading a departure board and a ticket',
    minutes: 13,
    goals: [
      'Read a departure board: destino, saída, plataforma and situação',
      'Say a time from the 24-hour clock and work out how long a trip takes',
      'Ask how long the trip takes, which platform and which seat',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Unit 2 is practice. You know tickets, times and hotels from Lesson 1. Today you read the real thing: a departure board and a ticket.',
        board: {
          title: 'PORT 104 · Lesson 5: A tabela de saídas',
          lines: [
            'destino · saída · plataforma · situação',
            'no horário · atrasado · cancelado · embarque',
            'Quanto tempo demora a viagem?',
            'a poltrona · a janela · o corredor',
            'Check: am or pm? À uma or às? Price × people?',
          ],
        },
      },
      { say: 'Every bus station has a board like this. It has no full sentences, only short words in columns, so reading it is a skill of its own.' },
      {
        say: 'Here is a board.',
        board: {
          title: 'Uma tabela de saídas',
          lines: [
            'SALVADOR · 21h00 · plataforma 4 · no horário',
            'RECIFE · 22h15 · plataforma 7 · atrasado',
            'BELO HORIZONTE · 23h40 · plataforma 2 · embarque',
            'CURITIBA · 06h10 · plataforma 5 · cancelado',
          ],
        },
      },
      { say: 'Read each row left to right: where, when, which platform, and the situação. That last word says if the bus is on time, late, boarding or canceled.' },
      { phrase: { text: 'O ônibus para Recife está atrasado.', say: 'oo OH-nee-boos PAH-ruh heh-SEE-fee ees-TAH ah-trah-ZAH-doo', means: 'The bus to Recife is late.' } },
      { say: 'Say the hour, then e, then the minutes.' },
      { say: 'The board says 23h40, so you say onze e quarenta da noite. Add da manhã, da tarde or da noite so nobody misses the half of the day.' },
      {
        say: 'Here are four times from the board, in words.',
        board: {
          title: 'Dizendo as horas',
          lines: [
            '21h00 — nove da noite',
            '22h15 — dez e quinze da noite',
            '06h10 — seis e dez da manhã',
            '15h40 — três e quarenta da tarde',
            'à uma da tarde — but às duas, às três, às quatro…',
          ],
        },
      },
      { say: 'Notice that one o’clock is the odd one: it is à uma, but from two o’clock on it is às duas, às três and so on.' },
      { speak: { text: 'O ônibus sai às seis e dez da manhã.', say: 'oo OH-nee-boos SY ahs SAYSS ee DEHSS dah mah-NYUH (nasal)', means: 'The bus leaves at ten past six in the morning.' } },
      {
        check: {
          ask: 'You read 23h40 on the board. How do you say it?',
          replies: ['Dez e quarenta da noite', 'Onze e quatorze da noite', 'Onze e quarenta da noite'],
          right: 2,
          why: '23h is eleven at night, so onze e quarenta da noite. Dez would be 22h, and quatorze is fourteen, not forty.',
        },
      },
      { say: 'Next, how long a trip takes.' },
      { say: 'Subtract the hours. The bus leaves at 21h and arrives at 5h the next morning. From 21h to midnight is three hours, then five more.' },
      {
        say: 'Three plus five is eight. So A viagem demora oito horas. Demorar is the verb for taking time, and it is how you ask the question, too.',
        board: {
          title: 'Quanto tempo demora?',
          lines: [
            'Sai às 21h, chega às 5h do dia seguinte.',
            '21h → 24h = 3 horas · 0h → 5h = 5 horas',
            'A viagem demora oito horas.',
            'Quanto tempo demora a viagem?',
            'demorar — to take (time)',
          ],
        },
      },
      { phrase: { text: 'Quanto tempo demora a viagem?', say: 'KWAN-too TEM-poo jeh-MOH-ruh ah vee-AH-zhayn (nasal)', means: 'How long does the trip take?' } },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'The bus to Salvador leaves at 21h and arrives at 5h the next morning. How many hours does the trip take? Type the number.',
          answer: 8,
          unit: 'hours',
          hints: [
            'Count from 21h to midnight, then from midnight to 5h.',
            '21h to 24h is 3 hours, and 0h to 5h is 5 hours.',
            '3 + 5 = 8.',
          ],
          solution: '21h to 24h is 3 hours. 0h to 5h is 5 hours. 3 + 5 = 8, so a viagem demora oito horas.',
          after: 'Oito horas. A viagem demora oito horas. Good, that is a night bus.',
        },
      },
      { say: 'Now the seat.' },
      { say: 'Your ticket shows a poltrona, the seat number, and a plataforma. Ask Tem poltrona na janela? for a window seat, or no corredor for the aisle.' },
      { phrase: { text: 'Tem poltrona na janela?', say: 'tayn pohl-TROH-nuh nuh zhah-NEH-luh', means: 'Is there a window seat?' } },
      { phrase: { text: 'Que horas sai o ônibus para Recife?', say: 'kee OH-rahs SY oo OH-nee-boos PAH-ruh heh-SEE-fee', means: 'What time does the bus to Recife leave?' } },
      { speak: { text: 'Quanto tempo demora a viagem?', say: 'KWAN-too TEM-poo jeh-MOH-ruh ah vee-AH-zhayn (nasal)', means: 'How long does the trip take?' } },
      { speak: { text: 'Qual é a plataforma?', say: 'KWOW EH ah plah-tah-FOR-muh', means: 'Which platform is it?' } },
      {
        say: 'Mistakes to catch before you pay.',
        board: {
          title: 'Three checks before you pay',
          lines: [
            'Is the time morning or night? 21h is night.',
            'À uma, but às duas, às três…',
            'Date, platform and name match my ticket?',
            'Price × trips × people = total',
          ],
        },
      },
      { say: 'Reading 21h as nine in the morning, saying às uma for one o’clock, and a total that forgets the return or the other passengers.' },
      {
        check: {
          ask: 'The bus leaves at one in the afternoon. Which sentence is right?',
          replies: ['O ônibus sai à uma da tarde.', 'O ônibus sai às uma da tarde.', 'O ônibus sai ao uma da tarde.'],
          right: 0,
          why: 'One o’clock is singular, so à uma. From two o’clock on it is plural: às duas, às três, às quatro.',
        },
      },
      {
        solve: {
          title: 'The total for three',
          prompt: 'A round trip costs R$ 95 each way, ida e volta. Three friends travel together. How many reais is the total for all three? Type the number.',
          answer: 570,
          unit: 'reais',
          hints: [
            'Each friend pays for two ways: the going and the return.',
            '95 × 2 = 190 for one friend.',
            '190 × 3 = 570.',
          ],
          solution: '95 × 2 = 190 for one person. 190 × 3 = 570. Quinhentos e setenta reais.',
          after: 'Quinhentos e setenta reais. Always count the return and every passenger.',
        },
      },
      {
        lab: {
          title: 'Reading the board with Seu Raimundo',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo has today’s board behind him, and he wants to see if you can read it.',
          steps: [
            { do: 'Look at the board', see: 'Four rows: Salvador 21h00 on platform 4, Recife 22h15 on platform 7, Belo Horizonte 23h40 boarding, and Curitiba 06h10 marked cancelado.' },
            {
              do: 'Find the late bus',
              ask: 'Which bus is atrasado?',
              replies: ['Salvador', 'Curitiba', 'Recife'],
              right: 2,
              why: 'Recife’s situação says atrasado, late. Salvador is no horário, on time, and Curitiba is canceled.',
            },
            {
              do: 'Read the last row',
              ask: 'The Curitiba row says cancelado. What does that mean?',
              replies: ['It is boarding now', 'It is canceled', 'It is on time'],
              right: 1,
              why: 'Cancelado is canceled. Embarque is the word for boarding.',
            },
            { do: 'Ask for the platform', see: 'You say “Qual é a plataforma para Salvador?” Seu Raimundo answers “Plataforma quatro. O embarque é às vinte e uma horas.”' },
            {
              do: 'Say the time of Recife’s bus',
              ask: 'How do you say 22h15?',
              replies: ['Dez e quinze da noite', 'Dez e meia da noite', 'Dez e quarenta da noite'],
              right: 0,
              why: '22h is ten at night and 15 is quinze: dez e quinze da noite. Meia is thirty, and quarenta is forty.',
            },
          ],
          record: 'Write the Recife row of the board as a full sentence in Portuguese: when it leaves, from which platform and the situação.',
          after: 'Quatro colunas, uma viagem. That is all a board is.',
        },
      },
      { translate: { ask: 'Write in Portuguese: The bus leaves at ten past six.', accept: ['O ônibus sai às seis e dez.', 'O ônibus sai às seis e dez da manhã.', 'O ônibus sai às 6h10.', 'Sai às seis e dez.'], hint: 'O ônibus sai às … e …' } },
      { translate: { ask: 'Write in Portuguese: How long does the trip take?', accept: ['Quanto tempo demora a viagem?', 'Quanto tempo dura a viagem?', 'Quanto tempo leva a viagem?', 'Quanto tempo demora?'], hint: 'Quanto … demora …?' } },
      {
        listen: {
          text: 'O ônibus para Curitiba está cancelado.',
          ask: 'What is the problem?',
          replies: ['The bus is full', 'The bus is late', 'The bus is canceled'],
          right: 2,
          why: 'Cancelado is canceled. Atrasado would be late, and the speaker never says the bus is full.',
        },
      },
      { pause: 'Perguntas? Ask me about the board, the 24-hour clock or tickets. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own board of three trips from your week in Portuguese: where, the time in 24 hours, the place, and the situação.',
          example: 'ACADEMIA · 18h00 · a pé · no horário',
        },
      },
      { say: 'Boa. You can read a board and say the time. Next, we practice the body and the pharmacy until it is automatic.' },
    ],
    recap: [
      'A board has columns: destino, saída, plataforma, situação. Learn no horário, atrasado, cancelado and embarque.',
      'Say a 24-hour time as the hour, e, the minutes, and da manhã, da tarde or da noite. À uma, but às duas, às três.',
      'A viagem demora oito horas. Ask Quanto tempo demora a viagem? Subtract the hours across midnight.',
      'Before you pay: check morning or night, the date and platform, and price × trips × people.',
    ],
    words: [
      { term: 'a tabela de saídas', means: 'the departure board', say: 'ah tah-BEH-luh jee sah-EE-dahs' },
      { term: 'o destino', means: 'the destination', say: 'oo dehs-CHEE-noo' },
      { term: 'a plataforma', means: 'the platform', say: 'ah plah-tah-FOR-muh' },
      { term: 'no horário', means: 'on time', say: 'noo oh-RAH-ree-oo' },
      { term: 'atrasado', means: 'late; delayed', say: 'ah-trah-ZAH-doo' },
      { term: 'cancelado', means: 'canceled', say: 'kan-seh-LAH-doo' },
      { term: 'o embarque', means: 'boarding', say: 'oo ayn-BAR-kee' },
      { term: 'demorar', means: 'to take (time)', say: 'jeh-moh-RAR' },
      { term: 'a poltrona', means: 'the seat (on a bus)', say: 'ah pohl-TROH-nuh' },
      { term: 'a janela / o corredor', means: 'the window / the aisle', say: 'ah zhah-NEH-luh / oo koh-heh-DOR' },
    ],
    homework: {
      deed: 'Write your own week’s trips as a departure board in Portuguese',
      how: '1. On paper or in a note, make four columns: destino, saída, local, situação. 2. List four real trips from your week, such as school, work or the gym, with the time in 24 hours. 3. Write each time in words under the board, like seis e dez da manhã. 4. Take a photo of it, or keep the file, to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'port104-6',
    title: 'Dor de or dor no? Drills and the pharmacy shelf',
    minutes: 14,
    goals: [
      'Choose dor de, no, na, nos or nas without stopping to think',
      'Say how long it has hurt with desde and há',
      'Read the key words on a medicine box and ask a pharmacist',
    ],
    steps: [
      {
        say: 'Oi! Practice day for the body. You learned Estou com dor… in Lesson 2. Now we make it automatic, because when you feel sick you do not want to think.',
        board: {
          title: 'PORT 104 · Lesson 6: Dor de or dor no?',
          lines: [
            'Six fixed: de cabeça, garganta, barriga…',
            '…dente, ouvido, estômago',
            'The rest: no, na, nos, nas',
            'desde ontem · há dois dias',
            'a bula · a validade · a receita',
          ],
        },
      },
      { say: 'The six fixed ones are dor de cabeça, de garganta, de barriga, de dente, de ouvido and de estômago. Say each as one block, not as dor plus a word.' },
      { phrase: { text: 'Estou com dor de dente.', say: 'ees-TOH koh DOR jee DEN-chee', means: 'I have a toothache.' } },
      {
        say: 'Everything else uses no, na, nos or nas, which is em plus o, a, os or as. You pick by the body part: o braço gives no braço, a perna gives na perna.',
        board: {
          title: 'The rest: no, na, nos, nas',
          lines: [
            'o braço → dor no braço · o pé → dor no pé',
            'a perna → dor na perna · a mão → dor na mão',
            'as costas → dor nas costas',
            'os olhos → dor nos olhos',
            'Gender trap: a mão is feminine → minha mão',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Estou com dor ___ mão.” (My hand hurts.)',
          replies: ['no', 'de', 'na'],
          right: 2,
          why: 'Mão ends in -o but it is feminine: a mão. So dor na mão and minha mão. It is not one of the six fixed dor de words.',
        },
      },
      { phrase: { text: 'Minha mão dói.', say: 'MEE-nyuh MOW (nasal) DOY', means: 'My hand hurts.' } },
      { say: 'Now the verb doer. It agrees with the thing that hurts. One thing: meu pé dói, minha cabeça dói. Two or more: meus pés doem, minhas costas doem.' },
      { speak: { text: 'Meus pés doem.', say: 'MEH-oos PEHSS DOH-ayn (nasal)', means: 'My feet hurt.' } },
      {
        check: {
          ask: 'Complete: “Minhas costas ___.” (My back hurts.)',
          replies: ['dói', 'doem', 'estão dor'],
          right: 1,
          why: 'Costas is plural in Portuguese, so the verb is plural: doem. Dói goes with one thing, and estão dor is not a sentence.',
        },
      },
      {
        say: 'How long has it hurt? Two small words. Desde plus a starting point: desde ontem, desde segunda. Há plus a length of time: há dois dias, há uma hora.',
        board: {
          title: 'Desde or há?',
          lines: [
            'Estou com tosse desde segunda. — since Monday',
            'Estou com tosse há três dias. — for three days',
            'desde + a starting point (ontem, segunda, as 8h)',
            'há + a length of time (dois dias, uma hora)',
            'Hoje é quinta → desde segunda = há três dias',
          ],
        },
      },
      { phrase: { text: 'Estou com tosse há três dias.', say: 'ees-TOH koh TAW-see AH TRAYSS JEE-ahs', means: 'I have had a cough for three days.' } },
      {
        solve: {
          title: 'Since Monday: how many days?',
          prompt: 'Today is Thursday. Your fever began on Monday. For how many days have you had it, in the sense of há ___ dias? Type the number.',
          answer: 3,
          unit: 'days',
          hints: [
            'Count the days from Monday up to Thursday.',
            'Monday to Tuesday is 1, to Wednesday is 2.',
            'To Thursday is 3.',
          ],
          solution: 'Monday to Thursday is three days: Estou com febre há três dias, which is the same as desde segunda.',
          after: 'Há três dias, desde segunda. Same fact, two ways.',
        },
      },
      {
        say: 'Now the pharmacy shelf.',
        board: {
          title: 'Na caixa do remédio',
          lines: [
            'a validade — the expiry date',
            'a bula — the leaflet inside the box',
            'Venda sob prescrição médica — only with a prescription',
            'o genérico — the generic version',
            'Pergunte ao farmacêutico — ask the pharmacist',
          ],
        },
      },
      { say: 'A medicine box in Brazil carries words you can read. A validade is the expiry date, a bula is the leaflet inside, and genérico is the generic version.' },
      { say: 'Ask directly. Tem genérico? asks for the generic one, and Qual é a validade? asks the expiry date. Both are fair questions, and nobody minds.' },
      { phrase: { text: 'Qual é a validade?', say: 'KWOW EH ah vah-lee-DAH-jee', means: 'What is the expiry date?' } },
      { say: 'This class gives you words, not doses.' },
      { say: 'Never decide how much to take from a box you half understand. Read the bula, and ask the farmacêutico or a doctor.' },
      {
        check: {
          ask: 'A box says “Venda sob prescrição médica.” What does that mean?',
          replies: ['Free for travelers', 'Expires next month', 'Sold only with a doctor’s prescription'],
          right: 2,
          why: 'Prescrição médica is a doctor’s prescription. Venda sob prescrição means it is sold only with one, so you need a receita.',
        },
      },
      {
        lab: {
          title: 'A pharmacy counter',
          at: 0,
          intro: 'Come over to the demonstration table. It is set up as a pharmacy counter with three medicine boxes, and you are the customer.',
          steps: [
            { do: 'Read the labels on the boxes', see: 'One box shows validade 03/2028. One has a bula tucked inside. One is stamped Venda sob prescrição médica.' },
            {
              do: 'Ask for help with a headache',
              ask: 'You want something for a headache, with no prescription. What do you ask the pharmacist?',
              replies: ['Eu queria algo para dor de cabeça.', 'Eu queria uma receita para cabeça.', 'Eu estou com dor cabeça.'],
              right: 0,
              why: 'Eu queria algo para dor de cabeça is a polite request. The other two mix up receita, the prescription, and leave out the de.',
            },
            { do: 'Say how long it has hurt', see: 'You say “Estou com dor de cabeça desde ontem.” The pharmacist says “Leia a bula e, se continuar, procure um médico.”' },
            {
              do: 'Check the box in your hand',
              ask: 'The label says validade 03/2028. What does it tell you?',
              replies: ['When it expires', 'How much it costs', 'Who made it'],
              right: 0,
              why: 'A validade is the expiry date. Check it before you buy.',
            },
          ],
          record: 'In your own words in Portuguese: what you asked, how long you have been in pain, and what the pharmacist told you to do if it continues.',
          after: 'Words for the shelf, and a doctor for anything serious. That is a sensible traveler.',
        },
      },
      { say: 'Say it in one breath: what you want, where it hurts, how long. Eu queria algo para dor de garganta, desde ontem. A pharmacist can work with that.' },
      { speak: { text: 'Eu queria algo para dor de cabeça.', say: 'EH-oo keh-REE-uh AHW-goo PAH-ruh DOR jee kah-BAY-suh', means: 'I would like something for a headache.' } },
      { speak: { text: 'Minha cabeça dói há dois dias.', say: 'MEE-nyuh kah-BAY-suh DOY AH DOYSS JEE-ahs', means: 'My head has hurt for two days.' } },
      { translate: { ask: 'Write in Portuguese: My back has hurt since yesterday.', accept: ['Minhas costas doem desde ontem.', 'Estou com dor nas costas desde ontem.', 'Minhas costas estão doendo desde ontem.'], hint: 'Estou com dor … desde ontem.' } },
      { translate: { ask: 'Write in Portuguese: I have had a headache for two days.', accept: ['Estou com dor de cabeça há dois dias.', 'Estou com dor de cabeça faz dois dias.', 'Minha cabeça dói há dois dias.'], hint: 'Estou com dor de … há …' } },
      {
        listen: {
          text: 'Minha garganta dói desde segunda.',
          ask: 'What does the speaker say?',
          replies: ['My head has hurt for two days', 'My throat has hurt since Monday', 'My back hurts today'],
          right: 1,
          why: 'Garganta is the throat, dói is hurts and desde segunda is since Monday.',
        },
      },
      { pause: 'Perguntas? Ask me about dor de or dor no, doer, desde and há, or a medicine box. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: how do you choose between dor de, dor no and dor na?',
          look: ['six', 'de', 'no', 'na', 'gender', 'costas'],
          model: 'Six body parts take de: cabeça, garganta, barriga, dente, ouvido and estômago. For the rest, use no with a masculine one and na with a feminine one, and nos or nas for plurals. Remember that mão is feminine.',
        },
      },
      { say: 'Ótimo. With this you can say what hurts, where and for how long. Next, ser or estar again, on the traps that catch everyone.' },
    ],
    recap: [
      'Dor de for six: cabeça, garganta, barriga, dente, ouvido, estômago. Otherwise dor no, na, nos or nas. A mão is feminine.',
      'Doer agrees: meu pé dói, meus pés doem. Costas is plural, so minhas costas doem.',
      'Desde starts at a point (desde ontem). Há counts a length (há três dias).',
      'On a box: a validade, a bula, Venda sob prescrição médica. Ask the farmacêutico, and see a doctor for anything serious.',
    ],
    words: [
      { term: 'doer', means: 'to hurt', say: 'doh-EHR' },
      { term: 'desde', means: 'since', say: 'DEZ-jee' },
      { term: 'há', means: 'for (a length of time)', say: 'AH' },
      { term: 'a validade', means: 'the expiry date', say: 'ah vah-lee-DAH-jee' },
      { term: 'a bula', means: 'the leaflet inside a medicine box', say: 'ah BOO-luh' },
      { term: 'a receita', means: 'the prescription', say: 'ah heh-SAY-tuh' },
      { term: 'o genérico', means: 'the generic medicine', say: 'oo zheh-NEH-ree-koo' },
      { term: 'o farmacêutico', means: 'the pharmacist', say: 'oo far-mah-SEH-oo-chee-koo' },
      { term: 'a mão', means: 'the hand (feminine)', say: 'ah MOW (nasal)' },
    ],
    homework: {
      deed: 'Record yourself saying eight “Estou com dor…” sentences',
      how: '1. Write eight sentences on paper: the six dor de ones, plus dor na mão and dor nas costas. 2. Add há or desde to three of them. 3. Record yourself reading them on your phone. 4. Listen back and circle every nasal sound (mão, dói, doem) you could make clearer, then record the page again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'port104-7',
    title: 'Ser or estar: the traps, and estar de',
    minutes: 13,
    goals: [
      'Use ser for events and for time, and estar for where a thing or person is',
      'Describe a person by lasting looks (ser, tem) and by clothes (estar de)',
      'Check a sentence with the question: what is it, or how is it now?',
    ],
    steps: [
      {
        say: 'Oi! Today: three traps in ser and estar.',
        board: {
          title: 'PORT 104 · Lesson 7: Ser or estar?',
          lines: [
            'Ser: what it is. Estar: how it is now.',
            'Trap 1: events use ser — A festa é no sábado.',
            'Trap 2: time uses ser — São três horas.',
            'Trap 3: clothes use estar de — Ela está de azul.',
          ],
        },
      },
      { say: 'You learned the test in Lesson 3: is it what something is, or how it is right now? These three traps catch almost every learner.' },
      {
        say: 'Trap one: events.',
        board: {
          title: 'Ser para eventos',
          lines: [
            'A festa é na casa da Ana. — the party is at Ana’s',
            'A aula é às oito. — the class is at eight',
            'Ana está em casa. — Ana is at home',
            'Onde é a festa? · Onde está a Ana?',
            'An event happens: ser. Someone is located: estar.',
          ],
        },
      },
      { say: 'Where or when a party, a class or a meeting happens takes ser. A festa é na casa da Ana. But a person is somewhere with estar: Ana está em casa.' },
      { phrase: { text: 'A festa é na casa da Ana.', say: 'ah FEHS-tuh EH nuh KAH-zuh dah AH-nuh', means: 'The party is at Ana’s house.' } },
      {
        check: {
          ask: 'Complete: “A reunião ___ na sala dois.” (The meeting is in room two.)',
          replies: ['está', 'é', 'são'],
          right: 1,
          why: 'A meeting is an event, and an event takes ser: a reunião é na sala dois. Estar is for where a person or a thing sits.',
        },
      },
      {
        say: 'Trap two: time. What time, what day, what date: all ser. Que horas são? São três horas. Hoje é terça.',
        board: {
          title: 'Ser para o tempo',
          lines: [
            'Que horas são? — What time is it?',
            'É uma hora. · São duas horas. · São três e meia.',
            'Hoje é terça. · Amanhã é quarta.',
            'Hoje é dia cinco de março.',
            'One o’clock is singular: é; the rest are plural: são',
          ],
        },
      },
      { phrase: { text: 'Que horas são? São três e meia.', say: 'kee OH-rahs SOW (nasal)? SOW TRAYSS ee MAY-uh', means: 'What time is it? It is half past three.' } },
      { speak: { text: 'Hoje é terça.', say: 'OH-zhee EH TEHR-suh', means: 'Today is Tuesday.' } },
      {
        solve: {
          title: 'Ser or estar? The phone',
          prompt: 'Type the infinitive, ser or estar, that fits the gap: Meu celular ___ na mesa. (My phone is on the table.)',
          answer: 'estar',
          hints: [
            'Is this saying what the phone is, or where it is right now?',
            'Where a thing is located takes the verb for how or where it is now.',
            'The answer is estar: Meu celular está na mesa.',
          ],
          solution: 'The phone’s place is where it is right now, so estar: Meu celular está na mesa.',
          after: 'Está na mesa. A thing in a place takes estar.',
        },
      },
      {
        solve: {
          title: 'Ser or estar? The party',
          prompt: 'Type the infinitive, ser or estar, that fits the gap: A festa ___ no sábado. (The party is on Saturday.)',
          answer: 'ser',
          hints: [
            'A party is an event. When an event happens, which verb is used?',
            'Events and their dates and places take the verb for what things are.',
            'The answer is ser: A festa é no sábado.',
          ],
          solution: 'A festa is an event, and events take ser, with their day or place: A festa é no sábado.',
          after: 'É no sábado. Events take ser, even though it feels like a place.',
        },
      },
      {
        say: 'Trap three: clothes. To say what someone wears today, use estar de. Ele está de camiseta azul. Ela está de vestido verde.',
        board: {
          title: 'Descrevendo uma pessoa',
          lines: [
            'Ele é alto e tem cabelo curto. — lasting looks',
            'Ele está de camiseta azul. — wearing today',
            'Ela é simpática. · Ela está de bom humor.',
            'Ele tem barba. · Ela tem olhos verdes.',
            'Ser, tem: what lasts. Estar de: what he wears today.',
          ],
        },
      },
      { phrase: { text: 'Ele é alto e está de camiseta azul.', say: 'EH-lee EH AHW-too ee ees-TAH jee kah-mee-ZAY-tuh ah-ZOOW', means: 'He is tall and wearing a blue shirt.' } },
      { speak: { text: 'Ela tem cabelo curto e está de vestido verde.', say: 'EH-luh TAYN kah-BAY-loo KOOR-too ee ees-TAH jee ves-CHEE-doo VEHR-jee', means: 'She has short hair and is wearing a green dress.' } },
      { phrase: { text: 'Minha amiga é simpática e está de azul.', say: 'MEE-nyuh ah-MEE-guh EH seem-PAH-chee-kuh ee ees-TAH jee ah-ZOOW', means: 'My friend is friendly and is wearing blue.' } },
      { speak: { text: 'A reunião é na sala dois.', say: 'ah heh-oo-nee-OW (nasal) EH nuh SAH-luh DOYSS', means: 'The meeting is in room two.' } },
      { say: 'A real use: a friend is lost in the bus station and you describe him to the staff.' },
      { say: 'Lasting looks with ser or tem, and what he is wearing with estar de.' },
      {
        lab: {
          title: 'Describing a lost friend',
          at: 0,
          intro: 'Come over to the demonstration table. Imagine a friend got lost in the station, and you must describe him to the staff.',
          steps: [
            { do: 'Hear the clerk’s first question', see: '“Como ele é?” asks the clerk. That asks what he is like, so the question uses ser.' },
            {
              do: 'Ask what he wears',
              ask: 'Which question asks what he is wearing right now?',
              replies: ['Como ele é?', 'Onde ele é?', 'Como ele está vestido?'],
              right: 2,
              why: 'Como ele está vestido? asks how he is dressed now, so estar. Como ele é? asks about his lasting looks.',
            },
            {
              do: 'Describe his lasting looks',
              ask: 'How do you say he is tall and has short hair?',
              replies: ['Ele é alto e tem cabelo curto.', 'Ele está alto e é cabelo curto.', 'Ele tem alto e cabelo curto.'],
              right: 0,
              why: 'Ser for the lasting look (é alto) and tem for what he has (cabelo curto). The others mix up the verbs.',
            },
            {
              do: 'Say what he is wearing',
              ask: 'He is wearing a blue shirt today. Which sentence is right?',
              replies: ['Ele é de camiseta azul.', 'Ele está camiseta azul.', 'Ele está de camiseta azul.'],
              right: 2,
              why: 'Clothes worn today take estar de: está de camiseta azul. Without de, or with ser, it does not work.',
            },
          ],
          record: 'Write two sentences in Portuguese describing a friend: one lasting look, one thing he or she is wearing today.',
          after: 'The clerk now knows who to look for. Lasting looks with ser, today’s clothes with estar de.',
        },
      },
      {
        check: {
          ask: 'Which sentence is right for “It is two o’clock”?',
          replies: ['Está duas horas.', 'É duas horas.', 'São duas horas.'],
          right: 2,
          why: 'Time uses ser, and two o’clock is plural: são duas horas. Only one o’clock is singular: é uma hora.',
        },
      },
      { say: 'Why do these traps matter? Because the wrong verb changes the meaning, and a clerk may not guess what you meant. Better to learn the pattern once.' },
      { say: 'To check your own sentence, ask three questions.' },
      { say: 'Is it an event or a time? Then ser. Is it a place for a thing or person? Then estar. Is it clothes today? Then estar de.' },
      { translate: { ask: 'Write in Portuguese: The party is on Saturday.', accept: ['A festa é no sábado.', 'A festa é sábado.'], hint: 'A festa … no sábado.' } },
      { translate: { ask: 'Write in Portuguese: He is tall and is wearing a blue shirt.', accept: ['Ele é alto e está de camiseta azul.', 'Ele é alto e está de camisa azul.', 'Ele é alto e está com uma camiseta azul.'], hint: 'Ele … alto e … de camiseta azul.' } },
      {
        listen: {
          text: 'A reunião é na sala dois, às três.',
          ask: 'What does the speaker say?',
          replies: ['The meeting is canceled', 'The meeting is at two in room three', 'The meeting is in room two at three'],
          right: 2,
          why: 'A reunião é na sala dois: the meeting is in room two, and às três is at three.',
        },
      },
      { pause: 'Perguntas? Ask me about events, time, clothes, or any ser or estar sentence you are unsure of. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write three sentences about a real friend in Portuguese: a lasting look, what he or she is wearing today with estar de, and an event with ser.',
          example: 'Ela é alta. Hoje ela está de azul. A festa dela é no sábado.',
        },
      },
      { say: 'Muito bem. These three traps cover most of the mistakes learners make. Next, comparing things and talking about tomorrow’s weather.' },
    ],
    recap: [
      'Events use ser: A festa é no sábado. A person or a thing located somewhere uses estar: Ana está em casa.',
      'Time uses ser: É uma hora, São duas horas, Hoje é terça.',
      'What someone wears today uses estar de: Ele está de camiseta azul. Lasting looks use ser or tem.',
      'Check a sentence with three questions: event or time, place of a thing, or clothes today?',
    ],
    words: [
      { term: 'a festa', means: 'the party', say: 'ah FEHS-tuh' },
      { term: 'a reunião', means: 'the meeting', say: 'ah heh-oo-nee-OW (nasal)' },
      { term: 'a camiseta', means: 'the T-shirt', say: 'ah kah-mee-ZAY-tuh' },
      { term: 'o vestido', means: 'the dress', say: 'oo ves-CHEE-doo' },
      { term: 'curto / comprido', means: 'short / long (hair)', say: 'KOOR-too / kohm-PREE-doo' },
      { term: 'azul / verde', means: 'blue / green', say: 'ah-ZOOW / VEHR-jee' },
      { term: 'a barba', means: 'the beard', say: 'ah BAR-buh' },
      { term: 'Que horas são?', means: 'what time is it?', say: 'kee OH-rahs SOW (nasal)' },
      { term: 'estar de', means: 'to be wearing', say: 'ees-TAR jee' },
    ],
    homework: {
      deed: 'Describe three people in Portuguese with ser, tem and estar de',
      how: '1. Choose three people: a friend, a family member and someone from a news photo. 2. For each, write one sentence about a lasting look (ser or tem) and one about what they are wearing (estar de). 3. Under each verb write ser or estar, and the reason in a few words. 4. Keep the page to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'port104-8',
    title: 'Comparing numbers and planning by the forecast',
    minutes: 14,
    goals: [
      'Use do que to compare things and de before a number',
      'Say how much more or less: doze graus mais quente',
      'Say what the weather will be with vai + infinitive',
    ],
    steps: [
      {
        say: 'Oi! Practice day again, this time with real numbers.',
        board: {
          title: 'PORT 104 · Lesson 8: Comparando',
          lines: [
            'mais … do que — two things compared',
            'mais de + number — more than ten reais',
            'o mais barato — the cheapest',
            'Amanhã vai chover. — It is going to rain.',
            'South of the equator: julho é inverno',
          ],
        },
      },
      { say: 'You learned mais do que in Lesson 4. Today you compare real prices and temperatures, and plan around tomorrow’s weather.' },
      { say: 'The first trap: with a number, you do not say do que.' },
      { say: 'You say mais de. Custa mais de cem reais. Pesa menos de dez quilos. Do que is only for comparing two things.' },
      {
        say: 'Look at the two sentences side by side. In the first, two things are compared. In the second, a flight is compared with a number.',
        board: {
          title: 'Do que or de?',
          lines: [
            'O avião é mais caro do que o ônibus.',
            'O avião custa mais de quatrocentos reais.',
            'Two things compared → do que',
            'A number follows → de',
            'menos de vinte graus — under twenty degrees',
          ],
        },
      },
      { phrase: { text: 'O voo custa mais de quatrocentos reais.', say: 'oo VOH-oo KOOS-tuh MYSS jee kwah-troo-SEN-toos heh-ICE', means: 'The flight costs more than four hundred reais.' } },
      {
        check: {
          ask: 'Complete: “A viagem demora ___ dez horas.” (The trip takes more than ten hours.)',
          replies: ['mais de', 'mais do que', 'mais para'],
          right: 0,
          why: 'Before a number the standard choice is mais de: mais de dez horas. Do que compares two things, like um ônibus and um avião.',
        },
      },
      { say: 'Now the difference. To say how much more, put the amount before mais: O ônibus é cem reais mais barato. Recife é doze graus mais quente.' },
      {
        say: 'Here are two real comparisons to work out. Take the smaller number from the larger, then put that amount in front of mais and the adjective.',
        board: {
          title: 'Quanto mais?',
          lines: [
            'Recife 30° · São Paulo 18° → 12 graus mais quente',
            'Ônibus R$ 180 · avião R$ 420 → 240 reais mais barato',
            'O ônibus é duzentos e quarenta reais mais barato.',
            'o mais barato · o mais rápido — cheapest · fastest',
          ],
        },
      },
      {
        solve: {
          title: 'How much warmer?',
          prompt: 'Recife is 30 degrees and São Paulo is 18 degrees. How many degrees warmer is Recife? Type the number.',
          answer: 12,
          unit: 'degrees',
          hints: [
            'Take the smaller temperature away from the larger one.',
            '30 − 18.',
            '30 − 18 = 12.',
          ],
          solution: '30 − 18 = 12. Recife é doze graus mais quente do que São Paulo.',
          after: 'Doze graus mais quente. Good subtraction.',
        },
      },
      { phrase: { text: 'Recife é doze graus mais quente.', say: 'heh-SEE-fee EH DOH-zee GROWSS MYSS KEN-chee', means: 'Recife is twelve degrees warmer.' } },
      {
        solve: {
          title: 'How much cheaper?',
          prompt: 'The bus costs R$ 180 and the plane costs R$ 420. How many reais cheaper is the bus? Type the number.',
          answer: 240,
          unit: 'reais',
          hints: [
            'Take the bus price away from the plane price.',
            '420 − 180.',
            '420 − 180 = 240.',
          ],
          solution: '420 − 180 = 240. O ônibus é duzentos e quarenta reais mais barato.',
          after: 'Duzentos e quarenta reais. The bus saves a lot, and costs more time.',
        },
      },
      { say: 'The best of many uses o mais plus the adjective. O mais barato, the cheapest. With a group, add de todos: O ônibus é o mais barato de todos.' },
      { speak: { text: 'O ônibus é o mais barato de todos.', say: 'oo OH-nee-boos EH oo MYSS bah-RAH-too jee TOH-doos', means: 'The bus is the cheapest of all.' } },
      {
        say: 'Now planning with the forecast.',
        board: {
          title: 'A previsão do tempo',
          lines: [
            'a previsão do tempo — the forecast',
            'Amanhã vai chover. — Tomorrow it will rain.',
            'Vai fazer sol e calor. · Vai fazer frio.',
            'Preciso de casaco? · Preciso de guarda-chuva?',
            'o casaco · o guarda-chuva — jacket · umbrella',
          ],
        },
      },
      { say: 'Ir plus an infinitive says what will happen. You know vou viajar from PORT 103, and the weather works the same: Amanhã vai chover.' },
      { phrase: { text: 'Amanhã vai chover em Salvador.', say: 'ah-mah-NYUH (nasal) VY shoh-VEHR ayn sow-vah-DOR', means: 'Tomorrow it will rain in Salvador.' } },
      { speak: { text: 'Preciso de um guarda-chuva?', say: 'preh-SEE-zoo jee oom GWAR-duh SHOO-vuh', means: 'Do I need an umbrella?' } },
      { phrase: { text: 'O avião é mais rápido do que o ônibus.', say: 'oo ah-vee-OW (nasal) EH MYSS HAH-pee-doo doo kee oo OH-nee-boos', means: 'The plane is faster than the bus.' } },
      { speak: { text: 'Amanhã vai fazer frio.', say: 'ah-mah-NYUH (nasal) VY fah-ZEHR FREE-oo', means: 'Tomorrow it will be cold.' } },
      {
        check: {
          ask: 'Which sentence says it will be cold tomorrow?',
          replies: ['Amanhã vai fazer frio.', 'Amanhã fez frio.', 'Ontem vai fazer frio.'],
          right: 0,
          why: 'Vai fazer frio uses vai + infinitive for the future, with amanhã. Fez would be past, and ontem means yesterday.',
        },
      },
      { say: 'One more trap, with the seasons.' },
      { say: 'Most of Brazil is south of the equator, so the seasons are reversed. A traveler from the north who hears julho é inverno can be surprised.' },
      {
        check: {
          ask: 'You plan a trip to Porto Alegre in July. What do you pack?',
          replies: ['A swimsuit: July is summer', 'Nothing: it never changes', 'A warm jacket: July is winter'],
          right: 2,
          why: 'South of the equator the seasons are reversed, so July is winter. Porto Alegre can be cold then.',
        },
      },
      {
        lab: {
          title: 'Choosing a trip by the forecast',
          at: 0,
          intro: 'Come over to the demonstration table. A wall map shows two cities and tomorrow’s weather, and you must compare them like a traveler.',
          steps: [
            { do: 'Read the weather on the map', see: 'The map says Fortaleza 31°, Curitiba 14°. A note next to Curitiba says: chuva na sexta, rain on Friday.' },
            {
              do: 'Say how much warmer',
              ask: 'How much warmer is Fortaleza than Curitiba?',
              replies: ['Dezessete graus mais quente', 'Quinze graus mais quente', 'Quarenta e cinco graus mais quente'],
              right: 0,
              why: '31 − 14 = 17, so dezessete graus. Fifteen and forty-five do not come from subtracting.',
            },
            {
              do: 'Say the rain',
              ask: 'How do you say it will rain on Friday in Curitiba?',
              replies: ['Na sexta vai chover em Curitiba.', 'Na sexta chove ontem em Curitiba.', 'Na sexta vai Curitiba chover.'],
              right: 0,
              why: 'Na sexta marks the day and vai chover is the future. The word order of the others breaks.',
            },
            {
              do: 'Pack for it',
              ask: 'You go to Curitiba on Friday. Which question fits?',
              replies: ['Preciso de um guarda-chuva?', 'Preciso de um quarto?', 'Preciso de uma passagem?'],
              right: 0,
              why: 'Rain is coming, so an umbrella: um guarda-chuva. Quarto is a room and passagem is a ticket.',
            },
          ],
          record: 'Write the weather and the comparison in Portuguese: how much warmer one city is and what you will pack.',
          after: 'A traveler who reads the forecast packs the right bag.',
        },
      },
      { translate: { ask: 'Write in Portuguese: The bus costs less than two hundred reais.', accept: ['O ônibus custa menos de duzentos reais.', 'O ônibus custa menos de 200 reais.'], hint: 'O ônibus custa menos … duzentos reais.' } },
      { translate: { ask: 'Write in Portuguese: Tomorrow it is going to rain.', accept: ['Amanhã vai chover.', 'Amanhã vai estar chovendo.'], hint: 'Amanhã … chover.' } },
      {
        listen: {
          text: 'O voo é duzentos reais mais caro.',
          ask: 'What does the speaker say?',
          replies: ['The flight costs two hundred reais', 'The flight is two hours late', 'The flight is two hundred reais more expensive'],
          right: 2,
          why: 'Duzentos reais mais caro: two hundred reais more expensive. The speaker never says the flight is late.',
        },
      },
      { pause: 'Perguntas? Ask me about mais de, do que, the forecast, or the seasons. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: when do you say mais de and when mais do que?',
          look: ['number', 'de', 'do que', 'two things'],
          model: 'Do que compares two things: o avião é mais caro do que o ônibus. When a number follows, use de: mais de quatrocentos reais.',
        },
      },
      { say: 'Excelente. Unit 2 is done: you can read a board, say what hurts, describe people and compare. In Unit 3 we use all of it on the job of traveling.' },
    ],
    recap: [
      'Do que compares two things; before a number use mais de or menos de: mais de dez horas.',
      'The amount goes before mais: doze graus mais quente, cem reais mais barato. Subtract the smaller from the larger.',
      'O mais barato de todos is the cheapest of all. Vai + infinitive gives the forecast: Amanhã vai chover.',
      'South of the equator the seasons are reversed: July is winter in most of Brazil.',
    ],
    words: [
      { term: 'a previsão do tempo', means: 'the weather forecast', say: 'ah preh-vee-ZOW (nasal) doo TEM-poo' },
      { term: 'mais de / menos de', means: 'more than / less than (a number)', say: 'MYSS jee / MAY-noos jee' },
      { term: 'o mais barato', means: 'the cheapest', say: 'oo MYSS bah-RAH-too' },
      { term: 'de todos', means: 'of all', say: 'jee TOH-doos' },
      { term: 'vai chover', means: 'it is going to rain', say: 'VY shoh-VEHR' },
      { term: 'o casaco', means: 'the jacket', say: 'oo kah-ZAH-koo' },
      { term: 'o guarda-chuva', means: 'the umbrella', say: 'oo GWAR-duh SHOO-vuh' },
      { term: 'custar', means: 'to cost', say: 'koos-TAR' },
      { term: 'o quilo', means: 'the kilo', say: 'oo KEE-loo' },
    ],
    homework: {
      deed: 'Compare two real cities’ weather and prices in Portuguese',
      how: '1. Pick two cities, one in Brazil and one where you live. 2. Look up today’s temperature for each on a weather site, such as the one linked here, and subtract. 3. Write three sentences: the difference (doze graus mais quente), one with mais de or menos de and a number, and what you would pack. 4. Keep the page to show.',
      link: 'https://www.inmet.gov.br',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'port104-9',
    title: 'Booking a trip online: the form and the confirmation',
    minutes: 14,
    goals: [
      'Fill in a Brazilian ticket form: origem, destino, datas, passageiros',
      'Read and say dates day first, like 05/03, and pick a way to pay',
      'Check an e-ticket confirmation before you trust it',
    ],
    steps: [
      {
        say: 'Oi! Unit 3 is On the Job: how people really do this. Case one: Marcos books a bus from São Paulo to Rio on a ticket site, and you help him.',
        board: {
          title: 'PORT 104 · Lesson 9: Comprando online',
          lines: [
            'Origem · Destino · Data de ida · Data de volta',
            'Passageiros · Nome completo · Documento',
            'Pagamento: Pix · cartão de crédito · boleto',
            'Confirmação por e-mail · bilhete eletrônico',
            'Day first: 05/03 = dia cinco de março',
          ],
        },
      },
      { say: 'Brazilian ticket sites and apps ask for the same few things in the same order. Learn the fields once and any site looks familiar, even in Portuguese.' },
      {
        say: 'The search form has Origem, the place you leave, and Destino, where you go. Then Data de ida, the outbound date, and Data de volta, for the return.',
        board: {
          title: 'O formulário',
          lines: [
            'Origem: São Paulo',
            'Destino: Rio de Janeiro',
            'Data de ida: 05/03/2027',
            'Data de volta: 12/03/2027',
            'Passageiros: 1 adulto',
          ],
        },
      },
      {
        say: 'Careful with dates. Brazil writes the day first, so 05/03 is March fifth. You say dia cinco de março, and dia primeiro only for the first of a month.',
        board: {
          title: 'Datas: o dia vem primeiro',
          lines: [
            '05/03 = dia cinco de março',
            '03/05 = dia três de maio',
            '01/04 = dia primeiro de abril',
            'janeiro · fevereiro · março · abril · maio · junho',
            'julho · agosto · setembro · outubro · novembro · dezembro',
          ],
        },
      },
      { phrase: { text: 'A viagem é no dia cinco de março.', say: 'ah vee-AH-zhayn (nasal) EH noo JEE-ah SEEN-koo jee MAR-soo', means: 'The trip is on March fifth.' } },
      {
        check: {
          ask: 'A Brazilian site shows 03/05. Which date is that?',
          replies: ['Dia cinco de março', 'Dia três de maio', 'Dia três de março'],
          right: 1,
          why: 'The day comes first: 03/05 is dia três de maio. March fifth would be written 05/03.',
        },
      },
      { say: 'Then the passenger.' },
      { say: 'The site asks for the nome completo and a documento. Locals type a CPF, their tax number. A visitor usually uses a passport number.' },
      { say: 'Type the name exactly as it is in your passport, with no nicknames.' },
      { say: 'If the name on the ticket differs from your ID, a carrier can refuse you at boarding.' },
      { phrase: { text: 'O nome está igual ao passaporte.', say: 'oo NOH-mee ees-TAH ee-GWAHW ow pah-sah-POR-chee', means: 'The name matches the passport.' } },
      {
        say: 'Then payment, pagamento.',
        board: {
          title: 'Pagamento',
          lines: [
            'Pix — instant transfer from a Brazilian account',
            'cartão de crédito · em uma vez · em três vezes',
            'boleto — a slip paid at a bank or an app',
            'à vista · parcelado — all at once · in installments',
            'Tem taxa? — Is there a fee?',
          ],
        },
      },
      { say: 'Pix is an instant bank transfer, used by almost everyone in Brazil. A visitor often pays by card. A boleto is a slip paid at a bank or an app.' },
      { say: 'Safety first.' },
      { say: 'Buy from the carrier’s own site or a well-known seller, check that the address starts with https, and never send card numbers by chat or e-mail.' },
      { phrase: { text: 'Posso pagar com cartão de crédito?', say: 'POH-soo pah-GAR kohm kar-TOW (nasal) jee KREH-jee-too', means: 'Can I pay by credit card?' } },
      { phrase: { text: 'Quero um assento na janela.', say: 'KEH-roo oom ah-SEN-too nuh zhah-NEH-luh', means: 'I want a window seat.' } },
      { say: 'After paying you get a confirmação by e-mail with a bilhete eletrônico, an e-ticket, often with a QR code.' },
      { say: 'Save it, and check the date, the name and the time.' },
      { speak: { text: 'Quero uma passagem para o dia cinco de março.', say: 'KEH-roo OO-muh pah-SAH-zhayn (nasal) PAH-ruh oo JEE-ah SEEN-koo jee MAR-soo', means: 'I want a ticket for March fifth.' } },
      { speak: { text: 'Preciso do bilhete eletrônico.', say: 'preh-SEE-zoo doo bee-LYEH-chee eh-leh-TROH-nee-koo', means: 'I need the e-ticket.' } },
      { speak: { text: 'Tem taxa de serviço?', say: 'tayn TAH-shuh jee sehr-VEE-soo', means: 'Is there a service fee?' } },
      {
        check: {
          ask: 'The site asks for “Data de volta.” What do you type?',
          replies: ['The date you come back', 'The date you buy the ticket', 'The date you were born'],
          right: 0,
          why: 'Volta is the return, so data de volta is the day you come back. A one-way trip leaves it empty.',
        },
      },
      {
        lab: {
          title: 'The form with Seu Raimundo',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo turns his screen toward you: it shows the booking form, and you fill it in for Marcos.',
          steps: [
            { do: 'Read the fields on the screen', see: 'The form lists Origem, Destino, Data de ida, Data de volta, Passageiros, Documento and Pagamento, in that order.' },
            {
              do: 'Fill in the origin',
              ask: 'Marcos leaves from São Paulo. Which field is São Paulo?',
              replies: ['Destino', 'Origem', 'Documento'],
              right: 1,
              why: 'Origem is where you leave from. Destino is where you are going.',
            },
            {
              do: 'Type the outbound date',
              ask: 'Marcos goes on 05/03. How do you say that date?',
              replies: ['Dia três de maio', 'Dia cinco de maio', 'Dia cinco de março'],
              right: 2,
              why: 'Day first: 05/03 is the fifth of March, dia cinco de março.',
            },
            {
              do: 'Choose how to pay',
              ask: 'Which payment is an instant transfer from a Brazilian bank account?',
              replies: ['Pix', 'Boleto', 'Cartão de crédito'],
              right: 0,
              why: 'Pix is the instant transfer. A boleto is a slip, and a cartão de crédito is a card.',
            },
            { do: 'Open the confirmation', see: 'An e-mail arrives: “Sua compra foi confirmada. Bilhete eletrônico em anexo.” Seu Raimundo says: “Confira o nome e a data.”' },
            {
              do: 'Do what he says',
              ask: 'What does “Confira o nome e a data” tell you to do?',
              replies: ['Pay again', 'Cancel the ticket', 'Check the name and the date'],
              right: 2,
              why: 'Conferir is to check. Always compare the name and date on the e-ticket with your ID and plans.',
            },
          ],
          record: 'Write the four lines of Marcos’s booking in Portuguese: origem, destino, data de ida and data de volta.',
          after: 'A form in Portuguese is only a list of words you already know. Bom trabalho.',
        },
      },
      {
        solve: {
          title: 'The total with the fee',
          prompt: 'Marcos buys the outbound ticket for R$ 112 and the return for R$ 98. The site adds a taxa de serviço of R$ 10. How many reais is the total? Type the number.',
          answer: 220,
          unit: 'reais',
          hints: [
            'Add the two tickets first.',
            '112 + 98 = 210.',
            'Then add the fee: 210 + 10 = 220.',
          ],
          solution: '112 + 98 = 210. Add the fee of 10: 220. Duzentos e vinte reais. Always read the total before you click to pay.',
          after: 'Duzentos e vinte reais. Fees hide at the last screen, so read it.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I would like a round trip ticket for March fifth.', accept: ['Eu queria uma passagem de ida e volta para o dia cinco de março.', 'Eu queria uma passagem de ida e volta para cinco de março.', 'Queria uma passagem de ida e volta para o dia cinco de março.'], hint: 'Eu queria uma passagem de … para o dia …' } },
      { translate: { ask: 'Write in Portuguese: Can I pay by credit card?', accept: ['Posso pagar com cartão de crédito?', 'Posso pagar com cartão?', 'Aceita cartão de crédito?', 'Dá para pagar com cartão de crédito?'], hint: 'Posso … com cartão de crédito?' } },
      {
        listen: {
          text: 'A data de volta é doze de março.',
          ask: 'When is the return?',
          replies: ['December third', 'March second', 'March twelfth'],
          right: 2,
          why: 'Doze de março is March twelfth. Dezembro is December, and the day comes before the month.',
        },
      },
      { pause: 'Perguntas? Ask me about the form, dates, paying online or the e-ticket. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the message you would send a friend: where the bus goes, the date, the price, and that you saved the confirmation.',
          example: 'Vou de ônibus para o Rio no dia cinco de março. A passagem custa duzentos e vinte reais. Tenho a confirmação.',
        },
      },
      { say: 'Marcos has his e-ticket and his total. You turned a foreign form into a list of words you know. Next, a problem at the front desk.' },
    ],
    recap: [
      'A ticket form asks origem, destino, data de ida, data de volta, passageiros, documento and pagamento.',
      'Brazil writes the day first: 05/03 is dia cinco de março. Say dia primeiro only for the first of a month.',
      'Type your name exactly as in your passport. Pay by card on the carrier’s own site, and never send card numbers by chat.',
      'Read the total with the fee, save the e-ticket and check the name, the date and the time.',
    ],
    words: [
      { term: 'a origem / o destino', means: 'the origin / the destination', say: 'ah oh-REE-zhayn / oo dehs-CHEE-noo' },
      { term: 'a data de ida / de volta', means: 'the outbound / return date', say: 'ah DAH-tuh jee EE-duh / jee VAWW-tuh' },
      { term: 'o documento', means: 'the ID document', say: 'oo doh-koo-MEN-too' },
      { term: 'o pagamento', means: 'the payment', say: 'oo pah-gah-MEN-too' },
      { term: 'o Pix', means: 'instant bank transfer (Brazil)', say: 'oo PEEKS' },
      { term: 'o boleto', means: 'a bank payment slip', say: 'oo boh-LEH-too' },
      { term: 'a taxa', means: 'the fee', say: 'ah TAH-shuh' },
      { term: 'a confirmação', means: 'the confirmation', say: 'ah kohn-feer-mah-SOW (nasal)' },
      { term: 'o bilhete eletrônico', means: 'the e-ticket', say: 'oo bee-LYEH-chee eh-leh-TROH-nee-koo' },
      { term: 'conferir', means: 'to check', say: 'kohn-feh-REER' },
    ],
    homework: {
      deed: 'Walk through a real airline site up to payment and note the form',
      how: '1. Open the site of a Brazilian airline, such as the one linked here, or a bus seller. 2. Search a trip, for example São Paulo to Rio, and stop on the results page. Never pay. 3. Write five lines in Portuguese: origem, destino, data (dia cinco de março), horário and preço. 4. Keep a screenshot of the results with your five lines.',
      link: 'https://www.voeazul.com.br',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'port104-10',
    title: 'At the front desk: a request, a problem and the bill',
    minutes: 14,
    goals: [
      'Ask politely for help and state a problem at a hotel desk',
      'Say that something is broken, does not work or is missing',
      'Read a hotel bill and ask about a charge',
    ],
    steps: [
      {
        say: 'Oi! Case two. Marcos arrives at a small hotel in Salvador. Check-in goes well, but his room has two problems, and he needs to say them politely.',
        board: {
          title: 'PORT 104 · Lesson 10: Na recepção',
          lines: [
            'a recepção · a ficha de hospedagem · a chave',
            'Desculpe incomodar, mas…',
            'O ar-condicionado está quebrado.',
            'Não funciona. · Não tem toalha.',
            'Pode fechar a conta? — Can you close the bill?',
          ],
        },
      },
      { say: 'At check-in the hotel gives you a ficha de hospedagem to fill in: your name, nationality, document and date of departure. Hotels register every guest.' },
      { phrase: { text: 'Pode me ajudar, por favor?', say: 'POH-jee mee ah-zhoo-DAR poor fah-VOR', means: 'Can you help me, please?' } },
      {
        say: 'Politeness is half the job. Start with Desculpe incomodar, then state the problem, then ask with Pode or Poderia plus an infinitive.',
        board: {
          title: 'Pedindo com educação',
          lines: [
            'Desculpe incomodar, mas…',
            'O chuveiro não funciona. — The shower doesn’t work.',
            'Pode consertar hoje? — Can you fix it today?',
            'Poderia trocar o quarto? — Could you change the room?',
            'Muito obrigado(a) pela ajuda.',
          ],
        },
      },
      { phrase: { text: 'Desculpe incomodar, mas o ar-condicionado está quebrado.', say: 'dees-KOOL-pee een-koh-moh-DAR, MYSS oo AR kohn-dee-syoh-NAH-doo ees-TAH keh-BRAH-doo', means: 'Sorry to bother you, but the air conditioning is broken.' } },
      {
        say: 'Notice está quebrado: broken right now, so estar, as in Unit 2. And não funciona is the plain way to say a device has stopped.',
        board: {
          title: 'O que está errado?',
          lines: [
            'está quebrado — it is broken',
            'não funciona — it does not work',
            'não tem toalha — there is no towel',
            'está sujo · está limpo — dirty · clean',
            'O quarto está sujo. — The room is dirty.',
          ],
        },
      },
      {
        check: {
          ask: 'The shower does not work. Which sentence says it?',
          replies: ['O chuveiro é quebrado.', 'O chuveiro não funciona.', 'O chuveiro não tem funciona.'],
          right: 1,
          why: 'Não funciona is the standard way to say a device does not work. Ser would not say it is broken right now.',
        },
      },
      { say: 'For missing things use não tem: Não tem toalha, no towel.' },
      { say: 'Say what is missing, then ask for it with Pode trazer. Um cobertor is a blanket, and uma toalha is a towel.' },
      { phrase: { text: 'O quarto está sujo.', say: 'oo KWAR-too ees-TAH SOO-zhoo', means: 'The room is dirty.' } },
      { speak: { text: 'Não tem toalha no quarto.', say: 'NOW (nasal) TAYN too-AH-lyuh noo KWAR-too', means: 'There is no towel in the room.' } },
      { speak: { text: 'O chuveiro não funciona.', say: 'oo shoo-VAY-roo NOW (nasal) foon-see-OH-nuh', means: 'The shower does not work.' } },
      { speak: { text: 'Pode trazer uma toalha, por favor?', say: 'POH-jee trah-ZEHR OO-muh too-AH-lyuh poor fah-VOR', means: 'Can you bring a towel, please?' } },
      { say: 'If the clerk says amanhã, tomorrow, but the shower is broken tonight, stay calm. Say again: Preciso disso hoje. Calm and clear works better than loud.' },
      { say: 'A useful habit: take a photo of the problem and note your room number.' },
      { say: 'If the desk cannot fix it, ask for another room. You then have proof of what happened.' },
      {
        say: 'At check-out ask for a conta, the bill. Check it line by line: nights, breakfast and extras. If a line puzzles you, point to it and ask what it is.',
        board: {
          title: 'A conta',
          lines: [
            'Diárias: 3 × R$ 140 = R$ 420',
            'Café da manhã: incluído',
            'Frigobar: R$ 18',
            'Total: R$ 438',
            'Pode fechar a conta? · Aceita cartão?',
          ],
        },
      },
      {
        solve: {
          title: 'Check the bill',
          prompt: 'A bill shows three nights at R$ 140 each and a frigobar (minibar) charge of R$ 18. Breakfast is included. How many reais is the total? Type the number.',
          answer: 438,
          unit: 'reais',
          hints: [
            'Work out the nights first: 3 × 140.',
            '3 × 140 = 420.',
            '420 + 18 = 438.',
          ],
          solution: '3 × 140 = 420 for the nights. Add the minibar, 18: 438. Quatrocentos e trinta e oito reais.',
          after: 'Quatrocentos e trinta e oito. Now you can check a bill, not just pay it.',
        },
      },
      { say: 'Why does this matter? Because desks fix what they hear clearly, and they cannot fix what a guest only sighs about. Be specific and kind.' },
      { phrase: { text: 'Pode fechar a conta, por favor?', say: 'POH-jee feh-SHAR ah KOHN-tuh poor fah-VOR', means: 'Can you close the bill, please?' } },
      {
        check: {
          ask: 'The bill has a line you do not recognize. What do you ask?',
          replies: ['Qual é a plataforma?', 'O que é isto aqui na conta?', 'Tem poltrona na janela?'],
          right: 1,
          why: 'O que é isto aqui na conta? asks what the line is. Plataforma and poltrona are for the bus station.',
        },
      },
      {
        lab: {
          title: 'A problem at the front desk',
          at: 0,
          intro: 'Come over to the demonstration table. It is the hotel’s front desk, and Marcos’s room has an air conditioner that stopped working.',
          steps: [
            { do: 'Get the clerk’s attention', see: 'You say “Boa noite!” The clerk smiles: “Boa noite! Em que posso ajudar?” That means how can I help.' },
            {
              do: 'Open with politeness',
              ask: 'Which opening is the politest way to report the problem?',
              replies: ['O ar não funciona, conserte!', 'Desculpe incomodar, mas o ar-condicionado não funciona.', 'Quarto, ar, quebrado.'],
              right: 1,
              why: 'Desculpe incomodar, mas… softens the report. The first sounds like an order, and the last is just words.',
            },
            {
              do: 'Ask for the fix',
              ask: 'How do you ask to change the room?',
              replies: ['Poderia trocar o quarto?', 'Poderia a conta?', 'Poderia chover?'],
              right: 0,
              why: 'Poderia plus an infinitive is a polite request: poderia trocar o quarto. The other two make no sense.',
            },
            { do: 'Hear the new room', see: 'The clerk says: “Seu quarto novo é o número doze, no segundo andar.” Andar is a floor of a building, counted up from the ground floor (térreo), so that means room 12, second floor.' },
            {
              do: 'Say thanks',
              ask: 'Marcos is a man. How does he thank the clerk?',
              replies: ['Obrigada pela ajuda.', 'Muito obrigado pela ajuda.', 'Muito obrigado pela conta.'],
              right: 1,
              why: 'A man says obrigado and a woman says obrigada. Pela ajuda means for the help.',
            },
          ],
          record: 'Write in Portuguese what you said to the clerk: the polite opening, the problem and the request.',
          after: 'Polite, clear, specific. That is what gets a room fixed.',
        },
      },
      { translate: { ask: 'Write in Portuguese: The shower does not work.', accept: ['O chuveiro não funciona.', 'O chuveiro está quebrado.'], hint: 'O chuveiro não …' } },
      { translate: { ask: 'Write in Portuguese: Can you fix it today?', accept: ['Pode consertar hoje?', 'Poderia consertar hoje?', 'Podem consertar hoje?', 'O senhor pode consertar hoje?', 'Dá para consertar hoje?'], hint: 'Pode … hoje?' } },
      {
        listen: {
          text: 'Seu quarto é o número doze, no segundo andar.',
          ask: 'Where is the room?',
          replies: ['Number 2, twelfth floor', 'Number 12, ground floor', 'Number 12, second floor'],
          right: 2,
          why: 'Número doze is number 12, and no segundo andar is on the second floor.',
        },
      },
      { pause: 'Perguntas? Ask me about polite requests, problems in a room, or a bill. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the short message you would send the hotel manager: your room, the problem, since when, and the request.',
          example: 'Olá, sou do quarto 12. O chuveiro não funciona desde ontem. Pode consertar hoje? Obrigado.',
        },
      },
      { say: 'Well done. Polite, clear and specific: that is a message anyone at any desk can act on. Next, a harder place to need words, a clinic.' },
    ],
    recap: [
      'Open politely: Desculpe incomodar, mas… then the problem, then Pode or Poderia plus an infinitive.',
      'O chuveiro não funciona. O ar-condicionado está quebrado. Não tem toalha. Pode trazer uma toalha?',
      'Take a photo and note your room number: proof helps if the desk cannot fix it.',
      'Check a conta line by line, and ask about a charge: O que é isto aqui na conta?',
    ],
    words: [
      { term: 'a recepção', means: 'the front desk', say: 'ah heh-sep-SOW (nasal)' },
      { term: 'a ficha de hospedagem', means: 'the guest registration form', say: 'ah FEE-shuh jee ohs-peh-DAH-zhayn (nasal)' },
      { term: 'o ar-condicionado', means: 'the air conditioning', say: 'oo AR kohn-dee-syoh-NAH-doo' },
      { term: 'o chuveiro', means: 'the shower', say: 'oo shoo-VAY-roo' },
      { term: 'quebrado', means: 'broken', say: 'keh-BRAH-doo' },
      { term: 'não funciona', means: 'it does not work', say: 'NOW (nasal) foon-see-OH-nuh' },
      { term: 'consertar', means: 'to fix', say: 'kohn-sehr-TAR' },
      { term: 'a toalha', means: 'the towel', say: 'ah too-AH-lyuh' },
      { term: 'a conta', means: 'the bill', say: 'ah KOHN-tuh' },
      { term: 'o andar', means: 'the floor (of a building)', say: 'oo ahn-DAR' },
    ],
    homework: {
      deed: 'Write three polite hotel messages in Portuguese for three problems',
      how: '1. Pick three problems: no hot water, a noisy room, a missing towel. 2. For each, write a message with four parts: Desculpe incomodar, the room number, the problem with não funciona, não tem or está quebrado, and a request with Pode or Poderia. 3. Read each one aloud and fix anything that sounds like an order. 4. Keep the three messages to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'port104-11',
    title: 'A clinic visit: the form, the questions and a summary',
    minutes: 14,
    goals: [
      'Understand the questions asked at a clinic: what, since when, allergies, medicines',
      'Give a short summary of your symptoms, allergies and medicines',
      'Name the emergency numbers and say when to call them',
    ],
    steps: [
      {
        say: 'Oi. Case three. Marcos wakes up in Salvador with a fever and goes to a clinic. We cannot treat anyone here, but we can make sure he is understood.',
        board: {
          title: 'PORT 104 · Lesson 11: Na clínica',
          lines: [
            'a recepção · a ficha · um documento com foto',
            'O que você está sentindo? — What do you feel?',
            'Desde quando? · Tem alguma alergia?',
            'Toma algum remédio?',
            '192 SAMU · 193 bombeiros · 190 polícia',
          ],
        },
      },
      {
        say: 'First, who to call. In Brazil: 192 for the SAMU ambulance, 193 for the fire department and 190 for the police.',
        board: {
          title: 'Números de emergência',
          lines: [
            '192 — SAMU (ambulância)',
            '193 — bombeiros (fire department)',
            '190 — polícia',
            'Preciso de um médico. — I need a doctor.',
            'For anything serious, call first.',
          ],
        },
      },
      { say: 'A clinic or hospital reception asks for a document with a photo, and your seguro-viagem, your travel insurance, if you have it.' },
      { say: 'Check your own policy before you go.' },
      {
        say: 'The staff ask short questions.',
        board: {
          title: 'As perguntas do atendimento',
          lines: [
            'O que você está sentindo? — What do you feel?',
            'Desde quando? — Since when?',
            'Tem alguma alergia? — Any allergies?',
            'Toma algum remédio? — Do you take any medicine?',
            'Tem seguro-viagem? — Do you have travel insurance?',
          ],
        },
      },
      { say: 'Learn to hear them: O que você está sentindo? Desde quando? Tem alguma alergia? Toma algum remédio? Say each aloud until you know it.' },
      { phrase: { text: 'O que você está sentindo?', say: 'oo kee voh-SEH ees-TAH sayn-CHEEN-doo', means: 'What are you feeling?' } },
      { phrase: { text: 'Não tomo nenhum remédio.', say: 'NOW (nasal) TOH-moo neh-NYOON (nasal) heh-MEH-jee-oo', means: 'I do not take any medicine.' } },
      { phrase: { text: 'Tenho alergia a amendoim.', say: 'TEN-yoo ah-lehr-ZHEE-uh ah ah-mayn-doh-EEN (nasal)', means: 'I am allergic to peanuts.' } },
      { speak: { text: 'Estou com enjoo e dor de barriga.', say: 'ees-TOH koh ayn-ZHOH-oo ee DOR jee bah-HEE-guh', means: 'I feel nauseous and have a stomachache.' } },
      { phrase: { text: 'Tenho alergia a penicilina.', say: 'TEN-yoo ah-lehr-ZHEE-uh ah peh-nee-see-LEE-nuh', means: 'I am allergic to penicillin.' } },
      { speak: { text: 'Preciso de um médico.', say: 'preh-SEE-zoo jee oom MEH-jee-koo', means: 'I need a doctor.' } },
      { speak: { text: 'Não tenho alergias.', say: 'NOW (nasal) TEN-yoo ah-lehr-ZHEE-ahs', means: 'I have no allergies.' } },
      {
        check: {
          ask: 'The staff ask “Desde quando?” What do they want to know?',
          replies: ['Since when you have felt this way', 'Where you come from', 'How much you will pay'],
          right: 0,
          why: 'Desde quando is since when. Answer with desde ontem, or há dois dias, as in Unit 2.',
        },
      },
      { say: 'Give the doctor a short summary in this order: name, age, what you feel, since when, allergies, medicines.' },
      { say: 'A page like this saves time in any language.' },
      {
        say: 'Here is Marcos’s summary. Each line is one short sentence you already can say, so you can read it from a card or a phone.',
        board: {
          title: 'O resumo',
          lines: [
            'Meu nome é Marcos Silva. Tenho vinte e cinco anos.',
            'Estou com febre e dor de cabeça.',
            'Estou assim desde ontem.',
            'Tenho alergia a penicilina.',
            'Não tomo nenhum remédio.',
          ],
        },
      },
      { say: 'Ethics and safety.' },
      { say: 'A clinic gives the diagnosis and the treatment, not a language class. Never take a stranger’s pills or guess a dose. If it is severe, call 192.' },
      {
        check: {
          ask: 'A traveler feels very ill. What is the safest first step in Brazil?',
          replies: ['Ask a stranger for pills', 'Wait a week at the hotel', 'Call 192 or go to a hospital'],
          right: 2,
          why: 'For serious illness call 192, the SAMU ambulance, or go to a hospital. A stranger’s pills can be dangerous.',
        },
      },
      { say: 'One more habit. Keep every recibo, receipt, and the doctor’s papers. Many insurance policies repay costs only if you can show them.' },
      {
        lab: {
          title: 'The clinic reception',
          at: 0,
          intro: 'Come over to the demonstration table. It is set up as a clinic reception, with a form on a clipboard, and you are the patient.',
          steps: [
            { do: 'Give your document', see: 'You hand over your passport. The receptionist says: “Preencha esta ficha, por favor.” That means fill in this form.' },
            {
              do: 'Fill in the first line',
              ask: 'The form has a line for “Nome completo.” What goes there?',
              replies: ['Your allergies', 'Your age', 'Your full name'],
              right: 2,
              why: 'Nome completo is your full name, written as in your passport.',
            },
            {
              do: 'Answer the nurse about allergies',
              ask: 'The nurse asks “Tem alguma alergia?” You are allergic to penicillin. What do you say?',
              replies: ['Estou com febre.', 'Não tomo remédio.', 'Tenho alergia a penicilina.'],
              right: 2,
              why: 'Tenho alergia a plus the thing says what you are allergic to. The other two answer different questions.',
            },
            {
              do: 'Answer about medicine',
              ask: 'She asks “Toma algum remédio?” You take none. What do you say?',
              replies: ['Não tomo nenhum remédio.', 'Tomo muito remédio.', 'Tenho um remédio.'],
              right: 0,
              why: 'Não tomo nenhum remédio means I do not take any medicine. Nenhum is the word for none.',
            },
            { do: 'Say how long', see: 'You say “Estou com febre desde ontem.” She writes it on the form and says “O médico já vai atender.” The doctor will see you soon.' },
          ],
          record: 'Write your own four answers in Portuguese: what you feel, since when, allergies and medicines. Made-up ones are fine.',
          after: 'You gave a clear summary. That is the best help a patient can give a doctor in a language not his own.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I have a fever and a headache since yesterday.', accept: ['Estou com febre e dor de cabeça desde ontem.', 'Estou com dor de cabeça e febre desde ontem.'], hint: 'Estou com … e dor de cabeça desde …' } },
      { translate: { ask: 'Write in Portuguese: I do not take any medicine.', accept: ['Não tomo nenhum remédio.', 'Eu não tomo nenhum remédio.', 'Não tomo remédio nenhum.', 'Não tomo remédio.'], hint: 'Não … nenhum remédio.' } },
      {
        listen: {
          text: 'Tem alguma alergia?',
          ask: 'What does the nurse ask?',
          replies: ['Do you have insurance?', 'Do you have any allergies?', 'Do you have any pain?'],
          right: 1,
          why: 'Alergia is allergy. Seguro is insurance and dor is pain.',
        },
      },
      { pause: 'Perguntas? Ask me about the questions at a clinic, a summary, or the emergency numbers. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own resumo in Portuguese: name, age, how you feel, since when, allergies, medicines. Use made-up symptoms if you like.',
          example: 'Meu nome é Ana. Tenho vinte anos. Estou com tosse desde segunda. Não tenho alergias. Não tomo nenhum remédio.',
        },
      },
      { say: 'Good work. You can now understand a clinic’s questions and answer them in short, clear sentences. Next, a message to the place you will stay.' },
    ],
    recap: [
      'At a clinic: O que você está sentindo? Desde quando? Tem alguma alergia? Toma algum remédio?',
      'Give a summary in order: name, age, what you feel, since when, allergies, medicines.',
      'Emergency numbers in Brazil: 192 SAMU, 193 bombeiros, 190 polícia. For anything serious, call first.',
      'A clinic diagnoses and treats; you never take a stranger’s pills. Keep receipts and papers for your insurance.',
    ],
    words: [
      { term: 'a clínica', means: 'the clinic', say: 'ah KLEE-nee-kuh' },
      { term: 'a ficha', means: 'the form; the file card', say: 'ah FEE-shuh' },
      { term: 'o seguro-viagem', means: 'the travel insurance', say: 'oo seh-GOO-roo vee-AH-zhayn (nasal)' },
      { term: 'a alergia', means: 'the allergy', say: 'ah ah-lehr-ZHEE-uh' },
      { term: 'sentir', means: 'to feel', say: 'sayn-CHEER (nasal)' },
      { term: 'nenhum', means: 'none; not any', say: 'neh-NYOON (nasal)' },
      { term: 'o recibo', means: 'the receipt', say: 'oo heh-SEE-boo' },
      { term: 'o SAMU', means: 'the ambulance service (192)', say: 'oo SAH-moo' },
      { term: 'o enjoo', means: 'the nausea', say: 'oo ayn-ZHOH-oo' },
    ],
    homework: {
      deed: 'Make a Portuguese emergency card and keep it on your phone',
      how: '1. Open a note on your phone or a card. 2. Write the three numbers: 192 SAMU, 193 bombeiros, 190 polícia. 3. Write three lines in Portuguese: Preciso de um médico. Tenho alergia a … (or Não tenho alergias). Não tomo nenhum remédio (or name yours). 4. Add your insurance’s phone number if you have one. Keep passport numbers off it, and keep the card to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'port104-12',
    title: 'Writing to a host: a message that gets a reply',
    minutes: 14,
    goals: [
      'Write a short four-part message to a host or a hotel',
      'Ask about early check-in, directions and the weather',
      'Protect yourself: what not to send and how to keep a record',
    ],
    steps: [
      {
        say: 'Oi! Last case. Marcos booked a room at a pousada, a guesthouse in Curitiba. Before he arrives he writes to the host.',
        board: {
          title: 'PORT 104 · Lesson 12: Uma mensagem',
          lines: [
            'Bom dia! Tudo bem?',
            'Eu sou Marcos. Tenho uma reserva…',
            'Chego às 6h, de ônibus.',
            'Posso fazer o check-in cedo?',
            'Muito obrigado! Um abraço.',
          ],
        },
      },
{
        say: 'In Brazil hosts, hotels and shops answer on WhatsApp, often within minutes.',
        board: {
          title: 'Onde escrever',
          lines: [
            'WhatsApp — a short message or an áudio',
            'e-mail — for longer, more formal notes',
            'Olá · Bom dia · Boa tarde · Boa noite',
            'Um abraço — best (friendly)',
            'Atenciosamente — sincerely (formal)',
          ],
        },
      },
      { say: 'A message there is short and polite, and a voice message, an áudio, is fine, too.' },
      { say: 'A good message has four parts: a greeting, who you are with your reservation, one clear question, and thanks. Keep each part to one short sentence.' },
      {
        say: 'Here is the model. Read it as the host would: greeting, name and reservation, question, thanks. Nothing else is needed on a first message.',
        board: {
          title: 'As quatro partes',
          lines: [
            '1. Bom dia! Tudo bem?',
            '2. Sou Marcos. Tenho uma reserva de 5 a 12 de março.',
            '3. Chego às 6h. Posso fazer o check-in cedo?',
            '4. Muito obrigado! Um abraço.',
            'pousada · cedo · tarde — guesthouse · early · late',
          ],
        },
      },
      { phrase: { text: 'Bom dia! Tudo bem? Eu sou o Marcos.', say: 'BOHN JEE-uh! TOO-doo BAYN? EH-oo SOH-oo oo MAR-koos', means: 'Good morning! How are you? I am Marcos.' } },
      { phrase: { text: 'Tenho uma reserva de cinco a doze de março.', say: 'TEN-yoo OO-muh heh-ZEHR-vuh jee SEEN-koo ah DOH-zee jee MAR-soo', means: 'I have a reservation from March fifth to twelfth.' } },
      { say: 'Say when you arrive with chego and the hour: Chego às seis da manhã, de ônibus.' },
      { say: 'A bus that arrives at dawn often means the room is not ready, so ask for an early check-in.' },
      { phrase: { text: 'Chego às seis da manhã, de ônibus.', say: 'SHEH-goo ahs SAYSS dah mah-NYUH (nasal), jee OH-nee-boos', means: 'I arrive at six in the morning, by bus.' } },
      {
        check: {
          ask: 'You arrive at dawn and the room may not be ready. What do you ask?',
          replies: ['O ônibus está atrasado?', 'Quanto tempo demora a viagem?', 'Posso fazer o check-in cedo?'],
          right: 2,
          why: 'Cedo is early, so posso fazer o check-in cedo? asks for an early check-in. The other two are about the bus.',
        },
      },
{
        say: 'Add one practical question. Hosts know the town and like questions.',
        board: {
          title: 'Perguntas úteis',
          lines: [
            'Como chego à pousada? — How do I get there?',
            'Vai chover? — Is it going to rain?',
            'Preciso de casaco? — Do I need a jacket?',
            'Tem Wi-Fi? · Tem estacionamento?',
            'Pode me indicar um restaurante? — Can you suggest one?',
          ],
        },
      },
      { say: 'Como chego à pousada? asks how to get there. Vai chover? and Preciso de casaco? ask about the weather. Hosts know the town and like questions.' },
      { phrase: { text: 'Preciso de casaco?', say: 'preh-SEE-zoo jee kah-ZAH-koo', means: 'Do I need a jacket?' } },
      { speak: { text: 'Como chego à pousada?', say: 'KOH-moo SHEH-goo ah poh-ZAH-duh', means: 'How do I get to the guesthouse?' } },
      { speak: { text: 'Posso fazer o check-in cedo?', say: 'POH-soo fah-ZEHR oo CHEK een SEH-doo', means: 'Can I check in early?' } },
      { speak: { text: 'Vai chover na sexta?', say: 'VY shoh-VEHR nuh SAYSS-tuh', means: 'Is it going to rain on Friday?' } },
      { say: 'Safety and ethics.' },
      { say: 'Do not send a photo of your passport or your card numbers in a chat unless the booking site asks. Be wary of a Pix deposit asked for outside the site.' },
      { say: 'Keep a record: a screenshot of the reservation and of the host’s answer. If a problem comes later, you have proof, and you can show it at the desk.' },
      {
        solve: {
          title: 'How early are you?',
          prompt: 'Marcos’s bus arrives at 6h. Check-in normally begins at 14h. How many hours early is he? Type the number.',
          answer: 8,
          unit: 'hours',
          hints: [
            'Subtract the arrival time from the check-in time.',
            '14 − 6.',
            '14 − 6 = 8.',
          ],
          solution: '14h − 6h = 8 hours. Marcos arrives oito horas antes do check-in, so asking for an early check-in is sensible.',
          after: 'Oito horas. That is why you ask.',
        },
      },
      {
        lab: {
          title: 'Reading the host’s reply',
          at: 1,
          intro: 'Come over to the juice bar. Jussara is playing the host of the pousada, and she has just answered Marcos on WhatsApp.',
          steps: [
            { do: 'Read her reply', see: 'Jussara reads aloud: “Oi, Marcos! Tudo bem? Pode chegar às 7h. De manhã está um pouco frio, traga um casaco.” She means come at seven, it is a little cold in the morning, bring a jacket.' },
            {
              do: 'Check the time',
              ask: 'What time can Marcos arrive?',
              replies: ['At seven', 'At six', 'At two'],
              right: 0,
              why: 'Pode chegar às 7h means you can arrive at seven. Six is when his bus arrives.',
            },
            {
              do: 'Check the weather',
              ask: 'Jussara says “De manhã está um pouco frio.” What should he pack?',
              replies: ['A swimsuit', 'A jacket', 'Sunscreen only'],
              right: 1,
              why: 'Frio is cold, so a casaco. Estar is used for the weather as it is now: está frio.',
            },
            {
              do: 'Sign off',
              ask: 'Marcos is a man and Sofia is a woman. How does each say thanks?',
              replies: ['Marcos: obrigado, Sofia: obrigada', 'Marcos: obrigada, Sofia: obrigado', 'Both say obrigado'],
              right: 0,
              why: 'Obrigado agrees with the speaker: a man says obrigado and a woman says obrigada.',
            },
          ],
          record: 'Write Marcos’s reply to the host in Portuguese: thanks, and confirm the time.',
          after: 'A short message, a clear answer. You can do this with any host.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I arrive at six in the morning.', accept: ['Chego às seis da manhã.', 'Eu chego às seis da manhã.', 'Chego às 6h da manhã.'], hint: 'Chego às … da manhã.' } },
      { translate: { ask: 'Write in Portuguese: Is it going to rain on Friday?', accept: ['Vai chover na sexta?', 'Vai chover na sexta-feira?', 'Vai chover sexta?'], hint: 'Vai … na sexta?' } },
      {
        listen: {
          text: 'Pode chegar às sete. A recepção abre às seis.',
          ask: 'When can you arrive?',
          replies: ['At six', 'At seven', 'At sixteen'],
          right: 1,
          why: 'Pode chegar às sete: you can arrive at seven. The desk opens at six.',
        },
      },
      {
        check: {
          ask: 'Which of these should you NOT send a host in a chat?',
          replies: ['Your arrival time', 'Your card numbers', 'Your first name', 'Your reservation dates'],
          right: 1,
          why: 'Card numbers and passport photos should not go in a chat unless the booking site asks. Name, dates and arrival time are fine.',
        },
      },
      { pause: 'Perguntas? Ask me about the four parts, early check-in, or staying safe in a chat. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: what four parts make a good first message to a host, and what should you never send?',
          look: ['greeting', 'reservation', 'question', 'thanks', 'passport', 'card'],
          model: 'A greeting, who you are with your reservation, one clear question, and thanks. Never send a passport photo or card numbers in a chat unless the booking site asks.',
        },
      },
      { say: 'Excelente. Unit 3 is done: a form, a front desk, a clinic and a message. In Unit 4 you put all of it into one project of your own.' },
    ],
    recap: [
      'A good first message has four parts: greeting, name and reservation, one clear question, thanks.',
      'Chego às seis da manhã, de ônibus. Posso fazer o check-in cedo? Como chego à pousada? Vai chover?',
      'Never send a passport photo or card numbers in a chat unless the booking site asks. Be wary of Pix deposits outside the site.',
      'Keep a screenshot of the reservation and the host’s answer. Obrigado for a man, obrigada for a woman.',
    ],
    words: [
      { term: 'a pousada', means: 'the guesthouse', say: 'ah poh-ZAH-duh' },
      { term: 'o anfitrião', means: 'the host', say: 'oo ahn-fee-tree-OW (nasal)' },
      { term: 'a mensagem', means: 'the message', say: 'ah mayn-SAH-zhayn (nasal)' },
      { term: 'o áudio', means: 'the voice message', say: 'oo OW-jee-oo' },
      { term: 'cedo / tarde', means: 'early / late', say: 'SEH-doo / TAR-jee' },
      { term: 'chegar', means: 'to arrive', say: 'sheh-GAR' },
      { term: 'a reserva', means: 'the reservation', say: 'ah heh-ZEHR-vuh' },
      { term: 'o abraço', means: 'a hug; “best” (to sign off)', say: 'oo ah-BRAH-soo' },
      { term: 'o casaco', means: 'the jacket', say: 'oo kah-ZAH-koo' },
    ],
    homework: {
      deed: 'Write a four-part message to a host in Portuguese and record it aloud',
      how: '1. Choose a pousada in Brazil on a booking site, or imagine one. 2. Write the four parts: greeting, your name and dates, your arrival time and one question, thanks and a sign-off. 3. Add one question about the weather. 4. Read it aloud, record it as a voice note to yourself, and keep both the text and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'port104-13',
    title: 'Your project: plan a one-page Portuguese travel pack',
    minutes: 14,
    goals: [
      'Choose a trip and write it down as checkable facts',
      'Split the project into five parts and four sittings',
      'List the sentences you already have and the ones you still need',
    ],
    steps: [
      {
        say: 'Oi! Unit 4 is your project.',
        board: {
          title: 'PORT 104 · Lesson 13: O pacote de viagem',
          lines: [
            '1 A viagem: route, times, price',
            '2 O hotel: a message to the host',
            '3 A saúde: an emergency card',
            '4 O tempo: weather and what to pack',
            '5 A gravação: you say it aloud, 90 seconds',
          ],
        },
      },
      { say: 'In four lessons you build something you can keep: a one-page Portuguese travel pack for a trip to Brazil, real or imagined.' },
      { say: 'A class gives you pieces. A project makes you use them together, and you end with one page and one recording to show someone.' },
      { say: 'Planning comes first. A good project is small, real and finishable: one trip, five parts, four sittings. If it is too big, cut a part.' },
      {
        say: 'Here are the four sittings.',
        board: {
          title: 'Os quatro passos',
          lines: [
            '13 · Planejar — plan the trip and the pack',
            '14 · Fazer — draft the five parts',
            '15 · Conferir — check, record, improve',
            '16 · Mostrar — finish it and show it',
          ],
        },
      },
      { say: 'Today you plan. Next you draft, then you check and improve, and last you finish and show. Put each date in your calendar now.' },
      { say: 'Choose the trip.' },
      { say: 'A real one is best, somewhere you want to go. Pick a city, dates, the number of nights and how you travel. With no trip, imagine one, but be specific.' },
      {
        say: 'Write the trip as facts. A fact is a number or a name you can check. Here is a sample for a trip from São Paulo to Rio.',
        board: {
          title: 'Os fatos da viagem',
          lines: [
            'De São Paulo para o Rio de Janeiro, de ônibus',
            'Dia 5 a dia 8 de março: três noites',
            'Ida às 22h, chegada às 4h: seis horas',
            'Passagem: R$ 95 por viagem',
            'Hotel: R$ 140 a diária',
          ],
        },
      },
      {
        say: 'Check each fact against a real source and write the source down. If a number is a guess, mark it um palpite. Never invent a fact.',
        board: {
          title: 'Fontes',
          lines: [
            'Times and prices: the carrier’s own site',
            'The hotel rate: the hotel’s own page',
            'The weather: a forecast site',
            'A guess? Write “palpite” beside it.',
            'A made-up fact that looks real misleads people.',
          ],
        },
      },
      {
        check: {
          ask: 'You do not know the hotel price yet. What is the honest thing to write in your plan?',
          replies: ['A guess marked as a guess', 'Nothing: skip the hotel', 'A number made up to look real'],
          right: 0,
          why: 'A guess marked um palpite is honest, and you can replace it later. An invented number that looks like a fact misleads people.',
        },
      },
      { say: 'Now list the sentences: ten you can already say for your trip, like Uma passagem para o Rio, por favor, and five you still need.' },
      { say: 'Privacy: leave out your passport number, your card and your home address. Name, trip and health lines are enough.' },
      { phrase: { text: 'Vou viajar para o Rio de Janeiro em março.', say: 'VOH vee-ah-ZHAR PAH-ruh oo HEE-oo jee zhah-NAY-roo ayn MAR-soo', means: 'I am going to travel to Rio de Janeiro in March.' } },
      { phrase: { text: 'A viagem demora seis horas.', say: 'ah vee-AH-zhayn (nasal) jeh-MOH-ruh SAYSS OH-rahs', means: 'The trip takes six hours.' } },
      { phrase: { text: 'Vamos ficar três noites no hotel.', say: 'VAH-moos fee-KAR TRAYSS NOY-cheess noo oh-TEHW', means: 'We will stay three nights at the hotel.' } },
      { phrase: { text: 'Meu projeto é um pacote de viagem.', say: 'MEH-oo proh-ZHEH-too EH oom pah-KOH-chee jee vee-AH-zhayn (nasal)', means: 'My project is a travel pack.' } },
      { speak: { text: 'Vou ficar três noites no Rio.', say: 'VOH fee-KAR TRAYSS NOY-cheess noo HEE-oo', means: 'I will stay three nights in Rio.' } },
      { speak: { text: 'Vou de ônibus e volto no dia oito.', say: 'VOH jee OH-nee-boos ee VOHW-too noo JEE-ah OY-too', means: 'I go by bus and come back on the eighth.' } },
      { speak: { text: 'Em março faz calor no Rio.', say: 'ayn MAR-soo FAHS kah-LOR noo HEE-oo', means: 'In March it is hot in Rio.' } },
      {
        solve: {
          title: 'Budget the trip',
          prompt: 'The sample trip has bus tickets of R$ 95 each way, ida e volta, and three nights at R$ 140 a night. How many reais is the total? Type the number.',
          answer: 610,
          unit: 'reais',
          hints: [
            'Work out the tickets: two trips of R$ 95.',
            'Tickets: 95 × 2 = 190. Hotel: 140 × 3 = 420.',
            '190 + 420 = 610.',
          ],
          solution: 'Tickets: 95 × 2 = 190. Hotel: 140 × 3 = 420. Total: 190 + 420 = 610. Seiscentos e dez reais.',
          after: 'Seiscentos e dez reais. A real budget starts from facts like these.',
        },
      },
      {
        lab: {
          title: 'The plan at the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo will read your plan back to you, and you check it as a careful traveler would.',
          steps: [
            { do: 'Show him your plan', see: 'He reads aloud: “São Paulo para o Rio, ida às 22h, chegada às 4h, passagem de R$ 95 por viagem.”' },
            {
              do: 'Check the trip time',
              ask: 'The bus leaves at 22h and arrives at 4h. How long is the trip?',
              replies: ['Quatro horas', 'Seis horas', 'Vinte e seis horas'],
              right: 1,
              why: '22h to midnight is two hours, then four more to 4h: seis horas.',
            },
            {
              do: 'Check the tickets',
              ask: 'Each way costs R$ 95 and you go and come back. What do the tickets cost?',
              replies: ['R$ 95', 'R$ 190', 'R$ 285'],
              right: 1,
              why: 'Ida e volta is two trips: 95 × 2 = 190.',
            },
            {
              do: 'Check the dates',
              ask: 'You go on 05/03 and return on 08/03. How do you say that?',
              replies: ['Do dia cinco ao dia oito de março', 'Do dia três ao dia cinco de maio', 'Do dia cinco ao dia oito de maio'],
              right: 0,
              why: 'Day first: 05/03 and 08/03 are the fifth and the eighth of March, março.',
            },
          ],
          record: 'Write the five facts of your own trip in Portuguese, and the source of each.',
          after: 'Facts you can check make a plan you can trust.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I am going to travel to Rio in March.', accept: ['Vou viajar para o Rio em março.', 'Vou viajar para o Rio de Janeiro em março.', 'Eu vou viajar para o Rio em março.'], hint: 'Vou viajar … o Rio em …' } },
      { translate: { ask: 'Write in Portuguese: The trip takes six hours.', accept: ['A viagem demora seis horas.', 'A viagem dura seis horas.', 'A viagem leva seis horas.'], hint: 'A viagem … seis horas.' } },
      {
        listen: {
          text: 'Vamos ficar três noites no hotel.',
          ask: 'How long do they stay?',
          replies: ['Three weeks', 'Three nights', 'Thirteen nights'],
          right: 1,
          why: 'Três noites is three nights. Semanas would be weeks.',
        },
      },
      {
        check: {
          ask: 'Which is the best source for the price of a bus ticket?',
          replies: ['A friend’s memory', 'The carrier’s own site', 'An old forum post'],
          right: 1,
          why: 'The carrier’s own site has the current times and prices. Memories and old posts go out of date.',
        },
      },
      { pause: 'Perguntas? Ask me about choosing a trip, the five parts, or planning the four sittings. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your plan in your own words: the trip, the five parts of the pack, and the date of each of your next three sittings.',
          example: 'Trip: São Paulo to Rio, March 5 to 8. Parts: trip card, hotel message, health card, weather, recording. Sittings: Tuesday, Thursday, Sunday.',
        },
      },
      { say: 'Good. A clear plan is half the work. Next time you draft all five parts, rough and quick.' },
    ],
    recap: [
      'The project is a one-page Portuguese travel pack: a viagem, o hotel, a saúde, o tempo and a recording.',
      'Four sittings: plan, draft, check and improve, finish and show. Put each date in your calendar.',
      'Write the trip as facts you can check, with sources. Mark a guess as um palpite. Never invent facts.',
      'Leave out passport, card and address. List ten sentences you have and five you need.',
    ],
    words: [
      { term: 'o pacote de viagem', means: 'the travel pack', say: 'oo pah-KOH-chee jee vee-AH-zhayn (nasal)' },
      { term: 'o projeto', means: 'the project', say: 'oo proh-ZHEH-too' },
      { term: 'o plano', means: 'the plan', say: 'oo PLAH-noo' },
      { term: 'a noite', means: 'the night', say: 'ah NOY-chee' },
      { term: 'ficar', means: 'to stay', say: 'fee-KAR' },
      { term: 'o palpite', means: 'a guess', say: 'oo pahw-PEE-chee' },
      { term: 'a fonte', means: 'the source', say: 'ah FOHN-chee' },
      { term: 'o fato', means: 'the fact', say: 'oo FAH-too' },
    ],
    homework: {
      deed: 'Write a one-page plan for your travel pack, with facts and sources',
      how: '1. Choose a trip in Brazil, real or imagined: city, dates, nights and how you go. 2. Look up the bus or flight time and price, the hotel rate and the usual weather, and write down each source. 3. Mark any guess as um palpite and work out the budget. 4. List ten sentences you have and five you need, and write the dates of your next three sittings. Keep the page.',
      link: 'https://www.inmet.gov.br',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'port104-14',
    title: 'Make it: draft the five parts of your pack',
    minutes: 14,
    goals: [
      'Draft the trip card, the hotel message, the health card and the weather lines',
      'Reuse patterns from Units 1 to 3 and swap in your own facts',
      'Keep every sentence short and mark what you are unsure of',
    ],
    steps: [
      {
        say: 'Oi! Today you draft. A first draft may be ugly. Use the patterns from Units 1 to 3, swap in your own facts, and keep every sentence short.',
        board: {
          title: 'PORT 104 · Lesson 14: Fazendo o pacote',
          lines: [
            '1 A viagem · 2 O hotel · 3 A saúde',
            '4 O tempo · 5 A gravação',
            'Copy a pattern, swap your facts',
            'Short sentences, one idea each',
            'Mark each doubt with a question mark',
          ],
        },
      },
      { say: 'Why a rough draft? Because a page of imperfect Portuguese can be fixed, and an empty page cannot.' },
      { say: 'Work in the order of the trip. Part one is a viagem. It is a small card: where, when, how long and how much. Five lines, no more.' },
      {
        say: 'Here is the sample card. Notice that the times and the price are written in digits and, beside them, in words, so you practice saying them.',
        board: {
          title: 'A viagem',
          lines: [
            'De São Paulo para o Rio de Janeiro',
            'Ida: dia cinco de março, às dez da noite',
            'Chego às quatro da manhã.',
            'A viagem demora seis horas.',
            'Ida e volta: cento e noventa reais',
          ],
        },
      },
      {
        say: 'Part two is o hotel.',
        board: {
          title: 'O hotel',
          lines: [
            'Bom dia! Tudo bem? Sou Ana.',
            'Tenho uma reserva de cinco a oito de março.',
            'Chego às quatro da manhã. Posso fazer o check-in cedo?',
            'Muito obrigada! Um abraço.',
            'Um problema? Desculpe incomodar, mas…',
          ],
        },
      },
      { say: 'It is the four-part message from Lesson 12: greeting, name and dates, one question, thanks. Add one line for a problem, just in case.' },
      {
        say: 'Part three is a saúde. It is your emergency card from Lesson 11, plus three dor lines from Lesson 6. Keep it to one third of the page.',
        board: {
          title: 'A saúde',
          lines: [
            '192 SAMU · 193 bombeiros · 190 polícia',
            'Preciso de um médico.',
            'Tenho alergia a … / Não tenho alergias.',
            'Estou com dor de cabeça. · Minhas costas doem.',
            'Não tomo nenhum remédio.',
          ],
        },
      },
      {
        say: 'Part four is o tempo: the weather there, one comparison with home, and what to pack.',
        board: {
          title: 'O tempo',
          lines: [
            'Em março faz calor no Rio.',
            'O Rio é … graus mais quente do que aqui.',
            'Vai chover? Preciso de guarda-chuva?',
            'Preciso de protetor solar. — sunscreen',
          ],
        },
      },
      { say: 'Use a real forecast from a weather site, and put the source on the page.' },
      {
        check: {
          ask: 'Your draft says “A viagem está no dia cinco de março.” What is the fix from Unit 2?',
          replies: ['A viagem é no dia cinco de março.', 'A viagem fica no dia cinco de março.', 'A viagem tem no dia cinco de março.'],
          right: 0,
          why: 'An event and its date take ser: a viagem é no dia cinco de março. Estar is for where a person or thing is.',
        },
      },
      { say: 'Part five is the recording: ninety seconds of you saying the pack aloud. Do it after the written parts are drafted, in the order of the page.' },
      { say: 'Do not stop to polish while you draft. If you do not know a word, write the English in brackets and move on. Lesson 15 is for checking.' },
      {
        check: {
          ask: 'Your hotel message is one long paragraph. What helps most?',
          replies: ['Add more details', 'Cut it into the four short parts', 'Write it in English'],
          right: 1,
          why: 'Four short parts, one idea each, are easier to write, to say and for a host to answer.',
        },
      },
      { phrase: { text: 'Chego às quatro da manhã.', say: 'SHEH-goo ahs KWAH-troo dah mah-NYUH (nasal)', means: 'I arrive at four in the morning.' } },
      { phrase: { text: 'O Rio é mais quente do que aqui.', say: 'oo HEE-oo EH MYSS KEN-chee doo kee ah-KEE', means: 'Rio is hotter than here.' } },
      { phrase: { text: 'Preciso de protetor solar.', say: 'preh-SEE-zoo jee proh-teh-TOR soh-LAR', means: 'I need sunscreen.' } },
      { phrase: { text: 'Tenho uma reserva de cinco a oito de março.', say: 'TEN-yoo OO-muh heh-ZEHR-vuh jee SEEN-koo ah OY-too jee MAR-soo', means: 'I have a reservation from March fifth to eighth.' } },
      { speak: { text: 'A viagem demora seis horas.', say: 'ah vee-AH-zhayn (nasal) jeh-MOH-ruh SAYSS OH-rahs', means: 'The trip takes six hours.' } },
      { speak: { text: 'Vai chover no Rio?', say: 'VY shoh-VEHR noo HEE-oo', means: 'Is it going to rain in Rio?' } },
      { speak: { text: 'Um abraço e até logo!', say: 'oom ah-BRAH-soo ee ah-TEH LOH-goo', means: 'A hug, and see you soon!' } },
      {
        solve: {
          title: 'How much warmer?',
          prompt: 'Your home forecast is 8 degrees and Rio’s is 31 degrees. How many degrees warmer is Rio? Type the number.',
          answer: 23,
          unit: 'degrees',
          hints: [
            'Take the smaller temperature away from the larger one.',
            '31 − 8.',
            '31 − 8 = 23.',
          ],
          solution: '31 − 8 = 23. O Rio é vinte e três graus mais quente do que aqui.',
          after: 'Vinte e três graus. Now that sentence is real data, not a drill.',
        },
      },
      {
        lab: {
          title: 'Telling Jussara about your trip',
          at: 1,
          intro: 'Come over to the juice bar. Jussara wants to hear about your trip, and it is a good test of your draft, said aloud.',
          steps: [
            { do: 'Tell her where you are going', see: 'You say “Vou viajar para o Rio em março.” Jussara: “Que legal! Quanto tempo demora a viagem?”' },
            {
              do: 'Answer her question',
              ask: 'The trip takes six hours. How do you answer?',
              replies: ['A viagem demora seis horas.', 'A viagem é seis horas hoje.', 'A viagem está seis horas.'],
              right: 0,
              why: 'Demorar is the verb for taking time: a viagem demora seis horas. Ser and estar do not carry that meaning.',
            },
            { do: 'Hear her next question', see: 'Jussara asks: “Onde você vai ficar?” That asks where you will stay.' },
            {
              do: 'Say where you will stay',
              ask: 'You will stay three nights at a guesthouse. Which answer is right?',
              replies: ['Estou ficar pousada três.', 'Vou ficar três pousadas numa noite.', 'Vou ficar três noites numa pousada.'],
              right: 2,
              why: 'Vou ficar plus an amount of time and the place: três noites numa pousada. The others scramble the words.',
            },
          ],
          record: 'Write your answers to Jussara’s two questions in Portuguese, using your own trip.',
          after: 'Saying it aloud shows you where a sentence still trips you. Note those spots for Lesson 15.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I will stay three nights at the hotel.', accept: ['Vou ficar três noites no hotel.', 'Vamos ficar três noites no hotel.', 'Vou ficar no hotel três noites.'], hint: 'Vou ficar … noites no hotel.' } },
      { translate: { ask: 'Write in Portuguese: Rio is hotter than here.', accept: ['O Rio é mais quente do que aqui.', 'O Rio é mais quente que aqui.', 'Rio é mais quente do que aqui.'], hint: 'O Rio é … quente …' } },
      {
        listen: {
          text: 'Preciso de protetor solar e de um guarda-chuva.',
          ask: 'What does the speaker need?',
          replies: ['A jacket and a towel', 'Sunscreen and an umbrella', 'A ticket and a room'],
          right: 1,
          why: 'Protetor solar is sunscreen and guarda-chuva is an umbrella.',
        },
      },
      { pause: 'Perguntas? Ask me about any part of the pack, a pattern to copy, or a sentence that will not come. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why is it better to draft first and check later, instead of polishing as you go?',
          look: ['draft', 'check', 'finish', 'polish', 'later'],
          model: 'Drafting fast gets the whole pack on the page, so you can see what is missing. Checking later lets you fix patterns of mistakes at once. Polishing as you go is slow and can leave you with half a pack.',
        },
      },
      { say: 'Boa. You now have five rough parts. Next time you check them, record them and make version two.' },
    ],
    recap: [
      'Draft in the order of the trip: a viagem, o hotel, a saúde, o tempo, then the recording.',
      'Copy patterns from Units 1 to 3 and swap in your own facts. Write numbers as digits and in words.',
      'Keep sentences short and mark doubts. Do not polish while you draft: Lesson 15 is for checking.',
      'Saying a part aloud, as to Jussara, shows where a sentence still trips you.',
    ],
    words: [
      { term: 'o rascunho', means: 'the draft', say: 'oo hahs-KOO-nyoo' },
      { term: 'o protetor solar', means: 'sunscreen', say: 'oo proh-teh-TOR soh-LAR' },
      { term: 'a previsão', means: 'the forecast', say: 'ah preh-vee-ZOW (nasal)' },
      { term: 'um problema', means: 'a problem', say: 'oom proh-BLEH-muh' },
      { term: 'logo', means: 'soon', say: 'LOH-goo' },
      { term: 'a gravação', means: 'the recording', say: 'ah grah-vah-SOW (nasal)' },
      { term: 'a página', means: 'the page', say: 'ah PAH-zhee-nuh' },
      { term: 'aqui', means: 'here', say: 'ah-KEE' },
    ],
    homework: {
      deed: 'Draft parts one to four of your travel pack in one document',
      how: '1. Open a document and make four headings: A viagem, O hotel, A saúde, O tempo. 2. Under each, draft the lines from today’s boards with your own facts: five for the trip, four short parts for the hotel message, the emergency lines, and the weather lines with a real forecast. 3. Write numbers in digits and in words. 4. Mark anything you doubt with a question mark, and save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'port104-15',
    title: 'Check and improve: errors, reading aloud and feedback',
    minutes: 14,
    goals: [
      'Check a draft with a ten-point list taken from Units 1 to 3',
      'Read it aloud, record it and find what to change',
      'Get feedback safely and fix the top three errors',
    ],
    steps: [
      {
        say: 'Oi! A draft is not a finished pack. Today you check it as a careful translator would: errors first, then your ears, then another person.',
        board: {
          title: 'PORT 104 · Lesson 15: Conferir',
          lines: [
            'A ten-point checklist',
            'Read it aloud and record it',
            'Ask one real person',
            'Fix the top three errors',
            'Make version 2',
          ],
        },
      },
      { say: 'Start with the checklist. It has ten questions. Each comes from a trap in Units 1 to 3, so you already know how to answer every one.' },
      {
        say: 'The first five. Go through your draft once for each question, with a pencil. Do not try to check everything in a single read.',
        board: {
          title: 'A lista de conferência (1–5)',
          lines: [
            '1 Accents and nasals: não, mão, ônibus, é',
            '2 Gender: a mão, o pé, a viagem, o hotel',
            '3 Ser or estar? Event, time, place, clothes',
            '4 Dor de or dor no/na? Doem for plurals',
            '5 Times: à uma, às duas; words beside digits',
          ],
        },
      },
      {
        say: 'The second five: dates, numbers, comparisons, politeness and privacy. Tick each one on your draft before you move to the next.',
        board: {
          title: 'A lista de conferência (6–10)',
          lines: [
            '6 Dates: day first; dia primeiro for the 1st',
            '7 Numbers: digits and words match',
            '8 Comparing: mais de + number, do que + thing',
            '9 Politeness: Desculpe, Pode, Poderia',
            '10 Private data: no passport or card numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft says “A reunião é no sábado” and “Ele é de camiseta azul.” Which checklist item catches the second sentence?',
          replies: ['Gender', 'Ser or estar: clothes take estar de', 'Dates', 'Numbers'],
          right: 1,
          why: 'Clothes worn today take estar de: ele está de camiseta azul. The first sentence is right, since an event takes ser.',
        },
      },
      {
        check: {
          ask: 'Your draft says “Custa mais do que cem reais.” What should it be?',
          replies: ['Custa mais que de cem reais.', 'Custa mais de cem reais.', 'Custa mais do de cem reais.'],
          right: 1,
          why: 'Before a number the standard choice is mais de: custa mais de cem reais. Do que is for comparing two things.',
        },
      },
      {
        say: 'Count your mistakes by kind, not by sentence. If many errors are ser or estar, study that first. Fixing a pattern fixes many sentences.',
        board: {
          title: 'Contar por tipo',
          lines: [
            'ser or estar: 5 errors',
            'accents: 4 errors',
            'dates: 2 errors · gender: 1 error',
            'The biggest kind: study it first',
            'Fix patterns, not single sentences',
          ],
        },
      },
      { say: 'Now read it aloud.' },
      { say: 'Your ear finds what your eye misses: a word you cannot say, a sentence that is too long, a number you are unsure of. Mark every stumble.' },
      { say: 'Record yourself reading the whole pack, about ninety seconds.' },
      { say: 'Listen once and write down three things to change. Do not judge yourself, just note them.' },
      { say: 'Then ask a real person.' },
      { say: 'A Portuguese speaker, a teacher or a language partner will do. Ask one thing: Isso soa natural? Then ask for the one thing to fix.' },
      { say: 'Be careful where you ask.' },
      { say: 'Share the pack, not personal data, and send nothing to a stranger that you would not post. A friend or a teacher is the safest choice.' },
      { say: 'If you know no one, compare your sentences with the lessons’ own examples and check each word in a dictionary.' },
      { say: 'It is slower, but it works, and you learn from it.' },
      { say: 'Then fix only the top three. Perfection is a trap. Three real fixes make version two clearly better, and seeing that keeps you going.' },
      { phrase: { text: 'Isso soa natural?', say: 'EE-soo SOH-uh nah-too-RAHW', means: 'Does that sound natural?' } },
      { phrase: { text: 'Pode corrigir meu texto, por favor?', say: 'POH-jee koh-hee-ZHEER MEH-oo TEHS-too poor fah-VOR', means: 'Can you correct my text, please?' } },
      { phrase: { text: 'Como se diz isso em português?', say: 'KOH-moo see JEESS EE-soo ayn por-too-GAYSS', means: 'How do you say this in Portuguese?' } },
      { phrase: { text: 'Obrigado pela correção.', say: 'oh-bree-GAH-doo PEH-luh koh-heh-SOW (nasal)', means: 'Thank you for the correction.' } },
      { speak: { text: 'Pode repetir mais devagar, por favor?', say: 'POH-jee heh-peh-CHEER MYSS jeh-vah-GAR poor fah-VOR', means: 'Can you repeat more slowly, please?' } },
      { speak: { text: 'Isso soa natural?', say: 'EE-soo SOH-uh nah-too-RAHW', means: 'Does that sound natural?' } },
      { speak: { text: 'Estou estudando português.', say: 'ees-TOH ees-too-DAN-doo por-too-GAYSS', means: 'I am studying Portuguese.' } },
      {
        solve: {
          title: 'Count the errors by kind',
          prompt: 'You found 12 errors in your draft: 5 are ser or estar, 4 are accents, 2 are dates and 1 is gender. How many are NOT about ser or estar? Type the number.',
          answer: 7,
          unit: 'errors',
          hints: [
            'Add up the kinds other than ser or estar.',
            '4 + 2 + 1.',
            'Or take 5 from 12: 7.',
          ],
          solution: '4 accents + 2 dates + 1 gender = 7. Also 12 − 5 = 7. Still, ser or estar is the biggest kind, so study it first.',
          after: 'Seven others, but five of one kind. That tells you where to study.',
        },
      },
      {
        lab: {
          title: 'The error hunt',
          at: 0,
          intro: 'Come over to the demonstration table. Four cards lie there, each with a sentence from someone’s draft, and each has one mistake.',
          steps: [
            { do: 'Read the first card', see: 'It says: “Estou com dor no cabeça desde ontem.” Something is off.' },
            {
              do: 'Fix the first card',
              ask: 'Which version is right?',
              replies: ['Estou com dor de cabeça desde ontem.', 'Estou com dor da cabeça desde ontem.', 'Estou dor de cabeça desde ontem.'],
              right: 0,
              why: 'Dor de cabeça is the fixed phrase, one of the six, so it takes de, not no or da. Estou com is needed before dor.',
            },
            { do: 'Read the second card', see: 'It says: “A festa está no sábado.” Think about Unit 2.' },
            {
              do: 'Fix the second card',
              ask: 'Which version is right?',
              replies: ['A festa tem no sábado.', 'A festa é no sábado.', 'A festa fica sábado ontem.'],
              right: 1,
              why: 'An event takes ser, even with a date: a festa é no sábado.',
            },
            { do: 'Read the third card', see: 'It says: “O ônibus sai às uma da tarde.” Count the o’clock.' },
            {
              do: 'Fix the third card',
              ask: 'Which version is right?',
              replies: ['O ônibus sai ao uma da tarde.', 'O ônibus sai às um da tarde.', 'O ônibus sai à uma da tarde.'],
              right: 2,
              why: 'One o’clock is singular: à uma. From two on it is às duas, às três.',
            },
          ],
          record: 'List the three fixes in Portuguese and, for each, the number of the checklist item it came from.',
          after: 'Every mistake had a rule you already knew. That is what a checklist is for.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Can you correct my text, please?', accept: ['Pode corrigir meu texto, por favor?', 'Pode corrigir o meu texto, por favor?', 'Você pode corrigir meu texto, por favor?'], hint: 'Pode … meu texto, por favor?' } },
      { translate: { ask: 'Write in Portuguese: Can you repeat more slowly, please?', accept: ['Pode repetir mais devagar, por favor?', 'Pode repetir devagar, por favor?', 'Pode falar mais devagar, por favor?'], hint: 'Pode … mais devagar, por favor?' } },
      {
        listen: {
          text: 'Está muito bom. Só a data está errada.',
          ask: 'What does the speaker say?',
          replies: ['It is very bad; everything is wrong', 'It is very good; only the price is wrong', 'It is very good; only the date is wrong'],
          right: 2,
          why: 'Muito bom is very good, and só a data está errada is only the date is wrong.',
        },
      },
      { pause: 'Perguntas? Ask me about the checklist, feedback or any error you cannot find. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your top three kinds of errors from your own draft, and the rule that fixes each one.',
          example: '1. Ser or estar with events: events take ser. 2. Dor de or dor no. 3. Accents on ônibus and não.',
        },
      },
      { say: 'Ótimo. You now know where your Portuguese is strong and where it needs work. Next, you finish and show your pack.' },
    ],
    recap: [
      'Check with ten questions: accents, gender, ser or estar, dor, times, dates, numbers, comparing, politeness, privacy.',
      'Count errors by kind and fix the top three. Fixing a pattern fixes many sentences.',
      'Read aloud and record. Your ears find what your eyes miss.',
      'Ask one real person, Isso soa natural?, and share the pack, never personal data.',
    ],
    words: [
      { term: 'conferir', means: 'to check', say: 'kohn-feh-REER' },
      { term: 'corrigir', means: 'to correct', say: 'koh-hee-ZHEER' },
      { term: 'o erro', means: 'the mistake', say: 'oo EH-hoo' },
      { term: 'natural', means: 'natural', say: 'nah-too-RAHW' },
      { term: 'devagar', means: 'slowly', say: 'jeh-vah-GAR' },
      { term: 'repetir', means: 'to repeat', say: 'heh-peh-CHEER' },
      { term: 'o texto', means: 'the text', say: 'oo TEHS-too' },
      { term: 'a correção', means: 'the correction', say: 'ah koh-heh-SOW (nasal)' },
    ],
    homework: {
      deed: 'Check, record and improve your travel pack, then save version 2',
      how: '1. Go through the ten-point checklist on your draft, one question at a time, and mark every error. 2. Count the errors by kind and pick the top three. 3. Record yourself reading the pack for about ninety seconds and note three places to improve. 4. Ask one trusted person, or check against the lessons’ examples. 5. Fix the draft, save it as version 2 beside the first, and keep both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'port104-16',
    title: 'Finish and show: your pack, your résumé line, what next',
    minutes: 14,
    goals: [
      'Put the pack on one clean page, with a recording to match',
      'Name your Portuguese honestly on a résumé and in an interview',
      'Choose what to study next',
    ],
    steps: [
      {
        say: 'Oi! Last lesson. Today you finish the pack on one page and learn to show it honestly: on a résumé, in a portfolio and in conversation.',
        board: {
          title: 'PORT 104 · Lesson 16: Mostrar',
          lines: [
            'One page: trip · hotel · health · weather',
            'A 90-second recording',
            'A résumé line, honest and specific',
            'A 30-second answer for an interview',
            'What to study next',
          ],
        },
      },
      {
        say: 'Layout first. One page, four blocks, clear headings, short lines and plenty of white space. Put your name and the date at the top.',
        board: {
          title: 'A página',
          lines: [
            'Pacote de viagem — Rio de Janeiro, março',
            '1 A viagem — five lines',
            '2 O hotel — the four-part message',
            '3 A saúde — numbers and allergy lines',
            '4 O tempo — forecast, comparison, what to pack',
          ],
        },
      },
      { say: 'Save it as a PDF with a clear name, like pacote-de-viagem-rio.pdf. A PDF looks the same on every screen and is easy to send or add to a portfolio.' },
      { say: 'Privacy once more. Look at the page as a stranger would: no passport or card number, no home address, no phone number you do not want public.' },
      { say: 'The recording is your proof of speaking.' },
      { say: 'Record again from the final page, aim for ninety seconds, and listen back. Slower and clear beats fast and muddy.' },
      {
        say: 'Now the résumé. Put it under Languages and name your level honestly. Many résumés use the CEFR scale, A1 to C2. You are around A1 to A2.',
        board: {
          title: 'No currículo',
          lines: [
            'Languages',
            'Portuguese (Brazilian) — beginner (self-assessed)',
            'Can handle travel, hotel and simple health situations',
            'Project: one-page travel pack and recording',
            'Never write “fluent” if you are not.',
          ],
        },
      },
      { say: 'Self-assessed says nobody tested you, and that is honest.' },
      { say: 'Brazil also has an official exam, Celpe-Bras, for Portuguese as a foreign language. It is a later goal.' },
      { say: 'In a portfolio, show the PDF, the recording and one sentence about what you learned.' },
      { say: 'A portfolio is evidence, so a clear page matters more than a long story.' },
      {
        say: 'In an interview someone may ask about your Portuguese. Answer in thirty seconds: what you studied, what you made, what you can do and what is next.',
        board: {
          title: 'Sua resposta em trinta segundos',
          lines: [
            'I study Brazilian Portuguese.',
            'I built a travel pack: tickets, hotel, health, weather.',
            'I can handle simple travel and clinic situations.',
            'Next I am learning to tell what happened.',
            'Estou aprendendo português do Brasil.',
          ],
        },
      },
      { say: 'A word you may use: sei, from saber, means I know how to.' },
      { say: 'Sei pedir ajuda, I know how to ask for help. It is a short, honest way to say what you can do.' },
      { say: 'What next? PORT 201 teaches the past tense. Keep a habit: ten minutes a day, and one short message a week to a real Portuguese speaker.' },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has finished PORT 101 to 104?',
          replies: ['Portuguese: fluent', 'Portuguese: native-level', 'Portuguese (Brazilian): beginner; handles simple travel situations'],
          right: 2,
          why: 'Beginner, with what you can do, is true and specific. Fluent and native-level overstate it, and an interviewer will notice.',
        },
      },
      {
        check: {
          ask: 'You want to share your pack online. What should you remove first?',
          replies: ['The weather lines', 'Passport, card and address details', 'The headings'],
          right: 1,
          why: 'Passport, card and address details are private and can be misused. The weather lines and headings are harmless.',
        },
      },
      {
        check: {
          ask: 'What is the best answer to “How good is your Portuguese?” in an interview?',
          replies: ['A short honest answer: level, what I made, what is next', 'I am nearly fluent', 'I cannot say anything'],
          right: 0,
          why: 'Level, a real example and a next step is honest and memorable. Overclaiming invites a test you may fail.',
        },
      },
      { phrase: { text: 'Estou aprendendo português do Brasil.', say: 'ees-TOH ah-prayn-DEN-doo por-too-GAYSS doo brah-ZEEW', means: 'I am learning Brazilian Portuguese.' } },
      { phrase: { text: 'Sei pedir ajuda em português.', say: 'SAY peh-JEER ah-ZHOO-duh ayn por-too-GAYSS', means: 'I know how to ask for help in Portuguese.' } },
      { phrase: { text: 'Tenho um pacote de viagem.', say: 'TEN-yoo oom pah-KOH-chee jee vee-AH-zhayn (nasal)', means: 'I have a travel pack.' } },
      { phrase: { text: 'Vou estudar todos os dias.', say: 'VOH ees-too-DAR TOH-doos oos JEE-ahs', means: 'I will study every day.' } },
      { speak: { text: 'Estou aprendendo português do Brasil.', say: 'ees-TOH ah-prayn-DEN-doo por-too-GAYSS doo brah-ZEEW', means: 'I am learning Brazilian Portuguese.' } },
      { speak: { text: 'Sei comprar uma passagem e pedir ajuda.', say: 'SAY kohm-PRAR OO-muh pah-SAH-zhayn (nasal) ee peh-JEER ah-ZHOO-duh', means: 'I know how to buy a ticket and ask for help.' } },
      { speak: { text: 'Vou estudar todos os dias.', say: 'VOH ees-too-DAR TOH-doos oos JEE-ahs', means: 'I will study every day.' } },
      {
        lab: {
          title: 'Showing your pack to Jussara',
          at: 1,
          intro: 'Come over to the juice bar. Jussara will be your first audience: you hand her your page and play the recording.',
          steps: [
            { do: 'Hand her the page', see: 'Jussara reads the title aloud: “Pacote de viagem, Rio de Janeiro.” She smiles. “Que legal! O que é isso?”' },
            {
              do: 'Say what it is',
              ask: 'Which sentence tells her what the page is?',
              replies: ['É uma conta de hotel.', 'É um pacote de viagem.', 'É uma passagem de ida e volta.'],
              right: 1,
              why: 'It is a travel pack: um pacote de viagem. A conta is a bill and a passagem is a ticket.',
            },
            {
              do: 'Answer about your level',
              ask: 'She asks how good your Portuguese is. Which answer is honest?',
              replies: ['Sou fluente.', 'Não sei nada.', 'Estou aprendendo; sei viajar e pedir ajuda.'],
              right: 2,
              why: 'Estou aprendendo plus what you can do is honest and specific. Fluent overclaims, and não sei nada undersells you.',
            },
            { do: 'Play the recording', see: 'She listens to your ninety seconds, nodding. “Muito bom! Um pouco mais devagar e fica perfeito,” she says.' },
            {
              do: 'Take her advice',
              ask: 'What advice did Jussara give?',
              replies: ['Speak louder', 'Speak a bit more slowly', 'Change the trip'],
              right: 1,
              why: 'Mais devagar is more slowly. That is a good note for a next recording.',
            },
          ],
          record: 'Write what you will say about your pack to a real person: one sentence on what it is and one on what you can do.',
          after: 'You made something real and you can say what it is. That is a finished project.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I am learning Brazilian Portuguese.', accept: ['Estou aprendendo português do Brasil.', 'Estou aprendendo português brasileiro.', 'Eu estou aprendendo português do Brasil.', 'Estou estudando português do Brasil.'], hint: 'Estou … português do Brasil.' } },
      { translate: { ask: 'Write in Portuguese: I will study every day.', accept: ['Vou estudar todos os dias.', 'Eu vou estudar todos os dias.', 'Vou estudar todo dia.'], hint: 'Vou estudar … os dias.' } },
      {
        listen: {
          text: 'Tenho um pacote de viagem e uma gravação.',
          ask: 'What does the speaker have?',
          replies: ['A ticket and a bill', 'A jacket and an umbrella', 'A travel pack and a recording'],
          right: 2,
          why: 'Pacote de viagem is a travel pack, and gravação is a recording.',
        },
      },
      { pause: 'Perguntas? Ask me about the résumé line, the portfolio, interviews or what to study next. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your thirty-second answer about your Portuguese, in English or Portuguese: level, what you made, what you can do, what is next.',
          example: 'I study Brazilian Portuguese. I built a travel pack with tickets, a hotel message, a health card and weather. I can handle simple travel situations. Next: the past tense.',
        },
      },
      { say: 'Parabéns! You finished PORT 104 and a project of your own. Até a próxima aula, e boa viagem!' },
    ],
    recap: [
      'Put the pack on one clean PDF page with four blocks, and make a ninety-second recording to match it.',
      'On a résumé: Portuguese (Brazilian), beginner, self-assessed, with what you can do. Never write fluent.',
      'In an interview, answer in thirty seconds: level, what you made, what you can do, what is next.',
      'Next: PORT 201 for the past tense, a daily habit, and a weekly message to a real speaker.',
    ],
    words: [
      { term: 'o currículo', means: 'the résumé', say: 'oo koo-HEE-koo-loo' },
      { term: 'o idioma', means: 'the language', say: 'oo ee-jee-OH-muh' },
      { term: 'o nível', means: 'the level', say: 'oo NEE-vehw' },
      { term: 'aprender', means: 'to learn', say: 'ah-prayn-DEHR' },
      { term: 'estudar', means: 'to study', say: 'ees-too-DAR' },
      { term: 'saber', means: 'to know (how to)', say: 'sah-BEHR' },
      { term: 'todos os dias', means: 'every day', say: 'TOH-doos oos JEE-ahs' },
      { term: 'a entrevista', means: 'the interview', say: 'ah ayn-treh-VEES-tuh' },
    ],
    homework: {
      deed: 'Finish your travel pack as a PDF and show it to one person',
      how: '1. Lay the pack out on one page with your name, the date and four headed blocks, and save it as a PDF. 2. Record the final ninety-second reading and listen back once. 3. Write your résumé line and your thirty-second interview answer. 4. Show the PDF and the recording to one person, such as a friend, a teacher or a language partner, and save everything in a folder called Portfolio.',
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
  {
    ask: 'A board row reads “CURITIBA · 23h40 · plataforma 5 · embarque.” What does it tell you?',
    replies: ['The bus to Curitiba is canceled', 'The bus to Curitiba is late', 'The bus to Curitiba is boarding at platform 5', 'The bus from Curitiba arrives at 11:40 a.m.'],
    right: 2,
    why: 'Embarque is boarding, 23h40 is eleven forty at night and the bus goes to Curitiba from platform 5.',
  },
  {
    ask: 'A bus leaves at 22h and arrives at 6h the next morning. How long does the trip take?',
    replies: ['Eight hours', 'Sixteen hours', 'Six hours', 'Four hours'],
    right: 0,
    why: '22h to midnight is two hours and midnight to 6h is six more: eight hours. A viagem demora oito horas.',
  },
  {
    ask: 'A form shows the date 04/09. In Brazil, which date is it?',
    replies: ['April ninth', 'September fourth', 'September ninth', 'April fourth'],
    right: 1,
    why: 'Brazil writes the day first: 04/09 is dia quatro de setembro, September fourth.',
  },
  {
    ask: 'Which sentence says that your hand hurts?',
    replies: ['Estou com dor no mão.', 'Estou com dor de mão.', 'Estou com dor nos mão.', 'Estou com dor na mão.'],
    right: 3,
    why: 'Mão is feminine, so dor na mão. It is not one of the six fixed dor de words.',
  },
  {
    ask: 'Today is Friday and your cough began on Tuesday. Which sentence is right?',
    replies: ['Estou com tosse desde três dias.', 'Estou com tosse há três dias.', 'Estou com tosse há terça.', 'Estou com tosse desde três.'],
    right: 1,
    why: 'Há counts a length of time: há três dias. Desde needs a starting point, like desde terça.',
  },
  {
    ask: 'Which sentence is right for “The party is at Ana’s house”?',
    replies: ['A festa está na casa da Ana.', 'A festa tem na casa da Ana.', 'A festa é na casa da Ana.', 'A festa são na casa da Ana.'],
    right: 2,
    why: 'An event takes ser, even with a place: a festa é na casa da Ana. Estar is for where a person or a thing is.',
  },
  {
    ask: 'A flight costs “___ quatrocentos reais,” in the sense of more than 400. Which words fit?',
    replies: ['mais do que', 'mais de', 'mais para', 'mais a'],
    right: 1,
    why: 'Before a number the standard choice is mais de: mais de quatrocentos reais. Do que compares two things.',
  },
  {
    ask: 'At a hotel desk your shower does not work. Which request is polite and clear?',
    replies: ['Conserte o chuveiro agora!', 'O chuveiro é quebrado, né?', 'Chuveiro, problema, quarto.', 'Desculpe incomodar, mas o chuveiro não funciona. Pode consertar hoje?'],
    right: 3,
    why: 'A polite opening, the problem and a request with pode make a message anyone can act on.',
  },
  {
    ask: 'A traveler in Brazil has a serious emergency and needs an ambulance. Which number should be called?',
    replies: ['192', '190', '193', '112'],
    right: 0,
    why: '192 is the SAMU ambulance. 193 is the fire department and 190 is the police.',
  },
  {
    ask: 'In your travel pack project you add a note about a hotel price you are unsure of. What is the honest way to write it?',
    replies: ['Leave it out of the plan', 'Write a number that looks real', 'Mark it um palpite, a guess', 'Copy a price from another city'],
    right: 2,
    why: 'A guess marked as a guess is honest and can be replaced later. An invented fact that looks real misleads people.',
  },
];
