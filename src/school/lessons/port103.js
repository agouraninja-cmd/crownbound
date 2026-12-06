// PORT 103 — Getting Things Done. Professor Thaís Vasconcelos, the Veranda Room,
// the Portuguese House (Manytongues, the Language Campus). The room speaks pt-BR.
// The third Portuguese class, in the Portuguese of Brazil: shopping at the
// street market (quanto custa, kilos and dozens, the hundreds and thousands,
// reais and centavos, paying with Pix, card or cash); asking the way with onde
// fica and following directions, with the contractions no, na, do and da; plans
// and invitations with ir + an infinitive, the months and dates; and querer,
// poder and ter que with an infinitive. The stations: the demonstration table
// (0), the juice bar with Jussara (1), the ticket window with Seu Raimundo (2).
//
// Pronunciation lines ("say") follow PORT 101 and 102: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that starts
// a word, or rr, is written "h"; an l that ends a syllable is a w sound. The
// numbers 0–100 were PORT 101's; the present tense of regular verbs, the time
// and the days were PORT 102's. Only whole reais are typed in a problem (the
// answer box ignores commas). The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about big numbers, kilos and dozens, or paying at a market. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about no, na, do and da, or any direction. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about ir, dates or how to invite someone. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about querer, poder or ter que. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port103-1',
    title: 'Na feira: quanto custa? and big numbers',
    minutes: 14,
    goals: [
      'Ask what something costs and understand the answer',
      'Say and read the hundreds and thousands, and prices in reais',
      'Buy by the kilo or the dozen and pay with Pix, card or cash',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to PORT 103. Today we go shopping, because the Brazilian street market, the feira, is the best classroom in the country.',
        board: {
          title: 'PORT 103 · Lesson 1: Na feira',
          lines: [
            'Quanto custa? — how much is it?',
            'The hundreds and thousands: 200, 500, 1.000',
            'Quilo, dúzia, cada: how things are sold',
            'Paying: Pix, cartão, dinheiro',
          ],
        },
      },
      { say: 'A feira is an open-air market. In many cities it moves to a different street each day, with fruit, fish and vendors calling out prices.' },
      {
        say: 'The question you need most is quanto custa. Use custa for one thing and custam for several things.',
        board: {
          title: 'Quanto custa? Quanto custam?',
          lines: [
            'Quanto custa a manga? — one thing: custa',
            'Quanto custam as bananas? — many things: custam',
            'Quanto é? / Quanto fica? — how much is it all?',
            'custa = KOOS-tuh · custam = KOOS-tow (nasal)',
          ],
        },
      },
      { phrase: { text: 'Quanto custa a manga?', say: 'KWAN-too KOOS-tuh ah MAN-guh', means: 'How much is the mango?' } },
      { phrase: { text: 'Quanto custam as bananas?', say: 'KWAN-too KOOS-tow (nasal) ahs bah-NAH-nahs', means: 'How much are the bananas?' } },
      { say: 'The vendor answers with a price and how it is sold. Learn these three: o quilo is the kilo, a dúzia is the dozen and cada is each.' },
      {
        say: 'Fruit and vegetables are sold by the quilo, eggs by the dúzia, a pineapple cada. Meio quilo is half a kilo, and meia dúzia is six.',
        board: {
          title: 'How things are sold',
          lines: [
            'seis reais o quilo — six reais a kilo',
            'sete reais a dúzia — seven reais a dozen',
            'nove reais cada — nine reais each',
            'meio quilo · meia dúzia · duzentos gramas',
          ],
        },
      },
      { phrase: { text: 'Seis reais o quilo.', say: 'SAYSS heh-AYSS oo KEE-loo', means: 'Six reais a kilo.' } },
      { speak: { text: 'Quanto custa o abacaxi?', say: 'KWAN-too KOOS-tuh oo ah-bah-kah-SHEE', means: 'How much is the pineapple?' } },
      {
        check: {
          ask: 'You point at several oranges. Which question is right?',
          replies: ['Quanto custa as laranjas?', 'Quanto custam as laranjas?', 'Quanto custam a laranja?'],
          right: 1,
          why: 'Laranjas is plural, so the verb is plural too: custam. Custa goes with one thing, like a laranja.',
        },
      },
      {
        say: 'Now the big numbers. You know up to cem from PORT 101. The hundreds are new, and most of them end in -centos.',
        board: {
          title: 'Os números 100–1.000',
          lines: [
            '100 cem · 101 cento e um · 150 cento e cinquenta',
            '200 duzentos · 300 trezentos · 400 quatrocentos',
            '500 quinhentos · 600 seiscentos · 700 setecentos',
            '800 oitocentos · 900 novecentos',
            '1.000 mil · 1.200 mil e duzentos · 2.000 dois mil',
          ],
        },
      },
      { say: 'Three rules. Exactly 100 is cem, and 101 to 199 is cento. An e joins the pieces: duzentos e cinquenta is 250. And mil never changes: dois mil.' },
      { say: 'After mil, an e comes only before a round hundred: mil e duzentos for 1.200, but mil duzentos e cinquenta for 1.250.' },
      { phrase: { text: 'duzentos e cinquenta reais', say: 'doo-ZEN-toos ee seen-KWEN-tuh heh-AYSS', means: 'two hundred fifty reais' } },
      { say: 'From 200 up, the hundreds agree with what they count: duzentos reais, but duzentas laranjas. Remember laranja is feminine.' },
      { speak: { text: 'quinhentos e vinte', say: 'keen-YEN-toos ee VEEN-chee', means: 'five hundred twenty' } },
      {
        check: {
          ask: 'A taxi driver says “trezentos e quinze reais.” How much is that?',
          replies: ['R$ 315', 'R$ 135', 'R$ 3.015'],
          right: 0,
          why: 'Trezentos is 300, and quinze is 15, joined by e: 315. Cento e trinta e cinco would be 135.',
        },
      },
      {
        solve: {
          title: 'Read the number',
          prompt: 'A sign at the feira says “quinhentos e quarenta e dois gramas”. Type the number in digits.',
          answer: 542,
          unit: 'grams',
          hints: [
            'Quinhentos is 500. Then quarenta is 40 and dois is 2.',
            'Add the pieces: 500 + 40 + 2.',
            'The answer is five hundred forty-two.',
          ],
          solution: 'Quinhentos = 500, quarenta = 40, dois = 2. 500 + 40 + 2 = 542 grams: a little more than half a kilo.',
          after: 'Quinhentos gramas is half a kilo, so you will hear it a lot.',
        },
      },
      {
        say: 'Money. One real is um real, and many are reais. A real has 100 centavos. In Brazil the comma is the decimal point and the dot marks thousands.',
        board: {
          title: 'Reais e centavos',
          lines: [
            'R$ 12,50 = doze reais e cinquenta centavos',
            'Said fast: doze e cinquenta',
            'R$ 1.250,00 = mil duzentos e cinquenta reais',
            'um real · dois reais · cinquenta centavos',
            'Comma = decimals · dot = thousands',
          ],
        },
      },
      {
        lab: {
          title: 'Buying fruit at the stall',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has turned her mangoes into a feira stall, with prices chalked on a board. You are the customer.',
          steps: [
            { do: 'Greet Jussara', see: 'You say “Bom dia!” She smiles: “Oi, tudo bem? Hoje tem manga, abacaxi e maracujá.” The board reads: manga R$ 6 o quilo, abacaxi R$ 9 cada.' },
            {
              do: 'Ask the price of the mangoes',
              ask: 'What do you say?',
              replies: ['Quanto custa o quilo da manga?', 'Quantos anos tem a manga?', 'Onde fica a manga?'],
              right: 0,
              why: 'Quanto custa is how much. Quantos anos tem would ask how old the mango is, and onde fica is where it is.',
            },
            {
              do: 'Jussara: “Seis reais o quilo.” You take two kilos',
              ask: 'How much do two kilos cost?',
              replies: ['R$ 8', 'R$ 12', 'R$ 62'],
              right: 1,
              why: 'Two kilos at six reais each: 2 × 6 = 12. Doze reais.',
            },
            {
              do: 'Add a pineapple and ask for the total',
              ask: 'You say “Quanto fica tudo?” She says “Fica vinte e um reais.” What is that?',
              replies: ['R$ 12', 'R$ 29', 'R$ 21'],
              right: 2,
              why: 'Doze for the mangoes plus nove for the pineapple is 21. Vinte e um: twenty and one.',
            },
            { do: 'Ask how you can pay', see: 'You say “Aceita Pix?” Jussara laughs: “Aceito, sim! Pix, cartão ou dinheiro.” You pay, and she hands over the bag with a smile: “Obrigada, viu?”' },
          ],
          record: 'Write one price for each way things are sold: o quilo, a dúzia and cada, with the numbers in words.',
          after: 'You just did your first feira shopping in Portuguese. Do it a few more times and it becomes automatic.',
        },
      },
      {
        say: 'Paying has its own small words. Pix is Brazil’s instant payment system and almost everyone uses it. Cartão is the card, and dinheiro is cash.',
        board: {
          title: 'Pagando',
          lines: [
            'Aceita Pix? · Aceita cartão?',
            'Só dinheiro — cash only',
            'Débito ou crédito? — debit or credit?',
            'Tem troco? — do you have change?',
            'o troco = the change · a nota = the bill',
          ],
        },
      },
      { phrase: { text: 'Aceita cartão?', say: 'ah-SAY-tuh kar-TOW (nasal)', means: 'Do you take cards?' } },
      { phrase: { text: 'Tem troco para cinquenta?', say: 'TAYN TROH-koo PAH-ruh seen-KWEN-tuh', means: 'Do you have change for fifty?' } },
      { speak: { text: 'Aceita Pix?', say: 'ah-SAY-tuh PEEKS', means: 'Do you take Pix?' } },
      { speak: { text: 'Quanto fica tudo?', say: 'KWAN-too FEE-kuh TOO-doo', means: 'How much is it all?' } },
      { say: 'If the price is high, a polite way is: Está caro! Then ask, Tem desconto? Do you have a discount? Many sellers will lower it a little.' },
      { translate: { ask: 'Write in Portuguese: How much is the pineapple?', accept: ['Quanto custa o abacaxi?', 'quanto custa o abacaxi', 'quanto é o abacaxi', 'quanto custa um abacaxi', 'quanto é um abacaxi'], hint: 'Quanto … o abacaxi?' } },
      { translate: { ask: 'Write in Portuguese: two hundred reais', accept: ['duzentos reais', 'duzentos reais.'], hint: 'duzentos …' } },
      {
        listen: {
          text: 'Fica trinta e cinco reais.',
          ask: 'How much does the vendor say?',
          replies: ['R$ 35', 'R$ 25', 'R$ 53'],
          right: 0,
          why: 'Trinta e cinco is 30 + 5 = 35. Cinquenta e três would be 53, and vinte e cinco would be 25.',
        },
      },
      {
        solve: {
          title: 'How much change?',
          prompt: 'You buy things that come to R$ 37 and you pay with a R$ 50 note. How much troco do you get? Type the number of reais.',
          answer: 13,
          unit: 'reais',
          hints: [
            'Change is what you paid minus what it cost.',
            '50 − 37.',
            'Thirty-seven plus 13 makes 50.',
          ],
          solution: 'You paid 50 and it cost 37. Change = 50 − 37 = 13 reais: treze reais.',
          after: 'Treze reais de troco. Count the change before you leave the stall: everyone does.',
        },
      },
      {
        check: {
          ask: 'A friend asks how a vendor sells eggs. He says “Sete reais a dúzia.” What does that mean?',
          replies: ['Seven reais each egg', 'Seven reais for twelve eggs', 'Seven reais for half a kilo'],
          right: 1,
          why: 'A dúzia is a dozen: twelve. So seven reais buys twelve eggs. Each egg would be cada.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Write three prices in Portuguese, in words, using quilo, dúzia and cada. Choose real things from a market you know.',
          example: 'Tomate: cinco reais o quilo. Ovos: oito reais a dúzia. Abacaxi: nove reais cada.',
        },
      },
      { say: 'Next time you find your way around the market and the whole city: onde fica…? Até a próxima!' },
    ],
    recap: [
      'Quanto custa? for one thing and quanto custam? for several; the answer says how it is sold: o quilo, a dúzia, cada.',
      'Cem is exactly 100, cento is 101–199, and the hundreds join the rest with e: duzentos e cinquenta.',
      'From 200 up the hundreds agree in gender: duzentos reais, duzentas laranjas. Mil never changes.',
      'Brazil writes R$ 12,50 with a decimal comma, and pays with Pix, cartão or dinheiro.',
    ],
    words: [
      { term: 'quanto custa?', means: 'how much is it? (one thing)', say: 'KWAN-too KOOS-tuh' },
      { term: 'quanto custam?', means: 'how much are they? (several)', say: 'KWAN-too KOOS-tow (nasal)' },
      { term: 'o quilo', means: 'the kilo', say: 'oo KEE-loo' },
      { term: 'a dúzia', means: 'the dozen', say: 'ah DOO-zyuh' },
      { term: 'cada', means: 'each', say: 'KAH-duh' },
      { term: 'duzentos', means: 'two hundred', say: 'doo-ZEN-toos' },
      { term: 'quinhentos', means: 'five hundred', say: 'keen-YEN-toos' },
      { term: 'mil', means: 'one thousand', say: 'MEEW' },
      { term: 'o real / os reais', means: 'the real (Brazilian money)', say: 'oo heh-AHW / oos heh-AYSS' },
      { term: 'o Pix', means: 'Brazil’s instant payment system', say: 'oo PEEKS' },
      { term: 'o cartão', means: 'the card', say: 'oo kar-TOW (nasal)' },
      { term: 'o troco', means: 'the change', say: 'oo TROH-koo' },
      { term: 'caro / barato', means: 'expensive / cheap', say: 'KAH-roo / bah-RAH-too' },
    ],
    homework: {
      deed: 'Price a shopping list in reais and say the prices aloud',
      how: 'Open a Brazilian supermarket or feira price list online, or invent a list of six items. For each item write the price in words, such as seis reais o quilo or duzentos e cinquenta reais, then say each aloud with Quanto custa…? in front.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port103-2',
    title: 'Onde fica…? No, na, do, da, and directions',
    minutes: 14,
    goals: [
      'Ask where a place is with onde fica and say where it is',
      'Join em and de with o and a: no, na, do, da',
      'Understand and give simple directions',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? You can buy a pineapple now. Today you learn to find the market, the bank, the pharmacy and the bus station.',
        board: {
          title: 'PORT 103 · Lesson 2: Onde fica…?',
          lines: [
            'Onde fica…? — where is it?',
            'em + o = no · em + a = na',
            'de + o = do · de + a = da',
            'Directions: direita, esquerda, em frente',
          ],
        },
      },
      { say: 'To ask where a fixed place is, Brazilians say onde fica, literally “where does it stay”. A bank stays where it is, so it fica somewhere.' },
      { say: 'First, manners. Start with com licença, excuse me, to get a stranger’s attention. Then ask: Com licença, onde fica o banco?' },
      { phrase: { text: 'Onde fica o banco?', say: 'OHN-jee FEE-kuh oo BAN-koo', means: 'Where is the bank?' } },
      { say: 'For more than one place it is onde ficam. Onde ficam os banheiros? Where are the bathrooms? Same idea as custa and custam.' },
      {
        say: 'To answer, you need small words for in. Em means in or on, but before o and a it joins them. Em plus o becomes no, and em plus a becomes na.',
        board: {
          title: 'em + o / a = no, na',
          lines: [
            'em + o = no   → no banco, no centro',
            'em + a = na   → na rua, na praça',
            'em + os = nos · em + as = nas',
            'O banco fica no centro.',
            'A farmácia fica na praça.',
          ],
        },
      },
      { phrase: { text: 'A farmácia fica na praça.', say: 'ah far-MAH-syuh FEE-kuh nah PRAH-suh', means: 'The pharmacy is on the square.' } },
      { speak: { text: 'O banco fica no centro.', say: 'oo BAN-koo FEE-kuh noo SEN-troo', means: 'The bank is downtown.' } },
      {
        check: {
          ask: 'Complete: “O supermercado fica ___ rua da igreja.”',
          replies: ['no', 'na', 'nas'],
          right: 1,
          why: 'Rua is feminine and singular, so em + a = na. No goes with a masculine word like centro.',
        },
      },
      {
        say: 'Now de. De means of or from, and it joins o and a the same way: do and da. You need them to say near, far, beside and behind.',
        board: {
          title: 'de + o / a = do, da',
          lines: [
            'perto do banco · perto da praça — near',
            'longe do metrô · longe da casa — far from',
            'ao lado do hotel · ao lado da igreja — beside',
            'atrás da padaria — behind the bakery',
            'em frente ao banco — in front of the bank',
          ],
        },
      },
      { say: 'In em frente ao banco the word is ao, which is a plus o. With a feminine word it is à: em frente à farmácia. You will hear both all day.' },
      { phrase: { text: 'Fica perto da praça.', say: 'FEE-kuh PEHR-too dah PRAH-suh', means: 'It is near the square.' } },
      { phrase: { text: 'Fica ao lado do banco.', say: 'FEE-kuh OW LAH-doo doo BAN-koo', means: 'It is next to the bank.' } },
      {
        check: {
          ask: 'Complete: “A padaria fica longe ___ igreja.”',
          replies: ['do', 'da', 'no'],
          right: 1,
          why: 'Longe takes de, and igreja is feminine, so de + a = da. No is em, and em means in, not far from.',
        },
      },
      {
        say: 'Now directions. Say them to a person you call você, as you did with a vendor or a stranger.',
        board: {
          title: 'Direções',
          lines: [
            'Siga em frente — go straight ahead',
            'Vire à direita · Vire à esquerda — turn right · left',
            'no semáforo · na esquina — at the light · at the corner',
            'a primeira rua · a segunda rua — the first · second street',
            'dois quarteirões — two blocks',
          ],
        },
      },
      { say: 'Vire is turn and siga is go on. The accent in à direita comes from a plus a. Some places say quadra instead of quarteirão for a block.' },
      { phrase: { text: 'Siga em frente e vire à direita.', say: 'SEE-guh ayn FREN-chee ee VEE-ree ah jee-RAY-tuh', means: 'Go straight and turn right.' } },
      { speak: { text: 'Vire à esquerda no semáforo.', say: 'VEE-ree ah ees-KEHR-duh noo seh-MAH-foh-roo', means: 'Turn left at the light.' } },
      {
        lab: {
          title: 'Asking the way at the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo knows every street near the bus station. Ask him how to get to the market.',
          steps: [
            {
              do: 'Ask where the market is',
              ask: 'How do you ask?',
              replies: ['Onde fica a feira?', 'Onde ficam a feira?', 'Quanto custa a feira?'],
              right: 0,
              why: 'Feira is one place, so onde fica. Ficam is for more than one, and quanto custa asks for a price.',
            },
            { do: 'Listen to the first directions', see: 'Seu Raimundo: “Siga em frente dois quarteirões.” He holds up two fingers. Then: “No semáforo, vire à esquerda.”' },
            {
              do: 'Follow the directions on his map',
              ask: 'After two blocks, at the light, which way do you go?',
              replies: ['Right', 'Left', 'Straight on'],
              right: 1,
              why: 'Vire à esquerda is turn left. Direita is right, and em frente is straight ahead.',
            },
            { do: 'Hear where the market is', see: 'He finishes: “A feira fica na rua da igreja, ao lado da padaria.” The market is on the church street, next to the bakery.' },
            {
              do: 'Check your understanding',
              ask: 'What is next to the market?',
              replies: ['The bakery', 'The bank', 'The church'],
              right: 0,
              why: 'Ao lado da padaria: next to the bakery. The church gives the street its name, but it is not the neighbor.',
            },
            { do: 'Thank him', see: 'You say “Muito obrigado!” He grins: “De nada! Dá para ir a pé. Fica a cinco minutos.” It is five minutes on foot.' },
          ],
          record: 'Write the directions you were given, in order, in your own words, in English or Portuguese.',
          after: 'Directions are always the same few pieces: a distance, a turn, a landmark. Listen for those three.',
        },
      },
      { say: 'Streets have names and buildings have numbers: na Rua das Flores (das is de + as), no número cento e vinte. Your new hundreds help here.' },
      { say: 'Two more questions help a lot: É longe? Is it far? And Dá para ir a pé? Can you walk it? The answer is often: Fica a cinco minutos a pé.' },
      { phrase: { text: 'Dá para ir a pé?', say: 'DAH PAH-ruh EER ah PEH', means: 'Can you walk there?' } },
      { speak: { text: 'Onde fica o banheiro?', say: 'OHN-jee FEE-kuh oo bah-NYAY-roo', means: 'Where is the bathroom?' } },
      { translate: { ask: 'Write in Portuguese: Where is the pharmacy?', accept: ['Onde fica a farmácia?', 'onde fica a farmácia', 'onde é a farmácia'], hint: 'Onde … a farmácia?' } },
      { translate: { ask: 'Write in Portuguese: Turn left.', accept: ['Vire à esquerda.', 'vire à esquerda', 'vire a esquerda', 'vira à esquerda', 'vira a esquerda', 'vire para a esquerda', 'vire pra esquerda', 'vira pra esquerda', 'dobre à esquerda', 'dobre a esquerda'], hint: 'Vire … esquerda.' } },
      {
        listen: {
          text: 'A padaria fica atrás da igreja.',
          ask: 'Where is the bakery?',
          replies: ['In front of the church', 'Behind the church', 'Next to the church'],
          right: 1,
          why: 'Atrás da is behind. Em frente à would be in front of, and ao lado da would be next to.',
        },
      },
      { pause: PAUSE_2 },
      {
        note: {
          prompt: 'Write directions from your front door to somewhere near you, using siga, vire and two landmarks with no, na, do or da.',
          example: 'Siga em frente até a esquina. Vire à direita. O mercado fica na rua da escola, ao lado do banco.',
        },
      },
      { say: 'Good. You can ask where it is and understand the answer. Next time you make plans and invite people out.' },
    ],
    recap: [
      'Onde fica o banco? for one place, onde ficam os banheiros? for several; answer with fica.',
      'em + o = no, em + a = na, de + o = do, de + a = da: perto do banco, na praça, atrás da igreja.',
      'a + o = ao and a + a = à: em frente ao banco, à direita, à esquerda.',
      'Directions: siga em frente, vire à direita, vire à esquerda, no semáforo, na esquina, a segunda rua.',
    ],
    words: [
      { term: 'onde fica…?', means: 'where is it? (a place)', say: 'OHN-jee FEE-kuh' },
      { term: 'fica / ficam', means: 'is / are located', say: 'FEE-kuh / FEE-kow (nasal)' },
      { term: 'perto de', means: 'near', say: 'PEHR-too jee' },
      { term: 'longe de', means: 'far from', say: 'LOHN-zhee jee' },
      { term: 'ao lado de', means: 'beside', say: 'OW LAH-doo jee' },
      { term: 'atrás de', means: 'behind', say: 'ah-TRYSS jee' },
      { term: 'à direita', means: 'to the right', say: 'ah jee-RAY-tuh' },
      { term: 'à esquerda', means: 'to the left', say: 'ah ees-KEHR-duh' },
      { term: 'siga em frente', means: 'go straight ahead', say: 'SEE-guh ayn FREN-chee' },
      { term: 'vire', means: 'turn', say: 'VEE-ree' },
      { term: 'a esquina', means: 'the corner', say: 'ah ees-KEE-nuh' },
      { term: 'o semáforo', means: 'the traffic light', say: 'oo seh-MAH-foh-roo' },
      { term: 'o quarteirão', means: 'the city block', say: 'oo kwar-tay-ROW (nasal)' },
      { term: 'a pé', means: 'on foot', say: 'ah PEH' },
    ],
    homework: {
      deed: 'Give Portuguese directions for a real walk near your home',
      how: 'Pick a short walk you know well, such as from your door to a store or a bus stop. Write the directions in Portuguese with siga, vire à direita or à esquerda, and two landmarks with perto do, na or ao lado da. Say them aloud as if you were talking to a visitor.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port103-3',
    title: 'Vou viajar: plans, dates and invitations',
    minutes: 14,
    goals: [
      'Say what you are going to do with ir and a verb',
      'Say dates, with the months, and when something happens',
      'Invite someone, accept, or turn an invitation down politely',
    ],
    steps: [
      {
        say: 'Oi! Today you make plans: what you are going to do, when, and how to invite a friend along.',
        board: {
          title: 'PORT 103 · Lesson 3: Vou viajar',
          lines: [
            'ir = to go: vou, vai, vamos, vão',
            'vou + verb = I am going to…',
            'Dates: dia 3 de dezembro',
            'Vamos…? — let’s…? an invitation',
          ],
        },
      },
      { say: 'The verb ir means to go, and it is very irregular. You simply learn it by heart.' },
      {
        say: 'Here it is. Vai goes with você, ele and ela, and vão goes with vocês and eles. Say them aloud a few times.',
        board: {
          title: 'Ir = to go',
          lines: [
            'eu vou — I go, I am going',
            'você vai · ele vai · ela vai',
            'nós vamos · a gente vai — we go',
            'vocês vão · eles vão — they go',
            'vou = VOH · vai = VY · vamos = VAH-moos · vão = VOW',
          ],
        },
      },
      { say: 'Casually, Brazilians say a gente vai for we are going, just as you saw a gente in PORT 102. It takes vai, the same as você.' },
      { phrase: { text: 'Eu vou para São Paulo.', say: 'EH-oo VOH PAH-ruh sow (nasal) POW-loo', means: 'I am going to São Paulo.' } },
      { say: 'To a city, use para or a: vou para Salvador. To a place, use a plus o or a, which you know as ao and à: vou ao mercado, vou à praia.' },
      {
        say: 'Here is the best trick. Put ir in front of another verb in the infinitive and you have the future: vou viajar is I am going to travel.',
        board: {
          title: 'ir + infinitive = plans',
          lines: [
            'Eu vou viajar. — I am going to travel.',
            'Ela vai trabalhar. — She is going to work.',
            'Nós vamos comer. — We are going to eat.',
            'Eles não vão estudar. — They are not going to study.',
            'Put não before ir to say no.',
          ],
        },
      },
      { say: 'Notice what stays the same: the second verb never changes. Only ir does: vou comer, vai comer, vamos comer.' },
      { phrase: { text: 'Amanhã eu vou viajar.', say: 'ah-mah-NYUH EH-oo VOH vee-ah-ZHAR', means: 'Tomorrow I am going to travel.' } },
      { speak: { text: 'Eu vou visitar minha mãe.', say: 'EH-oo VOH vee-zee-TAR MEEN-yuh MY (nasal)', means: 'I am going to visit my mother.' } },
      {
        check: {
          ask: 'Complete: “Nós ___ almoçar com meus tios.” (We are going to have lunch with my aunt and uncle.)',
          replies: ['vão', 'vamos', 'vai'],
          right: 1,
          why: 'Nós goes with vamos. Vão is for vocês and eles, and vai is for você, ele and ela.',
        },
      },
      {
        say: 'Plans need time words. You know hoje, amanhã and the days. Add these. Em plus o gives no: no sábado, no fim de semana.',
        board: {
          title: 'Quando?',
          lines: [
            'hoje · amanhã · depois — today · tomorrow · later',
            'na semana que vem — next week',
            'no mês que vem — next month',
            'no sábado · no domingo · no fim de semana',
            'às oito — at eight (à + as = às)',
          ],
        },
      },
      {
        say: 'Now dates. Brazilians say the day, then de and the month, and months have no capital letter. The first of the month is primeiro: primeiro de maio.',
        board: {
          title: 'Os meses',
          lines: [
            'janeiro · fevereiro · março · abril',
            'maio · junho · julho · agosto',
            'setembro · outubro · novembro · dezembro',
            'Hoje é dia 3 de dezembro. · É dia primeiro de maio.',
            'Que dia é hoje? — what is the date today?',
          ],
        },
      },
      { phrase: { text: 'Hoje é dia três de dezembro.', say: 'OH-zhee EH JEE-uh TRAYSS jee deh-ZEN-broo', means: 'Today is December third.' } },
      { say: 'To say on a date, use no dia: no dia vinte de março. Months are not capitalized, and a birthday is the same: meu aniversário é dia dez de agosto.' },
      { speak: { text: 'Vou viajar no dia vinte de março.', say: 'VOH vee-ah-ZHAR noo JEE-uh VEEN-chee jee MAR-soo', means: 'I am going to travel on March twentieth.' } },
      {
        solve: {
          title: 'How many days until the trip?',
          prompt: 'Hoje é dia 3 de dezembro. Sua viagem é no dia 24 de dezembro. How many days until the trip? Type the number.',
          answer: 21,
          unit: 'days',
          hints: [
            'Both dates are in the same month, so just subtract the days.',
            '24 − 3.',
            'Count: the 3rd plus 21 days is the 24th.',
          ],
          solution: 'Both days are in December. 24 − 3 = 21. Faltam vinte e um dias: twenty-one days to go.',
          after: 'Vinte e um dias. Time to pack.',
        },
      },
      {
        lab: {
          title: 'Jussara’s wall calendar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has a calendar on the wall with her weekend marked, and she is happy to tell you about it.',
          steps: [
            { do: 'Look at Saturday', see: 'Jussara points: “No sábado eu vou à feira.” In pencil she has drawn a basket. She will go to the market on Saturday.' },
            {
              do: 'Read Sunday',
              ask: 'She says “No domingo vou viajar para Salvador.” What is she doing on Sunday?',
              replies: ['Visiting her mother', 'Traveling to Salvador', 'Working at the juice bar'],
              right: 1,
              why: 'Vou viajar para Salvador: I am going to travel to Salvador. Viajar is to travel.',
            },
            {
              do: 'Ask about the date',
              ask: 'How do you ask “What is the date today?”',
              replies: ['Onde fica hoje?', 'Que dia é hoje?', 'Quanto custa hoje?'],
              right: 1,
              why: 'Que dia é hoje? is the question for the date. The other two ask for a place and a price.',
            },
            { do: 'Invite her to the cinema', see: 'You say “Jussara, vamos ao cinema na sexta?” She checks the wall: “Vamos, sim! Que horas?” You answer: “Às sete.” “Combinado!”' },
            {
              do: 'Now she invites you to the beach',
              ask: 'You have to work. She says “Vamos à praia amanhã?” Which answer turns it down politely?',
              replies: ['Vamos, sim!', 'Que pena! Eu já tenho um compromisso.', 'Combinado!'],
              right: 1,
              why: 'Que pena is what a pity, and eu já tenho um compromisso is I already have an engagement. The others say yes.',
            },
          ],
          record: 'Write three plans for your own next week, with a day and a time, each beginning with vou or vamos.',
          after: 'Vamos is the friendliest word in the language. Say it and you have already made the plan.',
        },
      },
      {
        say: 'Invitations. Vamos plus a verb or place, said with a question rise, means shall we. A yes is Vamos, sim, or Combinado, deal. A no is usually softened.',
        board: {
          title: 'Convites',
          lines: [
            'Vamos ao cinema? — shall we go to the movies?',
            'Vamos, sim! · Combinado! · Boa ideia!',
            'Que pena! Eu tenho um compromisso.',
            'Que horas? — what time?',
            'Vou, sim. · Não vou, não. — I will. · I will not.',
          ],
        },
      },
      { phrase: { text: 'Vamos ao cinema?', say: 'VAH-moos ow see-NEH-muh', means: 'Shall we go to the movies?' } },
      { phrase: { text: 'Que pena! Eu tenho um compromisso.', say: 'kee PEH-nuh EH-oo TEN-yoo oom kohn-proh-MEE-soo', means: 'What a pity! I have another commitment.' } },
      { say: 'Notice Não vou, não. Brazilians often repeat the não after a no, and the sim after a yes: Vou, sim. It is clear and friendly, not rude.' },
      { speak: { text: 'Vamos à praia no sábado?', say: 'VAH-moos ah PRY-uh noo SAH-bah-doo', means: 'Shall we go to the beach on Saturday?' } },
      { translate: { ask: 'Write in Portuguese: I am going to study tomorrow.', accept: ['Eu vou estudar amanhã.', 'eu vou estudar amanhã', 'vou estudar amanhã', 'amanhã eu vou estudar', 'amanhã vou estudar'], hint: 'Eu vou … amanhã.' } },
      { translate: { ask: 'Write in Portuguese: Shall we eat?', accept: ['Vamos comer?', 'vamos comer', 'vamos almoçar', 'vamos jantar'], hint: 'Vamos …?' } },
      {
        listen: {
          text: 'Vamos ao cinema na sexta?',
          ask: 'What is she proposing?',
          replies: ['A trip on Friday', 'A movie on Friday', 'Lunch on Saturday'],
          right: 1,
          why: 'Ao cinema is to the movies, and na sexta is on Friday: a movie on Friday.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “She is not going to work today”?',
          replies: ['Ela vai não trabalhar hoje.', 'Ela não vai trabalhar hoje.', 'Ela vão não trabalhar hoje.'],
          right: 1,
          why: 'Não goes right before ir: ela não vai trabalhar. And vai, not vão, goes with ela.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'Write your next weekend in Portuguese, three sentences with vou or vamos, a day and a time or a date.',
          example: 'No sábado vou à feira. No domingo vamos almoçar com minha tia. Na sexta, dia dez de julho, vou viajar.',
        },
      },
      { say: 'Boa. You can say what you are going to do and ask a friend along. Next time we talk about what you want, can and must do.' },
    ],
    recap: [
      'Ir: eu vou, você vai, nós vamos, eles vão. Vou + infinitive means I am going to: vou viajar.',
      'Dates are the day, de, the month: dia três de dezembro. The first is primeiro, and months are lowercase.',
      'Use no for days (no sábado), ao and à for places (ao cinema, à praia) and para for cities.',
      'Vamos…? invites, Vamos, sim and Combinado accept, and Que pena! Eu tenho um compromisso declines.',
    ],
    words: [
      { term: 'eu vou', means: 'I go; I am going', say: 'EH-oo VOH' },
      { term: 'você vai', means: 'you go; you are going', say: 'voh-SEH VY' },
      { term: 'nós vamos', means: 'we go; let’s go', say: 'NAWSS VAH-moos' },
      { term: 'eles vão', means: 'they go', say: 'EH-leess VOW' },
      { term: 'viajar', means: 'to travel', say: 'vee-ah-ZHAR' },
      { term: 'visitar', means: 'to visit', say: 'vee-zee-TAR' },
      { term: 'a viagem', means: 'the trip', say: 'ah vee-AH-zhayn' },
      { term: 'o fim de semana', means: 'the weekend', say: 'oo FEEM jee seh-MAH-nuh' },
      { term: 'que dia é hoje?', means: 'what is the date today?', say: 'kee JEE-uh EH OH-zhee' },
      { term: 'março / julho', means: 'March / July', say: 'MAR-soo / ZHOO-lyoo' },
      { term: 'dezembro', means: 'December', say: 'deh-ZEN-broo' },
      { term: 'vamos', means: 'let’s…; shall we…?', say: 'VAH-moos' },
      { term: 'combinado', means: 'deal; agreed', say: 'kohm-bee-NAH-doo' },
      { term: 'o compromisso', means: 'a commitment; an appointment', say: 'oo kohn-proh-MEE-soo' },
    ],
    homework: {
      deed: 'Plan a real weekend in Portuguese and invite a friend',
      how: 'Write a plan for the next two days in Portuguese: three sentences with vou or vamos, a day and a time. Then write one invitation, such as Vamos ao cinema no sábado? and send it to a friend, or to a language partner online, even in a mix of languages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port103-4',
    title: 'Querer, poder, ter que: want, can, must',
    minutes: 14,
    goals: [
      'Say what you want with querer and what you can do with poder',
      'Say what you have to do with ter que',
      'Ask politely for help, permission and a slower repeat',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today three verbs do most of the work in daily life: querer, poder and ter que. Want, can and must.',
        board: {
          title: 'PORT 103 · Lesson 4: Querer, poder, ter que',
          lines: [
            'querer — to want',
            'poder — to be able to; may I?',
            'ter que — to have to',
            'Each one is followed by an infinitive.',
          ],
        },
      },
      { say: 'All three work the same way: the verb, then a second verb in its infinitive, just like vou viajar. Quero comer. Posso entrar? Tenho que estudar.' },
      {
        say: 'First querer. It works like comer, with one twist: for você, ele and ela it is quer, not quere.',
        board: {
          title: 'Querer = to want',
          lines: [
            'eu quero — I want',
            'você quer · ele quer · ela quer',
            'nós queremos',
            'vocês querem · eles querem',
            'quero = KEH-roo · quer = KEHR',
          ],
        },
      },
      { say: 'You will hear querer all day: Quero um café, Quero ir embora. With a noun it means want, and with an infinitive it means want to.' },
      { phrase: { text: 'Eu quero viajar para o Brasil.', say: 'EH-oo KEH-roo vee-ah-ZHAR PAH-ruh oo brah-ZEEW', means: 'I want to travel to Brazil.' } },
      { say: 'Quero is direct. At a counter Brazilians soften it with eu queria, which you used in PORT 102. With friends, Você quer ir? is a normal invitation.' },
      { speak: { text: 'Você quer ir ao cinema?', say: 'voh-SEH KEHR EER ow see-NEH-muh', means: 'Do you want to go to the movies?' } },
      {
        say: 'Next, poder, to be able to. Posso is I can. It also asks permission: Posso entrar? May I come in? Pode is can you, or you can.',
        board: {
          title: 'Poder = can, may',
          lines: [
            'eu posso — I can · Posso entrar? — may I come in?',
            'você pode · ele pode · ela pode',
            'nós podemos',
            'vocês podem · eles podem',
            'posso = PAW-soo · pode = PAW-jee',
          ],
        },
      },
      { phrase: { text: 'Posso pagar com cartão?', say: 'PAW-soo pah-GAR koh kar-TOW (nasal)', means: 'Can I pay by card?' } },
      { say: 'Pode also asks a favor: Pode repetir? Can you repeat that? Pode me ajudar? Can you help me? Pode falar mais devagar? Slower, please. Use them daily.' },
      { phrase: { text: 'Pode falar mais devagar, por favor?', say: 'PAW-jee fah-LAR MYSS deh-vah-GAR poor fah-VOR', means: 'Can you speak more slowly, please?' } },
      { speak: { text: 'Pode repetir, por favor?', say: 'PAW-jee heh-peh-CHEER poor fah-VOR', means: 'Can you repeat that, please?' } },
      {
        check: {
          ask: 'You did not understand and want the speaker to say it again. What do you say?',
          replies: ['Eu quero repetir.', 'Pode repetir, por favor?', 'Eu tenho que repetir.'],
          right: 1,
          why: 'Pode repetir? asks the other person to repeat. Quero repetir says that you want to repeat it yourself.',
        },
      },
      {
        say: 'Third, ter que, to have to. You already know ter from PORT 102. Add que and an infinitive and you have an obligation.',
        board: {
          title: 'Ter que = have to',
          lines: [
            'eu tenho que estudar — I have to study',
            'você tem que sair · ela tem que ir',
            'nós temos que chegar cedo',
            'vocês têm que pagar',
            'tenho que = TEN-yoo kee · tem que = TAYN kee',
          ],
        },
      },
      { say: 'Ter que is the everyday way to say must (ter de means the same). Careful: tem is você, ele, ela; têm, with the accent, is vocês and eles.' },
      { phrase: { text: 'Tenho que trabalhar amanhã.', say: 'TEN-yoo kee trah-bah-LYAR ah-mah-NYUH', means: 'I have to work tomorrow.' } },
      { say: 'Precisar is a close cousin: preciso estudar means I need to study, and preciso de um quarto means I need a room. It is a regular -ar verb, like falar.' },
      {
        say: 'Now put them together. Mas means but and porque means because. A polite no usually uses all three verbs.',
        board: {
          title: 'Um não educado',
          lines: [
            'Quero ir, mas não posso.',
            'Tenho que trabalhar.',
            'Não posso porque tenho que estudar.',
            'Negative: put não before the first verb.',
            'mas = MAHS · porque = poor-KEH',
          ],
        },
      },
      { speak: { text: 'Quero ir, mas não posso.', say: 'KEH-roo EER MAHS NOW (nasal) PAW-soo', means: 'I want to go, but I can’t.' } },
      {
        check: {
          ask: 'Which sentence means “We have to leave at seven”?',
          replies: ['Nós queremos sair às sete.', 'Nós podemos sair às sete.', 'Nós temos que sair às sete.'],
          right: 2,
          why: 'Temos que is we have to. Queremos would be we want to, and podemos we can.',
        },
      },
      {
        lab: {
          title: 'The bus leaves at eight',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is waiting for you, and your bus leaves soon. He has a few things to tell you.',
          steps: [
            { do: 'Show your ticket', see: 'Seu Raimundo reads it. “O ônibus sai às oito. Você tem que chegar às sete e meia.” You have to be there at seven thirty.' },
            {
              do: 'Check what he said',
              ask: 'When do you have to arrive?',
              replies: ['At eight', 'At seven thirty', 'At seven'],
              right: 1,
              why: 'Às sete e meia is seven thirty. The bus leaves at eight, but he wants you there half an hour before.',
            },
            {
              do: 'Ask if you can leave your suitcase',
              ask: 'How do you ask “May I leave my suitcase here?” (a mala is suitcase)',
              replies: ['Posso deixar a mala aqui?', 'Eu tenho que deixar a mala aqui?', 'Eu queria posso a mala?'],
              right: 0,
              why: 'Posso plus an infinitive asks permission: posso deixar. Tenho que deixar would ask whether you must leave it.',
            },
            { do: 'Hear his answer', see: 'He nods: “Pode, sim. Pode deixar ali, ao lado da porta.” He points. You can leave it by the door.' },
            {
              do: 'Say you cannot stay',
              ask: 'You want to chat, but the bus is leaving. What do you say?',
              replies: ['Quero ficar, mas tenho que ir.', 'Quero ficar, mas posso ir.', 'Tenho ficar, mas quero ir.'],
              right: 0,
              why: 'Quero ficar, mas tenho que ir: I want to stay, but I have to go. Ter needs que before the infinitive.',
            },
          ],
          record: 'Write one thing you want, one thing you can and one thing you must do tomorrow, in Portuguese.',
          after: 'Quero, posso, tenho que. With those three and an infinitive you can say a surprising amount.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I want a juice, please.', accept: ['Eu quero um suco, por favor.', 'eu quero um suco, por favor', 'quero um suco, por favor', 'quero um suco por favor', 'eu quero um suco por favor', 'por favor, eu quero um suco', 'eu queria um suco, por favor', 'queria um suco, por favor', 'eu queria um suco por favor', 'queria um suco por favor'], hint: 'Eu … um suco' } },
      { translate: { ask: 'Write in Portuguese: I have to study tomorrow.', accept: ['Eu tenho que estudar amanhã.', 'eu tenho que estudar amanhã', 'tenho que estudar amanhã', 'eu tenho de estudar amanhã', 'tenho de estudar amanhã', 'amanhã eu tenho que estudar', 'amanhã tenho que estudar'], hint: 'Tenho … estudar …' } },
      {
        listen: {
          text: 'Você pode falar mais devagar?',
          ask: 'What is the speaker asking?',
          replies: ['Can you speak more slowly?', 'Where is the bus station?', 'Do you want a juice?'],
          right: 0,
          why: 'Você pode falar mais devagar? is can you speak more slowly? Devagar is slowly.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words: when do you use querer, poder and ter que?',
          look: ['want', 'can', 'may', 'have to', 'infinitive'],
          model: 'Querer says what I want, poder says what I can or may do, and ter que says what I must do. All three are followed by another verb in the infinitive: quero ir, posso ir, tenho que ir.',
        },
      },
      { say: 'Ótimo. You have finished PORT 103. You can shop, ask the way, make plans and say what you want, can and must. Até a próxima aula!' },
    ],
    recap: [
      'Querer: quero, quer, queremos, querem. Poder: posso, pode, podemos, podem. Each takes an infinitive.',
      'Ter que + infinitive is must: tenho que trabalhar, temos que sair. Precisar is need: preciso estudar.',
      'Pode repetir? and Pode falar mais devagar? are the learner’s best friends. Posso…? asks permission.',
      'Quero is direct at a counter; eu queria is softer. A polite no: Quero, mas não posso. Tenho que…',
    ],
    words: [
      { term: 'eu quero', means: 'I want', say: 'EH-oo KEH-roo' },
      { term: 'você quer', means: 'you want', say: 'voh-SEH KEHR' },
      { term: 'eu posso', means: 'I can; may I', say: 'EH-oo PAW-soo' },
      { term: 'você pode', means: 'you can; can you?', say: 'voh-SEH PAW-jee' },
      { term: 'eu tenho que', means: 'I have to', say: 'EH-oo TEN-yoo kee' },
      { term: 'nós temos que', means: 'we have to', say: 'NAWSS TAY-moos kee' },
      { term: 'eu preciso', means: 'I need', say: 'EH-oo preh-SEE-zoo' },
      { term: 'pode repetir?', means: 'can you repeat?', say: 'PAW-jee heh-peh-CHEER' },
      { term: 'mais devagar', means: 'more slowly', say: 'MYSS deh-vah-GAR' },
      { term: 'mas', means: 'but', say: 'MAHS' },
      { term: 'porque', means: 'because', say: 'poor-KEH' },
      { term: 'a mala', means: 'the suitcase', say: 'ah MAH-luh' },
      { term: 'entrar', means: 'to come in; to enter', say: 'en-TRAR' },
      { term: 'ajudar', means: 'to help', say: 'ah-zhoo-DAR' },
    ],
    homework: {
      deed: 'Write and say a day of wants, cans and musts in Portuguese',
      how: 'Write six sentences about tomorrow: two with quero, two with posso and two with tenho que. Add one with mas, like Quero sair, mas tenho que estudar. Say them aloud, then try Pode falar mais devagar? on a Portuguese video, a podcast or a language partner.',
    },
  },
  {
    "id": "port103-5",
    "title": "Fazendo as contas: totals, weights and change",
    "minutes": 14,
    "goals": [
      "Work out a market bill from prices per kilo and weights",
      "Check a total and the change before you leave the stall",
      "Ask politely for a discount"
    ],
    "steps": [
      {
        "say": "Oi, tudo bem? Unit 1 gave you the numbers and the questions. Now you practice like a shopper who has to get home with the right change.",
        "board": {
          "title": "PORT 103 · Lesson 5: Fazendo as contas",
          "lines": [
            "Totals: price × weight",
            "Half kilos and quarter kilos",
            "Checking the bill and the troco",
            "Pedindo desconto"
          ]
        }
      },
      {
        "say": "Here is a worked case. Tomatoes are sete reais o quilo, and you take três quilos. Three times seven is twenty-one."
      },
      {
        "say": "Say the whole thing aloud: três quilos, a sete reais o quilo, são vinte e um reais. São here means it comes to.",
        "board": {
          "title": "Conta feita",
          "lines": [
            "3 kg × R$ 7 = R$ 21",
            "três quilos a sete reais o quilo",
            "são vinte e um reais",
            "são = it comes to · dá = it makes"
          ]
        }
      },
      {
        "say": "Practice that sentence until it is automatic. At a real stall the vendor says it fast, so you want to hear the numbers without translating."
      },
      {
        "phrase": {
          "text": "São vinte e um reais.",
          "say": "SOW (nasal) VEEN-chee oong heh-AYSS",
          "means": "It comes to twenty-one reais."
        }
      },
      {
        "say": "Weights are not always whole kilos. Dois quilos e meio is two and a half kilos, and Brazil writes it 2,5 kg with a decimal comma."
      },
      {
        "phrase": {
          "text": "dois quilos e meio",
          "say": "DOYSS KEE-loos ee MAY-oo",
          "means": "two and a half kilos"
        }
      },
      {
        "say": "Half a kilo costs half the price per kilo, and 250 grams costs a quarter. Cheese at R$ 40 a kilo: half a kilo is R$ 20.",
        "board": {
          "title": "Meio quilo e um quarto",
          "lines": [
            "R$ 40 o quilo",
            "meio quilo = R$ 20",
            "250 gramas = R$ 10",
            "um quilo e meio = R$ 60"
          ]
        }
      },
      {
        "speak": {
          "text": "Meio quilo de queijo, por favor.",
          "say": "MAY-oo KEE-loo jee KAY-zhoo pooh fah-VOR",
          "means": "Half a kilo of cheese, please."
        }
      },
      {
        "check": {
          "ask": "Pineapples are R$ 36 o quilo. How much is meio quilo?",
          "replies": [
            "R$ 72",
            "R$ 18",
            "R$ 36"
          ],
          "right": 1,
          "why": "Meio quilo is half a kilo, so half of 36 is 18. R$ 72 would be two kilos, and R$ 36 is one whole kilo."
        }
      },
      {
        "say": "Vendors have three ways to give you the total: Fica, São and Dá. Dá is very common at the feira, as in Dá trinta e dois reais."
      },
      {
        "phrase": {
          "text": "Dá trinta e dois reais.",
          "say": "DAH TREEN-tuh ee DOYSS heh-AYSS",
          "means": "That comes to thirty-two reais."
        }
      },
      {
        "solve": {
          "title": "Oranges and cheese",
          "prompt": "At the stall you buy 3 kg of oranges at R$ 4 o quilo and meio quilo of cheese at R$ 40 o quilo. What is the total, in reais?",
          "answer": 32,
          "unit": "reais",
          "hints": [
            "Oranges: 3 × 4. Cheese is half of 40.",
            "12 for the oranges, 20 for the cheese.",
            "12 + 20."
          ],
          "solution": "Oranges: 3 × 4 = 12. Cheese: half of 40 = 20. Total: 12 + 20 = R$ 32, or trinta e dois reais.",
          "after": "Trinta e dois. You can say that total without looking."
        }
      },
      {
        "say": "Now the mistakes people really make. The most dangerous is the dot: in Brazil R$ 1.250 has a dot for thousands, so it is mil duzentos e cinquenta.",
        "board": {
          "title": "Erros comuns",
          "lines": [
            "R$ 1.250 = mil duzentos e cinquenta",
            "custa (one) · custam (many)",
            "meia dúzia = 6, not 12",
            "Count your troco before you leave"
          ]
        }
      },
      {
        "check": {
          "ask": "A jeweler’s sign says “R$ 1.250,00”. How do you say it?",
          "replies": [
            "um vírgula duzentos e cinquenta reais",
            "cento e vinte e cinco reais",
            "mil duzentos e cinquenta reais"
          ],
          "right": 2,
          "why": "The dot marks thousands and the comma marks decimals: 1.250,00 is 1,250 reais with no centavos, mil duzentos e cinquenta."
        }
      },
      {
        "say": "How do you catch a mistake? Round first. Three kilos at about seven is about twenty. If the vendor says quarenta e um, ask her to check."
      },
      {
        "phrase": {
          "text": "Pode conferir a conta, por favor?",
          "say": "PAW-jee kohn-feh-REER ah KOHN-tuh pooh fah-VOR",
          "means": "Can you check the bill, please?"
        }
      },
      {
        "say": "Checking is not rude. Vendors expect it, and a friendly Pode conferir? shows you are paying attention, not that you distrust them."
      },
      {
        "speak": {
          "text": "Tem desconto?",
          "say": "TAYN dees-KOHN-too",
          "means": "Is there a discount?"
        }
      },
      {
        "say": "Asking for a discount is normal at a feira, but be friendly. Faz por vinte? means will you do it for twenty? Vou pensar is a polite way to walk on.",
        "board": {
          "title": "Pedindo desconto",
          "lines": [
            "Tem desconto?",
            "Faz por vinte reais?",
            "Se eu levar três, faz mais barato?",
            "Obrigada, vou pensar."
          ]
        }
      },
      {
        "lab": {
          "title": "Fechando a conta",
          "at": 1,
          "intro": "Come to the juice bar. Jussara has her feira board up again, and this time you add up the whole bill and check it yourself.",
          "steps": [
            {
              "do": "Read the board",
              "see": "The board says: maracujá R$ 8 o quilo, manga R$ 6 o quilo, queijo R$ 40 o quilo. You want two kilos of mango and meio quilo of passion fruit."
            },
            {
              "do": "Add up the mangoes",
              "ask": "How much are two kilos of manga?",
              "replies": [
                "R$ 8",
                "R$ 12",
                "R$ 16"
              ],
              "right": 1,
              "why": "Two kilos at six reais each: 2 × 6 = 12. R$ 16 would be two kilos of maracujá."
            },
            {
              "do": "Add up the passion fruit",
              "ask": "How much is meio quilo of maracujá?",
              "replies": [
                "R$ 4",
                "R$ 8",
                "R$ 16"
              ],
              "right": 0,
              "why": "Half of eight is four: quatro reais."
            },
            {
              "do": "Jussara says “Dá dezessete reais.” Check it",
              "ask": "Is she right?",
              "replies": [
                "Yes, 12 + 4 = 17",
                "No, it should be 16",
                "No, it should be 20"
              ],
              "right": 1,
              "why": "Twelve plus four is sixteen, not seventeen. This is why you check: ask “Pode conferir?”"
            },
            {
              "do": "Ask her to check the bill",
              "see": "You say “Pode conferir a conta, por favor?” Jussara laughs and counts on her fingers: “Ah, desculpa! São dezesseis reais.”"
            }
          ],
          "record": "Write the whole bill in Portuguese: each item with its weight and price, then the total in words.",
          "after": "You caught a mistake in Portuguese. Honest vendors thank you for it."
        }
      },
      {
        "solve": {
          "title": "Count your troco",
          "prompt": "Your bill is R$ 32 and you pay with a R$ 50 note. How many reais of troco should you get?",
          "answer": 18,
          "unit": "reais",
          "hints": [
            "Change is what you paid minus the bill.",
            "50 − 32.",
            "Thirty-two plus 18 is 50."
          ],
          "solution": "Change = 50 − 32 = 18 reais: dezoito reais.",
          "after": "Dezoito reais de troco. Count it before you leave."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Half a kilo of cheese, please.",
          "accept": [
            "Meio quilo de queijo, por favor.",
            "meio quilo de queijo por favor",
            "um meio quilo de queijo, por favor"
          ],
          "hint": "Meio quilo …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Can you check the bill?",
          "accept": [
            "Pode conferir a conta?",
            "Você pode conferir a conta?",
            "Pode conferir a conta, por favor?",
            "Poderia conferir a conta?"
          ],
          "hint": "Pode … a conta?"
        }
      },
      {
        "listen": {
          "text": "Dá quarenta e oito reais.",
          "ask": "How much does the vendor say?",
          "replies": [
            "R$ 84",
            "R$ 48",
            "R$ 18"
          ],
          "right": 1,
          "why": "Quarenta e oito is 40 + 8 = 48. Oitenta e quatro would be 84."
        }
      },
      {
        "speak": {
          "text": "Dá quarenta e oito reais.",
          "say": "DAH kwah-REN-tuh ee OY-too heh-AYSS",
          "means": "That comes to forty-eight reais."
        }
      },
      {
        "check": {
          "ask": "A vendor offers “meia dúzia de ovos” for R$ 5. How many eggs is that?",
          "replies": [
            "Twelve",
            "Six",
            "Three"
          ],
          "right": 1,
          "why": "Meia dúzia is half a dozen: six. A full dúzia is twelve."
        }
      },
      {
        "pause": "Perguntas? Ask me about totals, weights, checking a bill or asking for a discount. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write one market bill of your own: three items, their weights and prices, and the total in words.",
          "example": "Dois quilos de tomate a sete reais o quilo, são catorze reais. Meio quilo de queijo, vinte reais. Total: trinta e quatro reais."
        }
      },
      {
        "say": "Next time we follow directions all the way, from the stall to the farmácia. Até a próxima!"
      }
    ],
    "recap": [
      "Multiply the price per kilo by the weight: três quilos a sete reais, são vinte e um. Meio quilo is half the price.",
      "Vendors say São, Fica or Dá for the total, and the comma in R$ 12,50 is the decimal point.",
      "Round your own sum first, and ask Pode conferir a conta? when the total looks wrong.",
      "Ask Tem desconto? or Faz por vinte? politely, and count your troco before you go."
    ],
    "words": [
      {
        "term": "a conta",
        "means": "the bill",
        "say": "ah KOHN-tuh"
      },
      {
        "term": "somar",
        "means": "to add up",
        "say": "soh-MAR"
      },
      {
        "term": "conferir",
        "means": "to check",
        "say": "kohn-feh-REER"
      },
      {
        "term": "meio quilo",
        "means": "half a kilo",
        "say": "MAY-oo KEE-loo"
      },
      {
        "term": "dois quilos e meio",
        "means": "two and a half kilos",
        "say": "DOYSS KEE-loos ee MAY-oo"
      },
      {
        "term": "dá / são",
        "means": "it comes to",
        "say": "DAH / SOW (nasal)"
      },
      {
        "term": "o desconto",
        "means": "the discount",
        "say": "oo dees-KOHN-too"
      },
      {
        "term": "faz por…?",
        "means": "will you do it for…?",
        "say": "FAHSS pooh"
      },
      {
        "term": "o queijo",
        "means": "the cheese",
        "say": "oo KAY-zhoo"
      },
      {
        "term": "o tomate",
        "means": "the tomato",
        "say": "oo toh-MAH-chee"
      },
      {
        "term": "vou pensar",
        "means": "I will think about it",
        "say": "VOH payn-SAR"
      }
    ],
    "homework": {
      "deed": "Add up a real shopping list in reais and check your own sums",
      "how": "1. Find a Brazilian supermarket flyer or online price list, or invent six items with a price per kilo.\n2. Choose a weight for each, such as meio quilo or dois quilos e meio.\n3. Work out each price and the total on paper.\n4. Write the total in Portuguese words.\n5. Say the bill aloud and record it on your phone as a voice memo."
    }
  },
  {
    "id": "port103-6",
    "title": "Seguindo e dando direções: routes and contractions",
    "minutes": 14,
    "goals": [
      "Follow a spoken route of three or four turns",
      "Use no, na, do, da and ao correctly while giving directions",
      "Give a short route of your own"
    ],
    "steps": [
      {
        "say": "Oi! In Unit 1 you learned onde fica and the contractions. Today you follow whole routes and give your own.",
        "board": {
          "title": "PORT 103 · Lesson 6: Direções",
          "lines": [
            "Following a route of several turns",
            "no, na, do, da, ao in practice",
            "Landmarks: em frente a, entre, depois de",
            "Giving a route yourself"
          ]
        }
      },
      {
        "say": "Here is a route. Siga em frente dois quarteirões, vire à direita, e a farmácia fica na esquina, ao lado do banco."
      },
      {
        "say": "Follow it piece by piece. Each part is one instruction, and the landmarks tell you when to stop.",
        "board": {
          "title": "Seguindo a rota",
          "lines": [
            "Siga em frente dois quarteirões",
            "Vire à direita",
            "A farmácia fica na esquina",
            "ao lado do banco"
          ]
        }
      },
      {
        "phrase": {
          "text": "Siga em frente dois quarteirões.",
          "say": "SEE-guh ayn FREN-chee DOYSS kwar-tay-ROWNSS",
          "means": "Go straight ahead two blocks."
        }
      },
      {
        "say": "Quarteirão is the city block, and in Brazilian cities distances are usually counted in blocks. Dois quarteirões is about a two-minute walk."
      },
      {
        "say": "New landmark words: atravesse a rua means cross the street, depois do is after the, and antes da is before the."
      },
      {
        "phrase": {
          "text": "Atravesse a rua e vire à esquerda.",
          "say": "ah-trah-VEH-see ah HOO-uh ee VEE-ree ah ees-KEHR-duh",
          "means": "Cross the street and turn left."
        }
      },
      {
        "say": "Notice the verb endings. Siga, atravesse and vire all end in a or e: they are the commands you hear from a stranger on the street."
      },
      {
        "phrase": {
          "text": "Saia da rodoviária e siga reto.",
          "say": "SY-uh dah hoh-doh-vee-AH-ree-uh ee SEE-guh HEH-too",
          "means": "Leave the bus station and go straight."
        }
      },
      {
        "say": "The contractions are the part learners miss. Em plus o is no, and em plus a is na. De plus o is do, and de plus a is da. And a plus o is ao.",
        "board": {
          "title": "Contrações",
          "lines": [
            "em + o = no · em + a = na",
            "de + o = do · de + a = da",
            "a + o = ao: ao lado do banco",
            "fica na rua, no banco, na praça"
          ]
        }
      },
      {
        "speak": {
          "text": "Fica na esquina, ao lado do banco.",
          "say": "FEE-kuh nah ees-KEE-nuh OW LAH-doo doo BAHN-koo",
          "means": "It is on the corner, next to the bank."
        }
      },
      {
        "say": "Say it slowly the first time. Ao lado do is a long chain of small words, and it is worth getting right."
      },
      {
        "speak": {
          "text": "Atravesse a rua e siga reto.",
          "say": "ah-trah-VEH-see ah HOO-uh ee SEE-guh HEH-too",
          "means": "Cross the street and go straight."
        }
      },
      {
        "check": {
          "ask": "Complete: “O hospital fica ___ avenida Paulista.”",
          "replies": [
            "no",
            "na",
            "do"
          ],
          "right": 1,
          "why": "Avenida is feminine, and em plus a is na: na avenida. No goes with a masculine word, and do means of the."
        }
      },
      {
        "say": "Landmarks help when the street name is hard. Em frente à praça is in front of the square, and entre is between two things."
      },
      {
        "phrase": {
          "text": "Fica entre o banco e a padaria.",
          "say": "FEE-kuh EN-tree oo BAHN-koo ee ah pah-dah-REE-uh",
          "means": "It is between the bank and the bakery."
        }
      },
      {
        "say": "When you give directions yourself, keep it short: one move, one landmark, then the next move. Short routes are easier to follow."
      },
      {
        "solve": {
          "title": "How far did you walk?",
          "prompt": "Siga em frente dois quarteirões, vire à esquerda, siga mais três quarteirões e vire à direita. How many quarteirões did you walk in all?",
          "answer": 5,
          "unit": "blocks",
          "hints": [
            "Count only the blocks, not the turns.",
            "2 + 3.",
            "Dois e três."
          ],
          "solution": "The blocks are dois and três, and the turns are not blocks: 2 + 3 = 5 quarteirões.",
          "after": "Cinco quarteirões. The turns cost nothing."
        }
      },
      {
        "say": "The common mistakes: saying em o instead of no, saying fica à rua instead of na rua, and mixing up esquerda and direita when you are nervous.",
        "board": {
          "title": "Erros comuns",
          "lines": [
            "✗ em o banco → ✓ no banco",
            "✗ de a praça → ✓ da praça",
            "à direita / à esquerda: with the accent",
            "A pé: on foot, never “com pé”"
          ]
        }
      },
      {
        "check": {
          "ask": "Choose the correct sentence.",
          "replies": [
            "A padaria fica do banco.",
            "A padaria fica ao lado do banco.",
            "A padaria fica ao lado de o banco."
          ],
          "right": 1,
          "why": "Ao lado do banco is right: de plus o becomes do. Fica do banco would mean “it is of the bank”, and de o is never written."
        }
      },
      {
        "lab": {
          "title": "Asking the way at the window",
          "at": 2,
          "intro": "Come to the ticket window. Seu Raimundo has a wall map of the neighborhood, and you need to find the pharmacy.",
          "steps": [
            {
              "do": "Ask where the farmácia is",
              "see": "You say “Com licença, onde fica a farmácia?” Seu Raimundo looks up: “Fica perto daqui, a pé. Olha o mapa.”"
            },
            {
              "do": "Listen to his route",
              "see": "He says: “Saia da rodoviária, siga em frente dois quarteirões, vire à direita na rua das Flores. A farmácia fica na esquina, em frente à praça.”"
            },
            {
              "do": "Decide the first move",
              "ask": "What do you do after leaving the bus station?",
              "replies": [
                "Turn right at once",
                "Go straight two blocks",
                "Cross the square"
              ],
              "right": 1,
              "why": "Siga em frente dois quarteirões: go straight two blocks. The right turn comes after."
            },
            {
              "do": "Find the pharmacy",
              "ask": "Where exactly is the farmácia?",
              "replies": [
                "On the corner, in front of the square",
                "Behind the bank",
                "Next to the bakery"
              ],
              "right": 0,
              "why": "Na esquina, em frente à praça: on the corner, in front of the square."
            },
            {
              "do": "Thank him",
              "see": "You say “Muito obrigado!” Seu Raimundo smiles: “Disponha!” and goes back to his tickets."
            }
          ],
          "record": "Write his route in your own words in English, then say it again in Portuguese.",
          "after": "You followed four steps of Portuguese directions. That is real navigation."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Go straight two blocks and turn left.",
          "accept": [
            "Siga em frente dois quarteirões e vire à esquerda.",
            "siga em frente dois quarteirões e vire à esquerda",
            "Siga reto dois quarteirões e vire à esquerda"
          ],
          "hint": "Siga em frente …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: The bank is next to the bakery.",
          "accept": [
            "O banco fica ao lado da padaria.",
            "O banco é ao lado da padaria.",
            "O banco está ao lado da padaria."
          ],
          "hint": "O banco fica ao lado …"
        }
      },
      {
        "listen": {
          "text": "Vire à direita e a praça fica em frente.",
          "ask": "Where is the square?",
          "replies": [
            "Behind you",
            "In front, after turning right",
            "To the left"
          ],
          "right": 1,
          "why": "Vire à direita is turn right and em frente is ahead. The square is in front of you after the turn."
        }
      },
      {
        "speak": {
          "text": "Vire à direita na esquina.",
          "say": "VEE-ree ah jee-RAY-tuh nah ees-KEE-nuh",
          "means": "Turn right at the corner."
        }
      },
      {
        "pause": "Perguntas? Ask me about no, na, do, da, ao, or any direction. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write a route from your front door to the nearest store in Portuguese: three steps with one landmark.",
          "example": "Saia de casa, vire à direita, siga em frente dois quarteirões. O mercado fica ao lado da escola."
        }
      },
      {
        "say": "Next we make plans, with dates and invitations. Até já!"
      }
    ],
    "recap": [
      "A route is a chain of short commands: siga em frente, atravesse, vire à direita or à esquerda, then the landmark.",
      "em + o = no, em + a = na, de + o = do, de + a = da, a + o = ao. Never write em o or de a.",
      "Landmarks carry the route: ao lado de, em frente a, entre, depois de, antes de.",
      "Count blocks and turns separately, and check right and left before you walk."
    ],
    "words": [
      {
        "term": "atravesse",
        "means": "cross (the street)",
        "say": "ah-trah-VEH-see"
      },
      {
        "term": "saia de",
        "means": "leave; go out of",
        "say": "SY-uh jee"
      },
      {
        "term": "em frente a",
        "means": "in front of",
        "say": "ayn FREN-chee ah"
      },
      {
        "term": "entre",
        "means": "between",
        "say": "EN-tree"
      },
      {
        "term": "depois de",
        "means": "after",
        "say": "jeh-POYSS jee"
      },
      {
        "term": "antes de",
        "means": "before",
        "say": "AN-cheess jee"
      },
      {
        "term": "reto",
        "means": "straight on",
        "say": "HEH-too"
      },
      {
        "term": "a praça",
        "means": "the square",
        "say": "ah PRAH-suh"
      },
      {
        "term": "a farmácia",
        "means": "the pharmacy",
        "say": "ah far-MAH-syuh"
      },
      {
        "term": "a padaria",
        "means": "the bakery",
        "say": "ah pah-dah-REE-uh"
      },
      {
        "term": "com licença",
        "means": "excuse me",
        "say": "kohn lee-SAYN-suh"
      }
    ],
    "homework": {
      "deed": "Write and say a three-step route in Portuguese from your own door",
      "how": "1. Pick a place within ten minutes of where you live.\n2. Write the route in Portuguese with at least three steps and one landmark, using no, na, do, da or ao.\n3. Underline every contraction.\n4. Say the route aloud twice and record it on your phone.\n5. Check each contraction against the rules on the board."
    }
  },
  {
    "id": "port103-7",
    "title": "Minha semana: plans, dates and invitations",
    "minutes": 14,
    "goals": [
      "Say what you are going to do on which day, with ir and a verb",
      "Read and say dates the Brazilian way",
      "Invite someone and answer an invitation"
    ],
    "steps": [
      {
        "say": "Oi, tudo bem? Today you plan a whole week out loud. You already have ir, the months and vamos, and now you use them together.",
        "board": {
          "title": "PORT 103 · Lesson 7: Minha semana",
          "lines": [
            "vou + infinitive for plans",
            "Dates: day first, then the month",
            "Dia 5 de maio · dia primeiro",
            "Convidar, aceitar, recusar"
          ]
        }
      },
      {
        "say": "Plans are easy: ir in the present, then a verb that never changes. Amanhã eu vou estudar. Na sexta nós vamos viajar."
      },
      {
        "say": "You can make a plan about any day. Add a time with às: às sete is at seven, and às oito e meia is at half past eight."
      },
      {
        "phrase": {
          "text": "Na sexta, às sete, vamos jantar.",
          "say": "nah SESS-tah ahss SEH-chee VAH-moos zhan-TAR",
          "means": "On Friday at seven we are going to have dinner."
        }
      },
      {
        "phrase": {
          "text": "Amanhã eu vou estudar.",
          "say": "ah-mah-NYAHN eh-oo VOH ees-too-DAR",
          "means": "Tomorrow I am going to study."
        }
      },
      {
        "say": "The mistake to avoid is conjugating both verbs. Vou estudar is right, and vou estudo is wrong. Only ir changes.",
        "board": {
          "title": "vou + infinitive",
          "lines": [
            "eu vou estudar",
            "ela vai trabalhar",
            "nós vamos viajar",
            "✗ vou estudo · ✓ vou estudar"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence is right?",
          "replies": [
            "Eu vou viajo na sexta.",
            "Eu vou viajar na sexta.",
            "Eu vai viajar na sexta."
          ],
          "right": 1,
          "why": "Only ir changes, and the second verb stays in the infinitive. Vai goes with ele or você, not with eu."
        }
      },
      {
        "say": "Dates in Brazil put the day first. 5/11 is the fifth of November, not May fifth. You say dia cinco de novembro."
      },
      {
        "say": "One exception: the first of a month is dia primeiro, not dia um. So 1/5 is dia primeiro de maio, and all the others use ordinary numbers.",
        "board": {
          "title": "Datas",
          "lines": [
            "5/11 = dia cinco de novembro",
            "1/5 = dia primeiro de maio",
            "Que dia é hoje? — Hoje é dia 12.",
            "Na sexta, dia 15, às sete."
          ]
        }
      },
      {
        "phrase": {
          "text": "Hoje é dia doze de março.",
          "say": "OH-zhee EH JEE-uh DOH-zee jee MAR-soo",
          "means": "Today is the twelfth of March."
        }
      },
      {
        "say": "To ask the date, say Que dia é hoje? To ask about a plan, say Quando é a reunião? The answer begins with dia."
      },
      {
        "speak": {
          "text": "A festa é dia primeiro de maio.",
          "say": "ah FEHSS-tuh EH JEE-uh pree-MAY-roo jee MY-oo",
          "means": "The party is on the first of May."
        }
      },
      {
        "solve": {
          "title": "How many days until the show?",
          "prompt": "Hoje é dia 9 e o show é dia 15, no mesmo mês. How many days until the show?",
          "answer": 6,
          "unit": "days",
          "hints": [
            "Subtract today’s date from the show’s date.",
            "15 − 9.",
            "Fifteen minus nine."
          ],
          "solution": "15 − 9 = 6 days. In Portuguese: faltam seis dias.",
          "after": "Faltam seis dias. A very useful sentence."
        }
      },
      {
        "say": "To invite someone, use vamos with a place, or Quer ir comigo? Vamos ao cinema? uses ao, remember: a plus o."
      },
      {
        "phrase": {
          "text": "Vamos ao cinema na sexta?",
          "say": "VAH-moos OW see-NEH-mah nah SESS-tah",
          "means": "Shall we go to the movies on Friday?"
        }
      },
      {
        "say": "Notice na sexta for on Friday. Em plus a gives na, and for the weekend you say no sábado and no domingo."
      },
      {
        "speak": {
          "text": "Vamos jantar na sexta?",
          "say": "VAH-moos zhan-TAR nah SESS-tah",
          "means": "Shall we have dinner on Friday?"
        }
      },
      {
        "say": "Answers: Vamos, sim! accepts and Combinado means deal. To decline kindly, say Que pena, não posso, mas obrigada pelo convite.",
        "board": {
          "title": "Responder",
          "lines": [
            "Vamos, sim! · Combinado!",
            "Que pena, não posso.",
            "Obrigada pelo convite.",
            "Quem sabe outro dia?"
          ]
        }
      },
      {
        "say": "Combinado means agreed, and Brazilians say it all the time to close a plan. Say it, then repeat the day so nobody gets it wrong."
      },
      {
        "check": {
          "ask": "A friend invites you but you cannot go. Which reply is polite?",
          "replies": [
            "Não.",
            "Que pena, não posso, mas obrigada pelo convite.",
            "Combinado, eu vou!"
          ],
          "right": 1,
          "why": "Que pena says you are sorry, não posso is the refusal and obrigada pelo convite thanks them. Combinado would accept."
        }
      },
      {
        "speak": {
          "text": "Quem sabe outro dia?",
          "say": "KAYN SAH-bee OH-troo JEE-uh",
          "means": "Maybe another day?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Tomorrow we are going to travel.",
          "accept": [
            "Amanhã nós vamos viajar.",
            "Amanhã vamos viajar.",
            "Amanhã a gente vai viajar.",
            "Nós vamos viajar amanhã."
          ],
          "hint": "Amanhã nós vamos …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Shall we go to the movies on Friday?",
          "accept": [
            "Vamos ao cinema na sexta?",
            "Vamos ao cinema na sexta-feira?",
            "Vamos ao cinema na sexta feira?"
          ],
          "hint": "Vamos ao cinema …"
        }
      },
      {
        "listen": {
          "text": "A reunião é dia vinte e oito de agosto.",
          "ask": "When is the meeting?",
          "replies": [
            "August 28",
            "August 20",
            "May 28"
          ],
          "right": 0,
          "why": "Dia vinte e oito de agosto is the 28th of August. Vinte alone would be the 20th."
        }
      },
      {
        "pause": "Perguntas? Ask me about vou plus a verb, dates, or how to invite or decline. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write your next three days in Portuguese, one plan each, with the day and the date.",
          "example": "Amanhã, dia dez, vou estudar. Na sexta, dia onze, vou treinar. No sábado, dia doze, vamos jantar."
        }
      },
      {
        "say": "Next: querer, poder and ter que for real requests and excuses. Tchau!"
      }
    ],
    "recap": [
      "Plans are ir plus an infinitive: only ir changes, and eu vou estudar is right while vou estudo is wrong.",
      "Brazilian dates put the day first: 5/11 is November 5. The first of the month is dia primeiro.",
      "Vamos…? invites, Combinado accepts, and Que pena, não posso, obrigada pelo convite declines kindly.",
      "Counting the days left is subtraction: faltam seis dias."
    ],
    "words": [
      {
        "term": "amanhã",
        "means": "tomorrow",
        "say": "ah-mah-NYAHN"
      },
      {
        "term": "hoje",
        "means": "today",
        "say": "OH-zhee"
      },
      {
        "term": "o convite",
        "means": "the invitation",
        "say": "oo kohn-VEE-chee"
      },
      {
        "term": "convidar",
        "means": "to invite",
        "say": "kohn-vee-DAR"
      },
      {
        "term": "combinado",
        "means": "agreed; deal",
        "say": "kohm-bee-NAH-doo"
      },
      {
        "term": "que pena",
        "means": "what a pity",
        "say": "kee PAY-nuh"
      },
      {
        "term": "dia primeiro",
        "means": "the first (of the month)",
        "say": "JEE-uh pree-MAY-roo"
      },
      {
        "term": "faltam",
        "means": "there are … left",
        "say": "FAHL-tow (nasal)"
      },
      {
        "term": "o cinema",
        "means": "the movies",
        "say": "oo see-NEH-mah"
      },
      {
        "term": "a festa",
        "means": "the party",
        "say": "ah FEHSS-tuh"
      },
      {
        "term": "quem sabe",
        "means": "maybe; who knows",
        "say": "KAYN SAH-bee"
      }
    ],
    "homework": {
      "deed": "Write next week’s plans in Portuguese, with the dates, and invite a friend",
      "how": "1. Open a calendar for the next seven days.\n2. For each day write one plan in Portuguese with vou, vai or vamos plus a verb, and the date written the Brazilian way.\n3. Choose one plan to invite a friend to: write the invitation with Vamos…?\n4. Write both a yes and a polite no for it.\n5. Read the whole week aloud and record it."
    }
  },
  {
    "id": "port103-8",
    "title": "Pedidos e desculpas: querer, poder, ter que",
    "minutes": 14,
    "goals": [
      "Make polite requests with poder and queria",
      "Explain a limit with ter que and decline with a reason",
      "Pick the right one of querer, poder and ter que in context"
    ],
    "steps": [
      {
        "say": "Oi! You know querer, poder and ter que from Unit 1. Today you use them for requests, offers and excuses, the daily work of polite Portuguese.",
        "board": {
          "title": "PORT 103 · Lesson 8: Pedidos e desculpas",
          "lines": [
            "Pode me ajudar? — requests",
            "Eu queria… — wants, softly",
            "Tenho que… — duties and excuses",
            "Não posso, porque tenho que…"
          ]
        }
      },
      {
        "say": "Always give a reason. Não posso alone feels cold, and the reason makes it a friendly answer."
      },
      {
        "say": "Add com licença first when you speak to a stranger. Com licença, pode me ajudar? is the polite way into any conversation."
      },
      {
        "speak": {
          "text": "Com licença, pode me ajudar?",
          "say": "kohn lee-SAYN-suh PAW-jee mee ah-zhoo-DAR",
          "means": "Excuse me, can you help me?"
        }
      },
      {
        "say": "Requests with poder are simple: Pode me ajudar? is can you help me? and Pode repetir? is can you repeat that? Add por favor and you are done."
      },
      {
        "phrase": {
          "text": "Pode me ajudar, por favor?",
          "say": "PAW-jee mee ah-zhoo-DAR pooh fah-VOR",
          "means": "Can you help me, please?"
        }
      },
      {
        "say": "Queria is softer than quero. Eu queria um café is I would like a coffee. Quero um café sounds like a demand.",
        "board": {
          "title": "Pedidos",
          "lines": [
            "Pode repetir? · Pode me ajudar?",
            "Eu queria um café.",
            "Quero = direct, a bit blunt",
            "Queria = polite, usual in shops"
          ]
        }
      },
      {
        "speak": {
          "text": "Eu queria um suco de manga, por favor.",
          "say": "EH-oo keh-REE-uh oong SOO-koo jee MAN-guh pooh fah-VOR",
          "means": "I would like a mango juice, please."
        }
      },
      {
        "check": {
          "ask": "You order at a juice bar and want to sound polite. What do you say?",
          "replies": [
            "Quero um suco.",
            "Eu queria um suco, por favor.",
            "Me dá um suco."
          ],
          "right": 1,
          "why": "Eu queria … por favor is the polite shop form. Quero and me dá are direct and can sound abrupt to a stranger."
        }
      },
      {
        "say": "Ter que is a duty. Tenho que trabalhar is I have to work. The next verb stays in the infinitive, like vou plus a verb."
      },
      {
        "phrase": {
          "text": "Tenho que trabalhar amanhã.",
          "say": "TEN-yoo kee trah-bah-LYAR ah-mah-NYAHN",
          "means": "I have to work tomorrow."
        }
      },
      {
        "say": "Ter que is also what you use for a weekly duty. Tenho que pagar a conta or Temos que sair às seis are normal sentences."
      },
      {
        "phrase": {
          "text": "Temos que sair às seis.",
          "say": "TAY-moos kee sah-EER ahss SAYSS",
          "means": "We have to leave at six."
        }
      },
      {
        "say": "Poder can mean able or allowed. Não posso is I can’t, and a reason makes it kind: Não posso, porque tenho que estudar.",
        "board": {
          "title": "Dizer não",
          "lines": [
            "Não posso, porque tenho que…",
            "Desculpa, não dá hoje.",
            "Posso ir mais tarde?",
            "porque = because · mas = but"
          ]
        }
      },
      {
        "say": "Posso can also ask permission, as in Posso entrar? or Posso sentar aqui? These are the first words in any room."
      },
      {
        "check": {
          "ask": "Which sentence says “I can’t come because I have to work”?",
          "replies": [
            "Não quero vir porque posso trabalhar.",
            "Não posso vir porque tenho que trabalhar.",
            "Não tenho que vir porque quero trabalhar."
          ],
          "right": 1,
          "why": "Não posso is I can’t and tenho que trabalhar is I have to work. The others mix the verbs up."
        }
      },
      {
        "solve": {
          "title": "How long is the trip?",
          "prompt": "You have to leave work at 18:00 and the trip to the party takes 2 hours 15 minutes. How many minutes is the trip?",
          "answer": 135,
          "unit": "minutes",
          "hints": [
            "Change the 2 hours into minutes first.",
            "2 × 60 = 120, then add 15.",
            "120 + 15."
          ],
          "solution": "2 hours = 120 minutes, plus 15 = 135 minutes: cento e trinta e cinco.",
          "after": "Cento e trinta e cinco minutos. Then you know when to leave."
        }
      },
      {
        "say": "Mistakes to catch: quero where queria is expected, tenho without que, and a conjugated second verb. Tenho que trabalhar, never tenho que trabalho.",
        "board": {
          "title": "Erros comuns",
          "lines": [
            "✗ tenho trabalhar → ✓ tenho que trabalhar",
            "✗ posso vou → ✓ posso ir",
            "queria, not quero, in shops",
            "porque (because) ≠ por que (why)"
          ]
        }
      },
      {
        "phrase": {
          "text": "Posso ir mais tarde?",
          "say": "POH-soo EER MYSS TAR-jee",
          "means": "Can I go later?"
        }
      },
      {
        "speak": {
          "text": "Desculpa, hoje não dá.",
          "say": "dees-KOOL-pah OH-zhee NOWN DAH",
          "means": "Sorry, today is not possible."
        }
      },
      {
        "say": "Não dá hoje is the everyday way to say it just does not work today. Brazilians use dá for many things that are possible or not."
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Can you repeat, please?",
          "accept": [
            "Pode repetir, por favor?",
            "Você pode repetir, por favor?",
            "Pode repetir?",
            "Poderia repetir, por favor?"
          ],
          "hint": "Pode … por favor?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I can’t, because I have to work.",
          "accept": [
            "Não posso, porque tenho que trabalhar.",
            "Eu não posso, porque eu tenho que trabalhar.",
            "Não posso porque tenho que trabalhar."
          ],
          "hint": "Não posso, porque …"
        }
      },
      {
        "listen": {
          "text": "Desculpa, não posso hoje. Tenho que estudar.",
          "ask": "Why can’t she come?",
          "replies": [
            "She is tired",
            "She has to study",
            "She does not want to"
          ],
          "right": 1,
          "why": "Tenho que estudar is I have to study. Não posso is can’t, not don’t want to."
        }
      },
      {
        "check": {
          "ask": "A friend asks “Quer ir ao cinema?” and you want to go but have homework. Which reply is best?",
          "replies": [
            "Quero, mas tenho que estudar. Posso ir mais tarde?",
            "Não quero, tenho que querer.",
            "Posso, mas quero que estudar."
          ],
          "right": 0,
          "why": "Quero says you want, tenho que estudar gives the duty, and Posso ir mais tarde? offers a way. The others mangle the verbs."
        }
      },
      {
        "pause": "Perguntas? Ask me about queria and quero, não posso, or tenho que. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write one real request, one real duty and one polite refusal in Portuguese, using queria, tenho que and não posso.",
          "example": "Eu queria um café. Tenho que ligar para a minha mãe. Não posso hoje, porque tenho que estudar."
        }
      },
      {
        "say": "Unit 3 puts all of this to work: checkout, rides and messages. Tchau!"
      }
    ],
    "recap": [
      "Queria with por favor is the polite way to ask in a shop. Quero alone can sound blunt.",
      "Pode + infinitive asks for help: Pode me ajudar? Pode repetir?",
      "Tenho que + infinitive says what you must do, and Não posso, porque tenho que… declines with a reason.",
      "The second verb never changes: tenho que trabalhar, posso ir."
    ],
    "words": [
      {
        "term": "eu queria",
        "means": "I would like",
        "say": "EH-oo keh-REE-uh"
      },
      {
        "term": "pode me ajudar?",
        "means": "can you help me?",
        "say": "PAW-jee mee ah-zhoo-DAR"
      },
      {
        "term": "pode repetir?",
        "means": "can you repeat?",
        "say": "PAW-jee heh-peh-CHEER"
      },
      {
        "term": "tenho que",
        "means": "I have to",
        "say": "TEN-yoo kee"
      },
      {
        "term": "não posso",
        "means": "I can’t",
        "say": "NOWN POH-soo"
      },
      {
        "term": "não dá",
        "means": "it’s not possible",
        "say": "NOWN DAH"
      },
      {
        "term": "mais tarde",
        "means": "later",
        "say": "MYSS TAR-jee"
      },
      {
        "term": "porque",
        "means": "because",
        "say": "POOR-kee"
      },
      {
        "term": "desculpa",
        "means": "sorry",
        "say": "dees-KOOL-pah"
      },
      {
        "term": "o pedido",
        "means": "the request; the order",
        "say": "oo peh-JEE-doo"
      },
      {
        "term": "o dever",
        "means": "the duty; the homework",
        "say": "oo deh-VEHR"
      }
    ],
    "homework": {
      "deed": "Write and record five polite requests and excuses in Portuguese",
      "how": "1. Imagine five situations: ordering, asking for help, asking someone to repeat, turning down an invitation and asking to come later.\n2. Write one Portuguese sentence for each, using queria, pode, tenho que or não posso.\n3. Check that every second verb is in the infinitive.\n4. Say each sentence aloud with a friendly tone.\n5. Record all five as one voice memo."
    }
  },
  {
    "id": "port103-9",
    "title": "No caixa: CPF, Pix and paying in installments",
    "minutes": 14,
    "goals": [
      "Handle a supermarket checkout: bag, CPF, card or Pix",
      "Understand à vista, parcelado and sem juros",
      "Pay and confirm a Pix safely, then tell a friend about it"
    ],
    "steps": [
      {
        "say": "Oi! Unit 3 is about real tasks. Today is a supermarket checkout in Brazil, where you hear the same few questions in the same order.",
        "board": {
          "title": "PORT 103 · Lesson 9: No caixa",
          "lines": [
            "A checkout in Brazil, step by step",
            "CPF na nota? Quer sacola?",
            "Débito, crédito, Pix; à vista ou parcelado",
            "Confirm the Pix, then tell a friend"
          ]
        }
      },
      {
        "say": "Our case: you buy groceries for R$ 120. The cashier, a caixa, scans everything and then asks her questions. Learn them as a set."
      },
      {
        "say": "First, CPF na nota? The CPF is a Brazilian taxpayer number, and shops ask whether to put it on the nota fiscal, the receipt.",
        "board": {
          "title": "As perguntas do caixa",
          "lines": [
            "CPF na nota?",
            "Quer sacola?",
            "Débito ou crédito?",
            "À vista ou parcelado?"
          ]
        }
      },
      {
        "phrase": {
          "text": "CPF na nota?",
          "say": "seh-peh-EF-ee nah NOH-tah",
          "means": "Do you want your tax number on the receipt?"
        }
      },
      {
        "say": "A visitor without a CPF just says Sem CPF, obrigado. You never have to give personal numbers you do not want to give."
      },
      {
        "say": "Many shops ask for your CPF at every purchase, because it can give the shopper a tax benefit. For you it is optional."
      },
      {
        "speak": {
          "text": "Sem CPF, obrigado.",
          "say": "SAYN seh-peh-EF-ee oh-bree-GAH-doo",
          "means": "No tax number, thank you."
        }
      },
      {
        "say": "Quer sacola? asks whether you want a bag, which many shops charge for. Say Não precisa, tenho a minha if you brought your own."
      },
      {
        "phrase": {
          "text": "Quer sacola? Não precisa, obrigada.",
          "say": "KEHR sah-KOH-luh. NOWN preh-SEE-zuh oh-bree-GAH-duh",
          "means": "Do you want a bag? No need, thanks."
        }
      },
      {
        "check": {
          "ask": "The cashier asks “Quer sacola?” and you brought your own bag. What do you say?",
          "replies": [
            "Quero um quilo.",
            "Não precisa, obrigado.",
            "Sem CPF, obrigado."
          ],
          "right": 1,
          "why": "Não precisa means no need. Sem CPF answers a different question, and quero um quilo is about weight."
        }
      },
      {
        "say": "Now payment. Débito ou crédito? is debit or credit. À vista means in one payment, and parcelado means split into parcelas, installments.",
        "board": {
          "title": "Pagando",
          "lines": [
            "À vista = one payment",
            "Parcelado = in installments",
            "em três vezes = three payments",
            "sem juros = no interest"
          ]
        }
      },
      {
        "say": "Em quantas vezes? asks how many payments, and Em três vezes sem juros is three payments with no interest. Check the sem juros before you agree."
      },
      {
        "phrase": {
          "text": "Em três vezes sem juros.",
          "say": "ayn TRAYSS VEH-zeess sayn ZHOO-roos",
          "means": "In three payments, no interest."
        }
      },
      {
        "solve": {
          "title": "Split the bill",
          "prompt": "Your groceries come to R$ 120 and you pay em três vezes sem juros. How much is each parcela, in reais?",
          "answer": 40,
          "unit": "reais",
          "hints": [
            "Divide the total by the number of payments.",
            "120 ÷ 3.",
            "Three times 40 is 120."
          ],
          "solution": "120 ÷ 3 = 40, so each parcela is R$ 40: quarenta reais.",
          "after": "Quarenta reais por mês. Say it back as a vendor would."
        }
      },
      {
        "say": "Pix is the other way. The cashier shows a QR code, or you give a chave Pix, a key such as a phone number. You then see the name of who gets the money.",
        "board": {
          "title": "Pix com cuidado",
          "lines": [
            "Aponte a câmera para o QR code",
            "Chave Pix: telefone, e-mail, CPF",
            "Confira o nome e o valor",
            "Só então confirme"
          ]
        }
      },
      {
        "say": "The safety rule is simple. Before you confirm any Pix, read the name and the amount. A Pix is instant and hard to undo."
      },
      {
        "check": {
          "ask": "Before you confirm a Pix, what must you check?",
          "replies": [
            "The weather",
            "The name of the receiver and the amount",
            "Only the time of day"
          ],
          "right": 1,
          "why": "A Pix goes through at once. Read the receiver’s name and the amount first, because a wrong one is hard to reverse."
        }
      },
      {
        "lab": {
          "title": "Paying at the juice bar",
          "at": 1,
          "intro": "Come to the juice bar. Jussara has her maquininha, the card machine, and a QR code taped to the counter. Pay for your bag of fruit.",
          "steps": [
            {
              "do": "Ask for the total",
              "see": "You say “Quanto fica tudo?” Jussara taps the machine: “Fica cento e vinte reais. CPF na nota?”"
            },
            {
              "do": "Answer the CPF question",
              "ask": "You are a visitor. What do you say?",
              "replies": [
                "Sem CPF, obrigada.",
                "Quero sacola.",
                "Cento e vinte."
              ],
              "right": 0,
              "why": "Sem CPF, obrigada: no tax number, thanks. Quero sacola would answer another question."
            },
            {
              "do": "Choose how to pay",
              "ask": "You want three payments and no interest. What do you say?",
              "replies": [
                "Em três vezes sem juros.",
                "À vista e sem sacola.",
                "Débito, por favor."
              ],
              "right": 0,
              "why": "Em três vezes sem juros means three payments, no interest. Débito would be paying at once."
            },
            {
              "do": "Check the card machine",
              "ask": "The machine shows “3x R$ 40,00”. Is that right?",
              "replies": [
                "Yes, 3 × 40 = 120",
                "No, it should be 30",
                "No, it should be 60"
              ],
              "right": 0,
              "why": "Three payments of forty are 120, so the machine is right. Always read the screen before you tap."
            },
            {
              "do": "Take the receipt",
              "see": "The machine prints your comprovante. Jussara hands it over: “Aqui está a nota. Obrigada, viu?”"
            }
          ],
          "record": "Write the whole checkout in Portuguese: the four questions you were asked and your four answers.",
          "after": "That is a real checkout, start to finish. You can do it at any market in Brazil."
        }
      },
      {
        "say": "The result of a task is usually told to someone. After paying a friend back, a short message does it: Mandei vinte e cinco reais por Pix. Conferiu?"
      },
      {
        "phrase": {
          "text": "Mandei vinte e cinco reais por Pix.",
          "say": "mahn-DAY VEEN-chee ee SEEN-koo heh-AYSS pohr PEEKS",
          "means": "I sent twenty-five reais by Pix."
        }
      },
      {
        "speak": {
          "text": "Posso passar o cartão?",
          "say": "POH-soo pah-SAR oo kar-TOW (nasal)",
          "means": "Can I swipe the card?"
        }
      },
      {
        "speak": {
          "text": "Débito ou crédito?",
          "say": "DEH-bee-too oh KREH-jee-too",
          "means": "Debit or credit?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Three payments, no interest.",
          "accept": [
            "Em três vezes sem juros.",
            "Três vezes sem juros.",
            "Em 3 vezes sem juros."
          ],
          "hint": "Em três …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I sent twenty reais by Pix.",
          "accept": [
            "Mandei vinte reais por Pix.",
            "Eu mandei vinte reais por Pix.",
            "Enviei vinte reais por Pix."
          ],
          "hint": "Mandei …"
        }
      },
      {
        "listen": {
          "text": "Fica cento e oitenta reais. À vista ou parcelado?",
          "ask": "How much, and what is the question?",
          "replies": [
            "R$ 180; one payment or installments?",
            "R$ 108; card or Pix?",
            "R$ 118; with a bag?"
          ],
          "right": 0,
          "why": "Cento e oitenta is 180, and à vista ou parcelado asks whether you pay at once or in installments."
        }
      },
      {
        "check": {
          "ask": "A sign says “6x sem juros”. What does it offer?",
          "replies": [
            "Six months of interest",
            "Six payments with no interest",
            "Six kilos for free"
          ],
          "right": 1,
          "why": "Seis vezes is six payments, and sem juros means no interest. Always check this before agreeing."
        }
      },
      {
        "pause": "Perguntas? Ask me about the cashier’s questions, installments or paying safely by Pix. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write a message to a friend, in Portuguese, saying you paid your share by Pix: the amount, what it was for and a question.",
          "example": "Oi! Mandei vinte e cinco reais por Pix, a minha parte da pizza. Conferiu?"
        }
      },
      {
        "say": "Next we get around the city by bus and by app. Tchau!"
      }
    ],
    "recap": [
      "The cashier’s set: CPF na nota? Quer sacola? Débito ou crédito? À vista ou parcelado? Learn them as one routine.",
      "You may say Sem CPF, obrigado. Parcelado means installments: em três vezes sem juros is three payments, no interest.",
      "Divide a total by the number of vezes to find each parcela.",
      "Before confirming a Pix, read the receiver’s name and the amount, then tell the person: Mandei … por Pix."
    ],
    "words": [
      {
        "term": "o caixa",
        "means": "the checkout; the cashier",
        "say": "oo KY-shah"
      },
      {
        "term": "a nota fiscal",
        "means": "the receipt",
        "say": "ah NOH-tah feess-KAHW"
      },
      {
        "term": "a sacola",
        "means": "the (shopping) bag",
        "say": "ah sah-KOH-luh"
      },
      {
        "term": "à vista",
        "means": "in one payment",
        "say": "ah VEES-tah"
      },
      {
        "term": "parcelado",
        "means": "in installments",
        "say": "par-seh-LAH-doo"
      },
      {
        "term": "sem juros",
        "means": "no interest",
        "say": "sayn ZHOO-roos"
      },
      {
        "term": "a maquininha",
        "means": "the card machine",
        "say": "ah mah-kee-NEEN-yah"
      },
      {
        "term": "o comprovante",
        "means": "the proof of payment",
        "say": "oo kohm-proh-VAN-chee"
      },
      {
        "term": "a chave Pix",
        "means": "the Pix key",
        "say": "ah SHAH-vee PEEKS"
      },
      {
        "term": "mandar",
        "means": "to send",
        "say": "man-DAR"
      }
    ],
    "homework": {
      "deed": "Write a checkout script in Portuguese and practice it twice aloud",
      "how": "1. Write the six or seven lines of a supermarket checkout: the cashier’s questions and your answers.\n2. Include CPF na nota, a sacola, how you pay and one number.\n3. Work out each parcela if you split a R$ 150 bill em três vezes.\n4. Write a short message to a friend about a Pix you sent.\n5. Read the whole script aloud twice with a friend or alone."
    }
  },
  {
    "id": "port103-10",
    "title": "De ônibus e de aplicativo: getting across the city",
    "minutes": 14,
    "goals": [
      "Give a destination to a driver and ask where to get off",
      "Check a ride before you get in, and say where to stop",
      "Tell someone when you will arrive"
    ],
    "steps": [
      {
        "say": "Oi! A city only works if you can move around it. Today the case is a ride across São Paulo, by bus, by app and on foot.",
        "board": {
          "title": "PORT 103 · Lesson 10: De ônibus e de aplicativo",
          "lines": [
            "Vou para…: giving a destination",
            "Pode parar aqui? Where to get off",
            "Check the car and the driver first",
            "Estou chegando: telling people"
          ]
        }
      },
      {
        "say": "Start with the bus. The question is Esse ônibus vai para a Avenida Paulista? and the driver answers Vai, sim, or Não, pega o outro."
      },
      {
        "phrase": {
          "text": "Esse ônibus vai para a Avenida Paulista?",
          "say": "EH-see OH-nee-boos VY PAH-ruh ah ah-veh-NEE-dah pow-LEES-tah",
          "means": "Does this bus go to Avenida Paulista?"
        }
      },
      {
        "say": "In São Paulo you pay with a card called the Bilhete Único, or with a contactless card where the city allows it. Ask Quanto é a passagem?",
        "board": {
          "title": "No ônibus",
          "lines": [
            "Esse ônibus vai para…?",
            "Quanto é a passagem?",
            "Onde eu desço?",
            "Pode avisar quando chegar?"
          ]
        }
      },
      {
        "say": "Fares change from city to city and year to year, so always ask. In many cities the driver or a turnstile takes the payment."
      },
      {
        "speak": {
          "text": "Quanto é a passagem?",
          "say": "KWAN-too EH ah pah-SAH-zhayn",
          "means": "How much is the fare?"
        }
      },
      {
        "say": "To get off, say Eu desço aqui, or ask the driver or another passenger, Pode avisar quando chegar na Paulista?"
      },
      {
        "phrase": {
          "text": "Pode avisar quando chegar na Paulista?",
          "say": "PAW-jee ah-vee-ZAR KWAN-doo sheh-GAR nah pow-LEES-tah",
          "means": "Can you tell me when we get to Paulista?"
        }
      },
      {
        "check": {
          "ask": "You want the driver to tell you when you arrive. What do you say?",
          "replies": [
            "Onde fica a Paulista?",
            "Pode avisar quando chegar na Paulista?",
            "Quanto custa a Paulista?"
          ],
          "right": 1,
          "why": "Pode avisar quando chegar is can you tell me when we arrive. Onde fica asks where a place is, and quanto custa is for prices."
        }
      },
      {
        "say": "Now an app ride, with Uber or 99. The app shows the driver’s name, the car and the placa, the license plate. Check them before you get in.",
        "board": {
          "title": "De aplicativo",
          "lines": [
            "Confira a placa e o nome do motorista",
            "Qual é o seu nome?",
            "Vou para a rua Augusta",
            "Pode me deixar na esquina?"
          ]
        }
      },
      {
        "say": "Metrô is the subway, and Onde fica a estação mais perto? will find you the nearest station. Many trips mix metrô and walking.",
        "board": {
          "title": "Metrô e a pé",
          "lines": [
            "Onde fica a estação de metrô?",
            "Qual é a linha?",
            "Faça baldeação = change lines",
            "A pé: dez minutos"
          ]
        }
      },
      {
        "say": "Match the plate and the name on the app before you open the door. And ask the driver your name, rather than telling him yours."
      },
      {
        "check": {
          "ask": "Before getting into an app ride, what should you do?",
          "replies": [
            "Check that the plate and name match the app",
            "Give your name first",
            "Wait for a taxi instead"
          ],
          "right": 0,
          "why": "The app shows the plate and driver’s name. Matching them before you open the door is the standard safety check."
        }
      },
      {
        "speak": {
          "text": "Eu vou para a rua Augusta.",
          "say": "EH-oo VOH PAH-ruh ah HOO-ah ow-GOOSS-tah",
          "means": "I am going to Augusta Street."
        }
      },
      {
        "say": "To stop the car, say Pode me deixar aqui? or Pode parar na esquina, por favor? Aqui and ali mean here and there."
      },
      {
        "phrase": {
          "text": "Pode me deixar na esquina?",
          "say": "PAW-jee mee day-SHAR nah ees-KEE-nuh",
          "means": "Can you drop me at the corner?"
        }
      },
      {
        "lab": {
          "title": "Buying a ticket for the bus",
          "at": 2,
          "intro": "Come to the ticket window. Seu Raimundo sells bus tickets and has a board of departures behind him.",
          "steps": [
            {
              "do": "Ask for the ticket",
              "see": "You say “Boa tarde! Uma passagem para a capital, por favor.” Seu Raimundo: “Para hoje? O ônibus sai às catorze e trinta.”"
            },
            {
              "do": "Read the board",
              "ask": "The bus leaves às catorze e trinta. What time is that?",
              "replies": [
                "2:30 PM",
                "4:30 PM",
                "4:14 PM"
              ],
              "right": 0,
              "why": "Catorze is 14 on the 24-hour clock, which is 2 PM, and e trinta adds thirty minutes: 2:30 PM."
            },
            {
              "do": "Ask where to wait",
              "ask": "What do you ask to learn which gate it leaves from?",
              "replies": [
                "De qual plataforma sai?",
                "Quanto custa o ônibus?",
                "Onde fica o troco?"
              ],
              "right": 0,
              "why": "De qual plataforma sai? asks from which platform it leaves. The other questions are about price and change."
            },
            {
              "do": "Pay",
              "see": "Seu Raimundo says “Setenta e cinco reais.” You pay with Pix, and the ticket prints with seat, platform and time. “Boa viagem!”"
            }
          ],
          "record": "Write the ticket in Portuguese: where, what time, the platform and the price in words.",
          "after": "You asked for a ticket, read a board and paid. That is what travelers do every day."
        }
      },
      {
        "say": "The result of a ride is a message. When you are on the way, tell someone: Estou a caminho. Chego em quinze minutos. Short and clear."
      },
      {
        "say": "Say how long: em dez minutos or daqui a dez minutos. Both mean in ten minutes, and daqui a is the one you hear most."
      },
      {
        "phrase": {
          "text": "Estou a caminho. Chego em quinze minutos.",
          "say": "ees-TOH ah kah-MEEN-yoo. SHEH-goo ayn KEEN-zee mee-NOO-toos",
          "means": "I am on my way. I will arrive in fifteen minutes."
        }
      },
      {
        "speak": {
          "text": "Estou chegando.",
          "say": "ees-TOH sheh-GAN-doo",
          "means": "I am arriving."
        }
      },
      {
        "speak": {
          "text": "Eu desço aqui, por favor.",
          "say": "EH-oo DEH-soo ah-KEE pooh fah-VOR",
          "means": "I am getting off here, please."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Can you drop me at the corner?",
          "accept": [
            "Pode me deixar na esquina?",
            "Você pode me deixar na esquina?",
            "Pode me deixar na esquina, por favor?"
          ],
          "hint": "Pode me … na esquina?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I am on my way. I will arrive in ten minutes.",
          "accept": [
            "Estou a caminho. Chego em dez minutos.",
            "Estou a caminho, chego em dez minutos.",
            "Estou indo. Chego em dez minutos."
          ],
          "hint": "Estou a caminho. Chego …"
        }
      },
      {
        "listen": {
          "text": "O ônibus sai às dezessete e quinze, da plataforma três.",
          "ask": "When and from where?",
          "replies": [
            "5:15 PM, platform 3",
            "5:50 PM, platform 13",
            "7:15 PM, platform 3"
          ],
          "right": 0,
          "why": "Dezessete is 17, which is 5 PM, and e quinze adds fifteen minutes. Da plataforma três is from platform three."
        }
      },
      {
        "check": {
          "ask": "Which message tells a friend you will be ten minutes late?",
          "replies": [
            "Chego em dez minutos.",
            "Vou chegar dez minutos atrasado.",
            "Fica a dez minutos."
          ],
          "right": 1,
          "why": "Vou chegar dez minutos atrasado says I will arrive ten minutes late. Chego em dez minutos only says when you arrive."
        }
      },
      {
        "pause": "Perguntas? Ask me about buses, rides, getting off or telling people when you arrive. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the message you would send a friend when you are on a bus and will be fifteen minutes late.",
          "example": "Oi! Estou no ônibus, mas o trânsito está ruim. Vou chegar quinze minutos atrasada. Desculpa!"
        }
      },
      {
        "say": "Next, booking something by message, like a haircut. Tchau!"
      }
    ],
    "recap": [
      "Ask Esse ônibus vai para…? and Pode avisar quando chegar? then Eu desço aqui to get off.",
      "On an app ride, match the plate and the driver’s name before you get in, and say Pode me deixar na esquina?",
      "Times on a board use 24 hours: catorze e trinta is 2:30 PM.",
      "Tell people early: Estou a caminho. Chego em quinze minutos, or Vou chegar atrasado."
    ],
    "words": [
      {
        "term": "o ônibus",
        "means": "the bus",
        "say": "oo OH-nee-boos"
      },
      {
        "term": "a passagem",
        "means": "the fare; the ticket",
        "say": "ah pah-SAH-zhayn"
      },
      {
        "term": "o motorista",
        "means": "the driver",
        "say": "oo moh-toh-REESS-tah"
      },
      {
        "term": "a placa",
        "means": "the license plate",
        "say": "ah PLAH-kah"
      },
      {
        "term": "descer",
        "means": "to get off",
        "say": "deh-SEHR"
      },
      {
        "term": "deixar",
        "means": "to drop off; to leave",
        "say": "day-SHAR"
      },
      {
        "term": "avisar",
        "means": "to let someone know",
        "say": "ah-vee-ZAR"
      },
      {
        "term": "a caminho",
        "means": "on the way",
        "say": "ah kah-MEEN-yoo"
      },
      {
        "term": "atrasado",
        "means": "late",
        "say": "ah-trah-ZAH-doo"
      },
      {
        "term": "a plataforma",
        "means": "the platform",
        "say": "ah plah-tah-FOR-mah"
      }
    ],
    "homework": {
      "deed": "Plan a Brazilian bus or ride trip in Portuguese and write the messages",
      "how": "1. Pick a real route in a Brazilian city on a map app, such as Aeroporto de Guarulhos to a hotel in São Paulo.\n2. Write what you would say to the driver: the destination, a question about the fare and where to get off.\n3. Write the message you send a friend when you are on the way.\n4. Write a second message saying you will be late.\n5. Read both messages aloud and save the file."
    }
  },
  {
    "id": "port103-11",
    "title": "Marcando horário pelo WhatsApp",
    "minutes": 14,
    "goals": [
      "Book, confirm and move an appointment by message",
      "Use polite message openings and closings",
      "Check the price and the time before you confirm"
    ],
    "steps": [
      {
        "say": "Oi! In Brazil a great deal of daily business happens on WhatsApp: a barber, a dentist’s reception, a repair. Today you book a haircut by message.",
        "board": {
          "title": "PORT 103 · Lesson 11: Marcando horário",
          "lines": [
            "Gostaria de marcar um horário",
            "Tem horário na quinta, às 15h?",
            "Confirmar, remarcar, cancelar",
            "Preço e endereço antes de confirmar"
          ]
        }
      },
      {
        "say": "Start with a greeting that fits the hour: Bom dia, Boa tarde or Boa noite. Then say who you are and what you need, in one line."
      },
      {
        "say": "Gostaria de marcar um horário is the polite way to ask for an appointment. Gostaria is softer than queria, and you will meet it again later.",
        "board": {
          "title": "A primeira mensagem",
          "lines": [
            "Boa tarde! Meu nome é Pedro.",
            "Gostaria de marcar um horário.",
            "Para corte e barba.",
            "Tem horário na quinta?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Boa tarde! Meu nome é Pedro.",
          "say": "BOH-ah TAR-jee MEH-oo NOH-mee EH PEH-droo",
          "means": "Good afternoon! My name is Pedro."
        }
      },
      {
        "say": "Brazilians often send voice notes on WhatsApp, but with a business a written message is clearer, and you can check it later."
      },
      {
        "phrase": {
          "text": "Gostaria de marcar um horário.",
          "say": "goh-stah-REE-uh jee mar-KAR oong oh-RAH-ree-oo",
          "means": "I would like to book an appointment."
        }
      },
      {
        "say": "The shop answers with times. Tenho às 15h ou às 16h30. Pode ser? Say Pode ser to accept, or Pode ser às 16h to suggest another time."
      },
      {
        "phrase": {
          "text": "Tem horário na quinta às 15h?",
          "say": "TAYN oh-RAH-ree-oo nah KEEN-tah ahss keen-ZEE oh-RAHSS",
          "means": "Is there an opening on Thursday at 3 PM?"
        }
      },
      {
        "speak": {
          "text": "Pode ser às 16h?",
          "say": "PAW-jee SEHR ahss dee-zeh-SAYSS oh-RAHSS",
          "means": "Could it be at 4 PM?"
        }
      },
      {
        "check": {
          "ask": "The shop offers Thursday at 3:00 PM and you accept. What do you write?",
          "replies": [
            "Pode ser, obrigado!",
            "Não posso, tenho que trabalhar.",
            "Quanto custa a passagem?"
          ],
          "right": 0,
          "why": "Pode ser is that works, so it accepts the time. Não posso would refuse, and the third is about a bus fare."
        }
      },
      {
        "say": "Notice the little words that keep a message friendly: por favor, obrigado, desculpe. Without them a short message can sound cold."
      },
      {
        "speak": {
          "text": "Boa tarde, tudo bem?",
          "say": "BOH-ah TAR-jee TOO-doo BAYN",
          "means": "Good afternoon, how are you?"
        }
      },
      {
        "say": "Ask about the price before you confirm. Quanto custa o corte com a barba? The shop might say Corte, quarenta e cinco, e a barba, vinte e cinco.",
        "board": {
          "title": "Preço e pagamento",
          "lines": [
            "Quanto custa o corte e a barba?",
            "Corte R$ 45 + barba R$ 25",
            "Aceita Pix? Cartão?",
            "Qual é o endereço?"
          ]
        }
      },
      {
        "solve": {
          "title": "Total with a discount",
          "prompt": "A haircut is R$ 45, a beard trim is R$ 25, and the shop gives 10% off if you pay by Pix. What do you pay by Pix, in reais?",
          "answer": 63,
          "unit": "reais",
          "hints": [
            "Add the two prices first, then take 10% off the total.",
            "45 + 25 = 70. Ten percent of 70 is 7.",
            "70 − 7."
          ],
          "solution": "45 + 25 = 70. 10% of 70 = 7. 70 − 7 = R$ 63: sessenta e três reais.",
          "after": "Sessenta e três. Always ask what the final price is."
        }
      },
      {
        "say": "Now confirm. Fica confirmado: quinta-feira, às 15h, corte e barba. Writing it back is a good habit because it catches a mistake."
      },
      {
        "phrase": {
          "text": "Fica confirmado: quinta, às 15h.",
          "say": "FEE-kah kohn-feer-MAH-doo KEEN-tah ahss keen-ZEE oh-RAHSS",
          "means": "It is confirmed: Thursday at 3 PM."
        }
      },
      {
        "say": "Plans change. Preciso remarcar means I need to reschedule, and Preciso cancelar means I need to cancel. Say sorry first and give the new time.",
        "board": {
          "title": "Mudar o horário",
          "lines": [
            "Preciso remarcar.",
            "Desculpe, não vou poder ir.",
            "Pode ser na sexta?",
            "Obrigado pela compreensão."
          ]
        }
      },
      {
        "check": {
          "ask": "You cannot make Thursday and want Friday instead. What do you write?",
          "replies": [
            "Preciso remarcar. Pode ser na sexta?",
            "Fica confirmado para quinta.",
            "Quanto custa na sexta?"
          ],
          "right": 0,
          "why": "Preciso remarcar is I need to reschedule, and Pode ser na sexta? proposes the new day. The other two do not reschedule."
        }
      },
      {
        "say": "A good message is short, polite and complete: greeting, name, what you want, when, and thanks. Boa tarde is the safe way to open with a business."
      },
      {
        "say": "Close with Obrigado or Obrigada and, if you want, Até quinta! Gender matters here: a man writes obrigado and a woman obrigada."
      },
      {
        "speak": {
          "text": "Preciso remarcar, por favor.",
          "say": "preh-SEE-zoo heh-mar-KAR pooh fah-VOR",
          "means": "I need to reschedule, please."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I would like to book an appointment for Thursday.",
          "accept": [
            "Gostaria de marcar um horário para quinta.",
            "Gostaria de marcar um horário para quinta-feira.",
            "Eu gostaria de marcar um horário para quinta."
          ],
          "hint": "Gostaria de marcar …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: It is confirmed. Thank you!",
          "accept": [
            "Fica confirmado. Obrigado!",
            "Fica confirmado. Obrigada!",
            "Confirmado. Obrigado!",
            "Confirmado. Obrigada!"
          ],
          "hint": "Fica …"
        }
      },
      {
        "listen": {
          "text": "Boa tarde! Tenho horário na sexta às dezesseis horas. Pode ser?",
          "ask": "When is the opening?",
          "replies": [
            "Friday at 4 PM",
            "Thursday at 6 PM",
            "Friday at 6 AM"
          ],
          "right": 0,
          "why": "Sexta is Friday, and dezesseis horas is 16:00, which is 4 PM."
        }
      },
      {
        "pause": "Perguntas? Ask me about greetings, booking, confirming or moving an appointment. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the first message to book something you really need (a barber, a clinic reception, a repair) in Portuguese.",
          "example": "Boa tarde! Meu nome é Ana. Gostaria de marcar um horário para quinta-feira à tarde. Tem horário às 15h?"
        }
      },
      {
        "say": "Next, the working day: a colleague, a meeting and an email. Até logo!"
      }
    ],
    "recap": [
      "Open with Bom dia or Boa tarde and your name, then Gostaria de marcar um horário.",
      "Pode ser? accepts or proposes a time, and Fica confirmado, with the day and hour, closes it.",
      "Ask the final price and how to pay before you confirm; some shops give a small discount for Pix.",
      "To change a plan, say Preciso remarcar and offer a new day. Obrigado for men, obrigada for women."
    ],
    "words": [
      {
        "term": "marcar um horário",
        "means": "to book an appointment",
        "say": "mar-KAR oong oh-RAH-ree-oo"
      },
      {
        "term": "o horário",
        "means": "the time slot; the schedule",
        "say": "oo oh-RAH-ree-oo"
      },
      {
        "term": "gostaria de",
        "means": "I would like to",
        "say": "goh-stah-REE-uh jee"
      },
      {
        "term": "pode ser?",
        "means": "would that work?",
        "say": "PAW-jee SEHR"
      },
      {
        "term": "confirmar",
        "means": "to confirm",
        "say": "kohn-feer-MAR"
      },
      {
        "term": "remarcar",
        "means": "to reschedule",
        "say": "heh-mar-KAR"
      },
      {
        "term": "cancelar",
        "means": "to cancel",
        "say": "kan-seh-LAR"
      },
      {
        "term": "o endereço",
        "means": "the address",
        "say": "oo ayn-deh-REH-soo"
      },
      {
        "term": "o corte",
        "means": "the haircut",
        "say": "oo KOR-chee"
      },
      {
        "term": "o valor",
        "means": "the price; the amount",
        "say": "oo vah-LOR"
      }
    ],
    "homework": {
      "deed": "Write a full booking conversation in Portuguese: ask, confirm and change",
      "how": "1. Choose a service you could really book: a barber, a nail salon, a car wash or a language tutor.\n2. Write the first message with a greeting, your name and what you want.\n3. Write the shop’s reply with two times and your answer.\n4. Write the confirmation message with the day, hour and price.\n5. Write one message that reschedules, then read all four aloud."
    }
  },
  {
    "id": "port103-12",
    "title": "No trabalho: recados, reuniões e um e-mail",
    "minutes": 14,
    "goals": [
      "Understand and give a short work message about a meeting",
      "Write a short formal email with a greeting and a closing",
      "Say a deadline and ask for more time politely"
    ],
    "steps": [
      {
        "say": "Oi! Many learners take Portuguese to a job or a business trip. Today the case is a Brazilian office: a colleague, a meeting and an email.",
        "board": {
          "title": "PORT 103 · Lesson 12: No trabalho",
          "lines": [
            "A reunião é na terça, às 10h",
            "Tenho que entregar até sexta",
            "Um e-mail curto e formal",
            "Pedir mais prazo com educação"
          ]
        }
      },
      {
        "say": "Our case: your manager, Dona Marta, wants to move a meeting. She says A reunião é na terça às dez, na sala dois. Pode confirmar?"
      },
      {
        "phrase": {
          "text": "A reunião é na terça às dez.",
          "say": "ah heh-oo-nee-OWN EH nah TEHR-sah ahss DESS",
          "means": "The meeting is on Tuesday at ten."
        }
      },
      {
        "say": "Pode confirmar? is can you confirm? You answer Confirmo, obrigado, and add the day and the hour so everyone has the same facts.",
        "board": {
          "title": "Confirmando",
          "lines": [
            "Pode confirmar?",
            "Confirmo: terça, às 10h, sala 2.",
            "A reunião dura uma hora e meia.",
            "Posso levar o relatório?"
          ]
        }
      },
      {
        "say": "Brazilian offices mix formal and warm. You greet with Bom dia and a handshake or a smile, then get on with the work."
      },
      {
        "speak": {
          "text": "Confirmo: terça, às dez, na sala dois.",
          "say": "kohn-FEER-moo TEHR-sah ahss DESS nah SAH-lah DOYSS",
          "means": "Confirmed: Tuesday, at ten, in room two."
        }
      },
      {
        "check": {
          "ask": "Your manager asks “Pode confirmar a reunião?” What is a good answer?",
          "replies": [
            "Confirmo: terça, às dez.",
            "Quanto custa a reunião?",
            "Estou a caminho."
          ],
          "right": 0,
          "why": "Confirmo with the day and hour repeats the facts back. The others answer a different question."
        }
      },
      {
        "say": "Deadlines use tenho que and até: Tenho que entregar o relatório até sexta. Até means by, up to, and entregar is to hand in."
      },
      {
        "phrase": {
          "text": "Tenho que entregar o relatório até sexta.",
          "say": "TEN-yoo kee ayn-treh-GAR oo heh-lah-TOH-ree-oo ah-TEH SESS-tah",
          "means": "I have to hand in the report by Friday."
        }
      },
      {
        "say": "Asking for more time is normal if you ask early and politely. Posso entregar na segunda? is far better than silence on Friday.",
        "board": {
          "title": "Pedir prazo",
          "lines": [
            "Posso entregar na segunda?",
            "Preciso de mais um dia.",
            "Desculpe o incômodo.",
            "Obrigado pela compreensão."
          ]
        }
      },
      {
        "say": "If you cannot meet a deadline, say so before it passes. That is true in any language, and it builds trust."
      },
      {
        "solve": {
          "title": "How long is the meeting?",
          "prompt": "The meeting begins at 10:00 and ends at 11:30. How many minutes does it last?",
          "answer": 90,
          "unit": "minutes",
          "hints": [
            "From 10:00 to 11:00 is sixty minutes.",
            "Then add the thirty from 11:00 to 11:30.",
            "60 + 30."
          ],
          "solution": "10:00 to 11:00 = 60 minutes. 11:00 to 11:30 = 30 minutes. Total: 90 minutes, or uma hora e meia.",
          "after": "Noventa minutos, uma hora e meia. Good to know before a meeting."
        }
      },
      {
        "say": "Now the email. A short formal email has a greeting, one clear message, the attachment if any, and a closing.",
        "board": {
          "title": "Um e-mail formal",
          "lines": [
            "Prezada Marta, / Prezado João,",
            "Confirmo a reunião de terça, às 10h.",
            "Segue em anexo o relatório.",
            "Atenciosamente, Ana"
          ]
        }
      },
      {
        "say": "Keep emails short, with one request each. A reader is more likely to answer a short clear email than a long one."
      },
      {
        "say": "Prezado is dear for a man and Prezada for a woman. Segue em anexo means attached you will find, and Atenciosamente is the standard closing."
      },
      {
        "phrase": {
          "text": "Segue em anexo o relatório.",
          "say": "SEH-gee ayn ah-NEK-soo oo heh-lah-TOH-ree-oo",
          "means": "The report is attached."
        }
      },
      {
        "check": {
          "ask": "Which closing is standard for a formal email?",
          "replies": [
            "Beijos, Ana",
            "Atenciosamente, Ana",
            "Tchau, Ana"
          ],
          "right": 1,
          "why": "Atenciosamente is the usual formal closing. Beijos and tchau are for friends."
        }
      },
      {
        "say": "With friends and close colleagues you can be lighter: Oi, Marta! and Abraços. With a manager or a client you start formal until they are casual first."
      },
      {
        "phrase": {
          "text": "Desculpe o atraso.",
          "say": "dees-KOOL-pee oo ah-TRAH-zoo",
          "means": "Sorry for the delay."
        }
      },
      {
        "speak": {
          "text": "Posso entregar na segunda?",
          "say": "POH-soo ayn-treh-GAR nah seh-GOON-dah",
          "means": "Can I hand it in on Monday?"
        }
      },
      {
        "speak": {
          "text": "Segue em anexo.",
          "say": "SEH-gee ayn ah-NEK-soo",
          "means": "Attached."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: The meeting is on Tuesday at ten.",
          "accept": [
            "A reunião é na terça às dez.",
            "A reunião é na terça-feira às dez.",
            "A reunião é na terça, às dez.",
            "A reunião é na terça às 10h."
          ],
          "hint": "A reunião é …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I have to hand in the report by Friday.",
          "accept": [
            "Tenho que entregar o relatório até sexta.",
            "Eu tenho que entregar o relatório até sexta.",
            "Tenho que entregar o relatório até sexta-feira."
          ],
          "hint": "Tenho que entregar …"
        }
      },
      {
        "listen": {
          "text": "Prezada Ana, a reunião é na quarta, às catorze horas.",
          "ask": "When is the meeting?",
          "replies": [
            "Wednesday at 2 PM",
            "Thursday at 4 PM",
            "Wednesday at 4 AM"
          ],
          "right": 0,
          "why": "Quarta is Wednesday, and catorze horas is 14:00, which is 2 PM."
        }
      },
      {
        "pause": "Perguntas? Ask me about meetings, deadlines, or a short formal email. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write a four-line email in Portuguese to a colleague confirming a meeting: greeting, confirmation, one more line, closing.",
          "example": "Prezado João, confirmo a reunião de terça, às 10h, na sala dois. Segue em anexo o relatório. Atenciosamente, Ana"
        }
      },
      {
        "say": "Unit 4 is your project: a day of errands, planned, written, checked and shown. Até logo!"
      }
    ],
    "recap": [
      "Confirm a meeting by repeating the facts: Confirmo: terça, às dez, na sala dois.",
      "Deadlines use tenho que entregar até…; ask for more time early with Posso entregar na segunda?",
      "A formal email: Prezado/Prezada, one clear message, Segue em anexo, then Atenciosamente.",
      "Be formal with managers and clients until they use a lighter tone first."
    ],
    "words": [
      {
        "term": "a reunião",
        "means": "the meeting",
        "say": "ah heh-oo-nee-OWN"
      },
      {
        "term": "confirmar",
        "means": "to confirm",
        "say": "kohn-feer-MAR"
      },
      {
        "term": "o relatório",
        "means": "the report",
        "say": "oo heh-lah-TOH-ree-oo"
      },
      {
        "term": "entregar",
        "means": "to hand in; to deliver",
        "say": "ayn-treh-GAR"
      },
      {
        "term": "o prazo",
        "means": "the deadline",
        "say": "oo PRAH-zoo"
      },
      {
        "term": "segue em anexo",
        "means": "attached you will find",
        "say": "SEH-gee ayn ah-NEK-soo"
      },
      {
        "term": "prezado / prezada",
        "means": "dear (formal)",
        "say": "preh-ZAH-doo / preh-ZAH-dah"
      },
      {
        "term": "atenciosamente",
        "means": "sincerely (formal closing)",
        "say": "ah-tayn-see-oh-zah-MAYN-chee"
      },
      {
        "term": "o atraso",
        "means": "the delay",
        "say": "oo ah-TRAH-zoo"
      },
      {
        "term": "a sala",
        "means": "the room",
        "say": "ah SAH-lah"
      }
    ],
    "homework": {
      "deed": "Write a real formal email in Portuguese and read it aloud",
      "how": "1. Imagine a job or class where you must confirm a meeting.\n2. Write a short email in Portuguese: Prezado or Prezada, the confirmation with day and hour, a line about a deadline and Atenciosamente.\n3. Add one request for more time, politely.\n4. Check every contraction and every second verb.\n5. Read it aloud, then save it as a document to keep."
    }
  },
  {
    "id": "port103-13",
    "title": "Projeto, parte 1: plan your day of errands",
    "minutes": 14,
    "goals": [
      "Choose a project you can finish in four short sittings",
      "Plan a day of errands with four stops and the phrases each needs",
      "Write the plan as a one-page table in Portuguese and English"
    ],
    "steps": [
      {
        "say": "Oi! Unit 4 is one project, carried through four lessons: Meu dia de recados, a day of errands in Brazil, written and spoken by you.",
        "board": {
          "title": "PORT 103 · Lesson 13: Projeto, parte 1",
          "lines": [
            "The project: Meu dia de recados",
            "Four stops: feira, direções, convite, pagamento",
            "One page, one voice memo",
            "Lesson 13: plan it"
          ]
        }
      },
      {
        "say": "The finished project has two pieces. One is a page with three short dialogues in Portuguese. The other is a voice memo of you reading them aloud."
      },
      {
        "say": "You keep both. Later you can show them to a Portuguese speaker, a tutor or an employer as proof of what you can really do.",
        "board": {
          "title": "O que você vai entregar",
          "lines": [
            "Uma página: três diálogos curtos",
            "Um áudio: você lendo em voz alta",
            "Feito em quatro sessões",
            "Para guardar e mostrar"
          ]
        }
      },
      {
        "say": "Step one is a plan. A plan is a list of stops, and each stop has a place, a goal and the phrases you will need."
      },
      {
        "say": "Pick four stops from this course. One at a market, one to ask the way, one to pay, and one to invite a friend or make a plan.",
        "board": {
          "title": "Os quatro pontos",
          "lines": [
            "1. Na feira: preços e quilos",
            "2. Direções: onde fica…?",
            "3. No caixa: Pix ou cartão",
            "4. Convite: vamos…?"
          ]
        }
      },
      {
        "say": "Choose real places so the work feels real. The Mercado Municipal of São Paulo, the Mercadão, is a famous market, and Avenida Paulista a famous street."
      },
      {
        "phrase": {
          "text": "Vou ao Mercado Municipal.",
          "say": "VOH ow mehr-KAH-doo moo-nee-see-PAHW",
          "means": "I am going to the Municipal Market."
        }
      },
      {
        "say": "Say your stops in order with primeiro, depois and à noite. Primeiro vou à feira, depois vou à farmácia is a perfect plan sentence."
      },
      {
        "phrase": {
          "text": "Primeiro vou à feira, depois à farmácia.",
          "say": "pree-MAY-roo VOH ah FAY-rah deh-POYSS ah far-MAH-syah",
          "means": "First I go to the market, then to the pharmacy."
        }
      },
      {
        "speak": {
          "text": "Hoje eu vou fazer compras.",
          "say": "OH-zhee EH-oo VOH fah-ZEHR KOHM-prahss",
          "means": "Today I am going shopping."
        }
      },
      {
        "check": {
          "ask": "Which sentence belongs in your plan for the market stop?",
          "replies": [
            "Quanto custa o quilo da manga?",
            "A reunião é na terça.",
            "Fica confirmado para quinta."
          ],
          "right": 0,
          "why": "Quanto custa o quilo is a market question. The others belong to a meeting and an appointment, which are not part of your errand day."
        }
      },
      {
        "say": "Each stop needs its own short list of phrases. Write them as a table: the stop, what you want to do and the three or four phrases you will use.",
        "board": {
          "title": "A tabela do plano",
          "lines": [
            "Parada · O que eu quero · Frases",
            "Feira · comprar manga · Quanto custa…?",
            "Direções · achar a farmácia · Onde fica…?",
            "Caixa · pagar · Aceita Pix?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Quanto custa o quilo?",
          "say": "KWAN-too KOOS-tah oo KEE-loo",
          "means": "How much is a kilo?"
        }
      },
      {
        "say": "Think about the order of a real day. You shop in the morning, when the stalls are fresh, and make plans for the evening."
      },
      {
        "phrase": {
          "text": "À noite vou ao cinema.",
          "say": "ah NOY-chee VOH ow see-NEH-mah",
          "means": "In the evening I go to the movies."
        }
      },
      {
        "lab": {
          "title": "Mapping the errand day",
          "at": 0,
          "intro": "Come to the demonstration table. The professor has laid out a wall map and four cards, one for each stop of the project.",
          "steps": [
            {
              "do": "Look at the four cards",
              "see": "The cards read: Feira, Direções, Caixa and Convite. Each has a blank space for a place and a phrase."
            },
            {
              "do": "Place the first stop",
              "ask": "Which card gets “Quanto custa o quilo?”",
              "replies": [
                "Direções",
                "Feira",
                "Convite"
              ],
              "right": 1,
              "why": "Quanto custa o quilo is a market question, so it belongs on the Feira card."
            },
            {
              "do": "Place the second stop",
              "ask": "Which card gets “Onde fica a farmácia?”",
              "replies": [
                "Caixa",
                "Feira",
                "Direções"
              ],
              "right": 2,
              "why": "Onde fica is the question you use to ask the way, so it belongs on the Direções card."
            },
            {
              "do": "Place the last two stops",
              "ask": "Which card gets “Vamos ao cinema na sexta?”",
              "replies": [
                "Convite",
                "Caixa",
                "Feira"
              ],
              "right": 0,
              "why": "Vamos…? invites someone to do something, so it goes on the Convite card. Aceita Pix? goes on Caixa."
            },
            {
              "do": "Read the map",
              "see": "The cards sit in order along the route: market, then the street to the pharmacy, then the register, then the invitation at the end of the day."
            }
          ],
          "record": "Draw your own table with the four stops and two real phrases for each.",
          "after": "You have the skeleton of a real project. In the next lesson you write the words."
        }
      },
      {
        "say": "Be realistic about size. Three dialogues of five or six lines are enough, and a short project you finish beats a long one you drop."
      },
      {
        "say": "Decide the numbers now: one price per kilo, one weight, one total, the payment, and the change. You will check these sums in Lesson 15."
      },
      {
        "speak": {
          "text": "Vou comprar dois quilos.",
          "say": "VOH kohm-PRAR DOYSS KEE-loos",
          "means": "I am going to buy two kilos."
        }
      },
      {
        "say": "A plan in writing is a promise to yourself. Keep it where you can see it, because you will use it again in the next three lessons."
      },
      {
        "speak": {
          "text": "Primeiro vou à feira.",
          "say": "pree-MAY-roo VOH ah FAY-rah",
          "means": "First I go to the market."
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Today I am going to the market.",
          "accept": [
            "Hoje eu vou à feira.",
            "Hoje vou à feira.",
            "Hoje eu vou ao mercado.",
            "Hoje vou ao mercado."
          ],
          "hint": "Hoje eu vou …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I am going to buy two kilos of mango.",
          "accept": [
            "Vou comprar dois quilos de manga.",
            "Eu vou comprar dois quilos de manga.",
            "Vou comprar dois quilos de mangas."
          ],
          "hint": "Vou comprar …"
        }
      },
      {
        "listen": {
          "text": "Primeiro vou à feira, depois vou à farmácia e à noite vou ao cinema.",
          "ask": "What is the last plan?",
          "replies": [
            "The market",
            "The pharmacy",
            "The movies at night"
          ],
          "right": 2,
          "why": "À noite is at night and ao cinema is to the movies, so the last stop is the movies in the evening."
        }
      },
      {
        "check": {
          "ask": "Which is the best size for this project?",
          "replies": [
            "Thirty dialogues",
            "Three short dialogues and one voice memo",
            "No writing at all"
          ],
          "right": 1,
          "why": "A short project you can finish and check is better than a huge one. Three short dialogues cover the course and fit four sittings."
        }
      },
      {
        "pause": "Perguntas? Ask me about choosing your stops, the table or the size of the project. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write your four stops, one real place for each and one phrase from this course for each stop.",
          "example": "Feira: Mercado Municipal, Quanto custa o quilo? Direções: farmácia, Onde fica…? Caixa: Aceita Pix? Convite: cinema, Vamos…?"
        }
      },
      {
        "say": "Next time you write the dialogues. Bom trabalho!"
      }
    ],
    "recap": [
      "The project is Meu dia de recados: three short Portuguese dialogues on one page, and a voice memo of you reading them.",
      "Four stops cover the course: the market, directions, paying and an invitation. Choose real places for them.",
      "A plan is a table: the stop, what you want, and the phrases you will need.",
      "Decide the numbers now (price, weight, total, change) so you can check your sums later."
    ],
    "words": [
      {
        "term": "o plano",
        "means": "the plan",
        "say": "oo PLAH-noo"
      },
      {
        "term": "o recado",
        "means": "the errand; the message",
        "say": "oo heh-KAH-doo"
      },
      {
        "term": "a parada",
        "means": "the stop",
        "say": "ah pah-RAH-dah"
      },
      {
        "term": "a feira",
        "means": "the street market",
        "say": "ah FAY-rah"
      },
      {
        "term": "fazer compras",
        "means": "to go shopping",
        "say": "fah-ZEHR KOHM-prahss"
      },
      {
        "term": "comprar",
        "means": "to buy",
        "say": "kohm-PRAR"
      },
      {
        "term": "o mercado",
        "means": "the market",
        "say": "oo mehr-KAH-doo"
      },
      {
        "term": "à noite",
        "means": "at night; in the evening",
        "say": "ah NOY-chee"
      },
      {
        "term": "depois",
        "means": "afterwards; then",
        "say": "deh-POYSS"
      },
      {
        "term": "primeiro",
        "means": "first",
        "say": "pree-MAY-roo"
      }
    ],
    "homework": {
      "deed": "Project step 1: make a one-page plan table for Meu dia de recados",
      "how": "1. On paper or in a document, draw a table with four rows: feira, direções, caixa and convite.\n2. For each row write a real place, such as a market near you or a street on a map.\n3. Write three Portuguese phrases for each row from Units 1 to 3.\n4. Write the numbers you will use: price per kilo, weight, total and the change from a note.\n5. Save the page and check that every row has a place, a goal and three phrases.",
      "link": "https://www.google.com/maps"
    }
  },
  {
    "id": "port103-14",
    "title": "Projeto, parte 2: write and record your dialogues",
    "minutes": 14,
    "goals": [
      "Write three short dialogues from your plan table",
      "Keep every line short, with the numbers worked out",
      "Record yourself reading them aloud"
    ],
    "steps": [
      {
        "say": "Oi! Your plan is a table. Today you turn it into three dialogues and read them aloud, the middle of the project.",
        "board": {
          "title": "PORT 103 · Lesson 14: Projeto, parte 2",
          "lines": [
            "Write: three short dialogues",
            "Six lines each, plain and correct",
            "Work out the numbers first",
            "Record: read it aloud"
          ]
        }
      },
      {
        "say": "Keep each dialogue to about six lines. Short lines are easier to say, easier to check and easier for a listener to follow."
      },
      {
        "say": "Here is a model for the market. Seller and buyer, each line a single idea, with the sum worked out before you write it.",
        "board": {
          "title": "Modelo: na feira",
          "lines": [
            "Bom dia! Quanto custa a manga?",
            "Seis reais o quilo.",
            "Dois quilos, por favor.",
            "Dá doze reais. Aceita Pix?"
          ]
        }
      },
      {
        "speak": {
          "text": "Combinado, às sete!",
          "say": "kohm-bee-NAH-doo ahss SEH-chee",
          "means": "Agreed, at seven!"
        }
      },
      {
        "say": "Notice that the buyer says Dois quilos and not Eu quero dois quilos. Short answers are natural in a market."
      },
      {
        "phrase": {
          "text": "Dois quilos, por favor.",
          "say": "DOYSS KEE-loos pooh fah-VOR",
          "means": "Two kilos, please."
        }
      },
      {
        "say": "Work the numbers first. Two kilos at six reais are doze reais, and if you pay with a R$ 50 note the troco is trinta e oito."
      },
      {
        "solve": {
          "title": "Check the model’s numbers",
          "prompt": "In the model you buy 2 kg of mango at R$ 6 a kilo and 1 pineapple at R$ 9, then pay with a R$ 50 note. How much is the troco?",
          "answer": 29,
          "unit": "reais",
          "hints": [
            "First add the mango and the pineapple.",
            "12 + 9 = 21.",
            "50 − 21."
          ],
          "solution": "Mango: 2 × 6 = 12. Pineapple: 9. Total: 21. Change: 50 − 21 = R$ 29, vinte e nove reais.",
          "after": "Vinte e nove. A project line should always have numbers that add up."
        }
      },
      {
        "say": "The second dialogue is the way. Use a place from your plan, two landmark words and the right contraction.",
        "board": {
          "title": "Modelo: direções",
          "lines": [
            "Com licença, onde fica a farmácia?",
            "Siga em frente dois quarteirões.",
            "Vire à direita na esquina.",
            "Fica ao lado do banco."
          ]
        }
      },
      {
        "phrase": {
          "text": "Fica ao lado do banco.",
          "say": "FEE-kah OW LAH-doo doo BAHN-koo",
          "means": "It is next to the bank."
        }
      },
      {
        "check": {
          "ask": "Which line is right for a direction in your dialogue?",
          "replies": [
            "A farmácia fica no praça.",
            "A farmácia fica na praça.",
            "A farmácia fica do praça."
          ],
          "right": 1,
          "why": "Praça is feminine, and em plus a gives na. No is for a masculine word, and do means of the."
        }
      },
      {
        "say": "The third dialogue is a plan with an invitation. Use vou plus a verb, a date written the Brazilian way, and an answer.",
        "board": {
          "title": "Modelo: convite",
          "lines": [
            "Vamos ao cinema na sexta?",
            "Sexta é dia 15, às sete.",
            "Combinado! Eu vou.",
            "Que pena, tenho que trabalhar."
          ]
        }
      },
      {
        "say": "Notice how short the model lines are. Seller and buyer speak in short exchanges, and that is real life too."
      },
      {
        "phrase": {
          "text": "Que pena, tenho que trabalhar.",
          "say": "kee PEH-nah TEN-yoo kee trah-bah-LYAR",
          "means": "What a pity, I have to work."
        }
      },
      {
        "phrase": {
          "text": "Combinado! Eu vou.",
          "say": "kohm-bee-NAH-doo EH-oo VOH",
          "means": "Agreed! I will go."
        }
      },
      {
        "lab": {
          "title": "Acting out your market dialogue",
          "at": 1,
          "intro": "Come to the juice bar. Jussara will be your seller. Say your market lines, and check each answer against your sums.",
          "steps": [
            {
              "do": "Greet the seller",
              "see": "You say “Bom dia! Quanto custa a manga?” Jussara answers: “Seis reais o quilo.”"
            },
            {
              "do": "Order two kilos",
              "ask": "What do you say to buy two kilos?",
              "replies": [
                "Dois quilos, por favor.",
                "Duas dúzias, por favor.",
                "Meio quilo cada."
              ],
              "right": 0,
              "why": "Dois quilos, por favor is two kilos, please. Duas dúzias is two dozen and meio quilo is half a kilo."
            },
            {
              "do": "Hear the total",
              "ask": "She says “Dá doze reais.” Is she right for two kilos at six?",
              "replies": [
                "Yes, 2 × 6 = 12",
                "No, it is 8",
                "No, it is 26"
              ],
              "right": 0,
              "why": "Two times six is twelve, so doze reais is right. Your own sums should match the dialogue."
            },
            {
              "do": "Pay and thank her",
              "see": "You say “Aceita Pix?” She says “Aceito, sim!” You pay and she hands you the bag. “Obrigada, viu?”"
            }
          ],
          "record": "Write the four lines you just said, in order, and read them again aloud.",
          "after": "Your first dialogue now works out loud. Write the other two the same way."
        }
      },
      {
        "say": "How to write well in a language you are learning: write short, use what you already know, and do not translate word by word from English."
      },
      {
        "say": "If you do not know a word, use a simpler one you do know. Tudo bem and Pode ser work for many things. A simple correct line beats a fancy broken one."
      },
      {
        "say": "Now the recording. Hold the phone close, speak a little slower than normal, and say each line twice if you stumble. One long take is fine."
      },
      {
        "speak": {
          "text": "Bom dia! Quanto custa a manga?",
          "say": "BOHM JEE-ah KWAN-too KOOS-tah ah MAN-gah",
          "means": "Good morning! How much is the mango?"
        }
      },
      {
        "speak": {
          "text": "Onde fica a farmácia?",
          "say": "OHN-jee FEE-kah ah far-MAH-syah",
          "means": "Where is the pharmacy?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Two kilos, please. How much is it?",
          "accept": [
            "Dois quilos, por favor. Quanto fica?",
            "Dois quilos, por favor. Quanto é?",
            "Dois quilos, por favor. Quanto custa?"
          ],
          "hint": "Dois quilos … Quanto …?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: It is next to the bank.",
          "accept": [
            "Fica ao lado do banco.",
            "É ao lado do banco.",
            "Fica ao lado do banco"
          ],
          "hint": "Fica ao lado …"
        }
      },
      {
        "listen": {
          "text": "Bom dia! Dois quilos de manga, por favor. Quanto fica?",
          "ask": "What does the buyer want?",
          "replies": [
            "Two kilos of mango",
            "Two dozen eggs",
            "Half a kilo of cheese"
          ],
          "right": 0,
          "why": "Dois quilos de manga is two kilos of mango, and quanto fica asks for the total."
        }
      },
      {
        "check": {
          "ask": "What is the best way to record your voice memo?",
          "replies": [
            "Whisper it quickly",
            "Close to the phone, a little slower than normal",
            "Read it without checking the numbers"
          ],
          "right": 1,
          "why": "Speaking a little slower than normal and close to the microphone makes a clearer recording that is easy to check."
        }
      },
      {
        "pause": "Perguntas? Ask me about writing the dialogues, the numbers or recording. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the first two lines of your market dialogue, with the price for one kilo and the quantity you buy.",
          "example": "Bom dia! Quanto custa o quilo da manga? Seis reais. Quero dois quilos, por favor."
        }
      },
      {
        "say": "In the next lesson you check and improve it. Bom trabalho!"
      }
    ],
    "recap": [
      "Each dialogue is about six short lines: one idea a line, with the numbers worked out before you write them.",
      "The market dialogue uses quanto custa and a total; the way uses a landmark and a contraction; the invitation uses vou, a date and an answer.",
      "Use words you know. A simple correct line beats a fancy broken one, and never translate word by word.",
      "Record close to the phone, a little slower than normal, and keep the file."
    ],
    "words": [
      {
        "term": "o diálogo",
        "means": "the dialogue",
        "say": "oo jee-AH-loh-goo"
      },
      {
        "term": "a linha",
        "means": "the line",
        "say": "ah LEEN-yah"
      },
      {
        "term": "o áudio",
        "means": "the audio; the recording",
        "say": "oo OW-jee-oo"
      },
      {
        "term": "gravar",
        "means": "to record",
        "say": "grah-VAR"
      },
      {
        "term": "ler",
        "means": "to read",
        "say": "LEHR"
      },
      {
        "term": "em voz alta",
        "means": "out loud",
        "say": "ayn VOHSS AHL-tah"
      },
      {
        "term": "devagar",
        "means": "slowly",
        "say": "deh-vah-GAR"
      },
      {
        "term": "simples",
        "means": "simple",
        "say": "SEEM-plees"
      },
      {
        "term": "a manga",
        "means": "the mango",
        "say": "ah MAN-gah"
      },
      {
        "term": "o abacaxi",
        "means": "the pineapple",
        "say": "oo ah-bah-kah-SHEE"
      }
    ],
    "homework": {
      "deed": "Project step 2: write three dialogues and record them aloud",
      "how": "1. Open your plan table from Lesson 13.\n2. Write three dialogues of about six lines each: the market, directions and an invitation.\n3. Work out the numbers (the total and the change) first, then write them as words.\n4. Read each dialogue aloud twice.\n5. Record all three in one voice memo and save the page and the recording."
    }
  },
  {
    "id": "port103-15",
    "title": "Projeto, parte 3: check and improve it",
    "minutes": 14,
    "goals": [
      "Check your dialogues against a short checklist of Unit 1 rules",
      "Fix the usual mistakes in numbers, contractions and verbs",
      "Get feedback from another person safely and improve a second version"
    ],
    "steps": [
      {
        "say": "Oi! A first draft is only a draft. The real work of any project is to check it and make it better, and today that is your job.",
        "board": {
          "title": "PORT 103 · Lesson 15: Projeto, parte 3",
          "lines": [
            "A checklist of five rules",
            "Spot and fix the usual mistakes",
            "Check the numbers twice",
            "Ask a person, then improve"
          ]
        }
      },
      {
        "say": "Professionals check their work with a checklist, not with a hunch. Here is yours, five items that cover most of what this course taught.",
        "board": {
          "title": "Checklist",
          "lines": [
            "1. custa (one) / custam (many)",
            "2. no, na, do, da, ao: no “em o”",
            "3. vou / quero / tenho que + infinitive",
            "4. numbers and dates written correctly"
          ]
        }
      },
      {
        "say": "Item five is the sums. Read each number aloud and check the total and the change. A wrong sum in a shopping dialogue is a wrong dialogue."
      },
      {
        "say": "Write the checklist on a card next to your page. Tick each item once, and only tick it when you have really looked.",
        "board": {
          "title": "Como conferir",
          "lines": [
            "1. Leia em voz alta",
            "2. Marque as contrações",
            "3. Refaça as contas",
            "4. Peça ajuda a alguém"
          ]
        }
      },
      {
        "phrase": {
          "text": "Quanto custam as bananas?",
          "say": "KWAN-too KOOS-tow (nasal) ahs bah-NAH-nahs",
          "means": "How much are the bananas?"
        }
      },
      {
        "check": {
          "ask": "Find the mistake: “As laranjas custa cinco reais.”",
          "replies": [
            "Custa should be custam",
            "Cinco should be cinquenta",
            "As should be o"
          ],
          "right": 0,
          "why": "Laranjas is plural, so the verb is custam. Custa goes with one thing."
        }
      },
      {
        "phrase": {
          "text": "Fica na esquina, ao lado do banco.",
          "say": "FEE-kah nah ees-KEE-nah OW LAH-doo doo BAHN-koo",
          "means": "It is on the corner, next to the bank."
        }
      },
      {
        "say": "Read your directions with a finger under each word. Slow reading catches the small words that fast reading skips."
      },
      {
        "phrase": {
          "text": "Refaça as contas.",
          "say": "heh-FAH-sah ahs KOHN-tahs",
          "means": "Do the sums again."
        }
      },
      {
        "speak": {
          "text": "Fica ao lado da padaria.",
          "say": "FEE-kah OW LAH-doo dah pah-dah-REE-ah",
          "means": "It is next to the bakery."
        }
      },
      {
        "check": {
          "ask": "Find the mistake: “Eu tenho que trabalho amanhã.”",
          "replies": [
            "Tenho should be tem",
            "Trabalho should be trabalhar",
            "Amanhã should be hoje"
          ],
          "right": 1,
          "why": "After tenho que the second verb stays in the infinitive: trabalhar. Only ter changes."
        }
      },
      {
        "say": "Now check the contractions. In your directions underline every no, na, do, da and ao, and ask for each: is the next word masculine or feminine?"
      },
      {
        "say": "Then check your dates. The day goes first, the first of the month is dia primeiro, and a time like 19h is às sete or às dezenove.",
        "board": {
          "title": "Datas e horas",
          "lines": [
            "5/11 = cinco de novembro",
            "dia primeiro de maio",
            "às 7h · às sete da noite",
            "dia 15 = dia quinze"
          ]
        }
      },
      {
        "solve": {
          "title": "Check the sum",
          "prompt": "A learner wrote: “Três quilos a quatro reais dá quinze reais.” What should the total be, in reais?",
          "answer": 12,
          "unit": "reais",
          "hints": [
            "Multiply the kilos by the price per kilo.",
            "3 × 4.",
            "Three fours are twelve."
          ],
          "solution": "3 × 4 = 12, so the total is R$ 12: doze reais, not quinze.",
          "after": "Doze reais. This is exactly the kind of mistake a check finds."
        }
      },
      {
        "say": "Read your dialogues aloud once more. Stumbling is information: a line you cannot say smoothly is often a line with a problem."
      },
      {
        "say": "Listen to real speakers too. A free site like Forvo lets you hear how native speakers say a word, so you can compare yours."
      },
      {
        "speak": {
          "text": "Pode repetir, por favor?",
          "say": "PAW-jee heh-peh-CHEER pooh fah-VOR",
          "means": "Can you repeat, please?"
        }
      },
      {
        "say": "The best check is another person. A Portuguese-speaking friend, a tutor or an exchange partner can read your page and say what sounds wrong."
      },
      {
        "say": "Be careful online. Use a trusted platform, share no address, phone number or financial details, and keep the talk about the language."
      },
      {
        "phrase": {
          "text": "Pode corrigir meu texto, por favor?",
          "say": "PAW-jee koh-hee-ZHEER MEH-oo TEHSS-too pooh fah-VOR",
          "means": "Can you correct my text, please?"
        }
      },
      {
        "speak": {
          "text": "Você pode me ajudar com o meu texto?",
          "say": "voh-SEH PAW-jee mee ah-zhoo-DAR kohm oo MEH-oo TEHSS-too",
          "means": "Can you help me with my text?"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: Can you correct my text, please?",
          "accept": [
            "Pode corrigir meu texto, por favor?",
            "Pode corrigir o meu texto, por favor?",
            "Você pode corrigir meu texto, por favor?"
          ],
          "hint": "Pode corrigir …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: How much are the oranges?",
          "accept": [
            "Quanto custam as laranjas?",
            "Quanto custam as laranjas",
            "Quanto é que custam as laranjas?"
          ],
          "hint": "Quanto … as laranjas?"
        }
      },
      {
        "listen": {
          "text": "As bananas custam sete reais a dúzia.",
          "ask": "What does she say?",
          "replies": [
            "Bananas are seven reais a dozen",
            "Bananas are seven reais a kilo",
            "One banana is seven reais"
          ],
          "right": 0,
          "why": "A dúzia is a dozen, so seven reais buys twelve bananas. A kilo would be o quilo."
        }
      },
      {
        "check": {
          "ask": "When you get feedback, what should you do first?",
          "replies": [
            "Ignore anything that disagrees with you",
            "Read each comment and check it against the rule",
            "Rewrite everything from scratch"
          ],
          "right": 1,
          "why": "Check each comment against the rule you know. Fix what is wrong and keep what is right; do not rewrite blindly."
        }
      },
      {
        "pause": "Perguntas? Ask me about the checklist, a mistake or how to get feedback. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write three mistakes you found or could easily make in your dialogues, and how the checklist fixes each one.",
          "example": "Custa and custam: check the plural. “Tenho que trabalho”: use the infinitive. A wrong total: multiply again."
        }
      },
      {
        "say": "Next is the last step: finish it and show it. Bom trabalho!"
      }
    ],
    "recap": [
      "Check your work with a checklist: custa or custam, the contractions, verb plus infinitive, dates and numbers, and the sums.",
      "Fix the usual mistakes: custam for many things, tenho que trabalhar, na praça not no praça, and sums that really add up.",
      "Read aloud: a line you stumble on often has a problem.",
      "Ask a real person to correct it, share nothing private online, and check each comment against the rule."
    ],
    "words": [
      {
        "term": "corrigir",
        "means": "to correct",
        "say": "koh-hee-ZHEER"
      },
      {
        "term": "o erro",
        "means": "the mistake",
        "say": "oo EH-hoo"
      },
      {
        "term": "a lista",
        "means": "the checklist; the list",
        "say": "ah LEES-tah"
      },
      {
        "term": "conferir",
        "means": "to check",
        "say": "kohn-feh-REER"
      },
      {
        "term": "melhorar",
        "means": "to improve",
        "say": "meh-lyoh-RAR"
      },
      {
        "term": "o texto",
        "means": "the text",
        "say": "oo TEHSS-too"
      },
      {
        "term": "a dúvida",
        "means": "the doubt; the question",
        "say": "ah DOO-vee-dah"
      },
      {
        "term": "certo / errado",
        "means": "right / wrong",
        "say": "SEHR-too / eh-HAH-doo"
      },
      {
        "term": "mais uma vez",
        "means": "once more",
        "say": "MYSS OO-mah VEZ"
      },
      {
        "term": "a conta",
        "means": "the sum; the bill",
        "say": "ah KOHN-tah"
      }
    ],
    "homework": {
      "deed": "Project step 3: check your dialogues and make a second version",
      "how": "1. Print or open your three dialogues and the checklist from this lesson.\n2. Go through the five items one by one and mark each mistake in a different color.\n3. Re-do every sum and write the totals again in words.\n4. Fix everything and read the new version aloud.\n5. If you can, ask a Portuguese speaker or tutor to read it, without sharing any private details, and write down what they changed.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "port103-16",
    "title": "Projeto, parte 4: finish it and show it",
    "minutes": 14,
    "goals": [
      "Finish the project as one page and one recording you can share",
      "Describe what you can do in Portuguese honestly on a résumé or in an interview",
      "Choose what to learn next"
    ],
    "steps": [
      {
        "say": "Oi! You planned, wrote and checked. Today you finish Meu dia de recados and learn how to show it to people honestly.",
        "board": {
          "title": "PORT 103 · Lesson 16: Projeto, parte 4",
          "lines": [
            "Finish: one page, one recording",
            "Show it to a real person",
            "Name it on a résumé, say it in an interview",
            "Choose what comes next"
          ]
        }
      },
      {
        "say": "Finishing means a clean final version: the corrected page, your best recording, and a short title with your name and the date."
      },
      {
        "say": "Put the three dialogues on one page, with a heading for each, and name the files so you can find them later.",
        "board": {
          "title": "A versão final",
          "lines": [
            "Título: Meu dia de recados",
            "Três diálogos: feira, direções, convite",
            "O áudio com o nome e a data",
            "Guardar uma cópia segura"
          ]
        }
      },
      {
        "phrase": {
          "text": "Este é o meu projeto final.",
          "say": "EHSS-chee EH oo MEH-oo proh-ZHEH-too fee-NAHW",
          "means": "This is my final project."
        }
      },
      {
        "phrase": {
          "text": "Fiz três diálogos e um áudio.",
          "say": "FEES TRAYSS jee-AH-loh-goos ee oong OW-jee-oo",
          "means": "I made three dialogues and an audio."
        }
      },
      {
        "speak": {
          "text": "Fiz este projeto sozinho.",
          "say": "FEES EHSS-chee proh-ZHEH-too soh-ZEEN-yoo",
          "means": "I did this project by myself."
        }
      },
      {
        "phrase": {
          "text": "Estou aprendendo português.",
          "say": "ees-TOH ah-pren-DAYN-doo pohr-too-GEHSS",
          "means": "I am learning Portuguese."
        }
      },
      {
        "say": "Finishing is a skill of its own. Many learners stop at the draft, so a finished project already puts you ahead."
      },
      {
        "say": "Now show it. Share the page and recording with a friend, a tutor or an exchange partner, and ask: what is easiest to understand?"
      },
      {
        "phrase": {
          "text": "O que você achou?",
          "say": "OO KEE voh-SEH ah-SHOH",
          "means": "What did you think?"
        }
      },
      {
        "check": {
          "ask": "When you show your project to someone, what is the best question?",
          "replies": [
            "Is it perfect?",
            "What was easy and what was hard to understand?",
            "Do you know any Portuguese?"
          ],
          "right": 1,
          "why": "A specific question gives useful feedback. Asking if it is perfect only gets a polite yes."
        }
      },
      {
        "say": "Be honest about your level. The CEFR scale rates language skill: A1 and A2 are beginner, B1 and B2 independent, C1 and C2 advanced.",
        "board": {
          "title": "Seu nível",
          "lines": [
            "A1: first words and phrases",
            "A2: simple, everyday tasks",
            "B1: handle most travel situations",
            "B2: work and study in the language"
          ]
        }
      },
      {
        "say": "After PORT 101 to 103 you are working toward A2: you can handle shopping, directions, plans and requests. Say so honestly. That is real and useful."
      },
      {
        "say": "On a résumé, write one line: Portuguese (Brazilian), beginner, A1 to A2, self-assessed. Add the project: three errand dialogues, recorded.",
        "board": {
          "title": "No currículo",
          "lines": [
            "Idioma: português (Brasil)",
            "Nível: iniciante (A1–A2, autoavaliado)",
            "Projeto: diálogos de compras e direções",
            "Nunca exagere o seu nível"
          ]
        }
      },
      {
        "speak": {
          "text": "Estou aprendendo português do Brasil.",
          "say": "ees-TOH ah-pren-DAYN-doo pohr-too-GEHSS doo brah-ZEEW",
          "means": "I am learning Brazilian Portuguese."
        }
      },
      {
        "check": {
          "ask": "Which résumé line is honest for a student who finished this course?",
          "replies": [
            "Portuguese: fluent",
            "Portuguese (Brazilian): beginner, A1–A2, self-assessed",
            "Portuguese: native speaker"
          ],
          "right": 1,
          "why": "An honest, specific line is safest. Overstating a level is easy to discover in an interview, and it costs you trust."
        }
      },
      {
        "say": "In an interview you can say it in Portuguese too: Estou aprendendo português do Brasil e já sei fazer compras, pedir direções e marcar um horário."
      },
      {
        "lab": {
          "title": "Presenting your project",
          "at": 1,
          "intro": "Come to the juice bar. Jussara has agreed to listen to your project like a real audience, and she will ask a few questions.",
          "steps": [
            {
              "do": "Say what the project is",
              "see": "You say “Este é o meu projeto: um dia de recados.” Jussara nods: “Que legal! O que você fez?”"
            },
            {
              "do": "Explain in one line",
              "ask": "Which sentence describes your project best?",
              "replies": [
                "Escrevi três diálogos e gravei um áudio.",
                "Comprei um carro novo.",
                "Não fiz nada ainda."
              ],
              "right": 0,
              "why": "Escrevi três diálogos e gravei um áudio says what you wrote and recorded. The others do not describe the project."
            },
            {
              "do": "Answer her question",
              "ask": "She asks “Foi difícil?” What is an honest answer?",
              "replies": [
                "Um pouco, mas aprendi muito.",
                "Não sei falar português.",
                "Fiz tudo sem erros."
              ],
              "right": 0,
              "why": "Um pouco, mas aprendi muito is honest and positive. The others are untrue or end the conversation."
            },
            {
              "do": "Say what is next",
              "see": "You say “Agora vou estudar mais.” Jussara smiles: “Parabéns! Continue assim.” She hands you a mango, the prize of the day."
            }
          ],
          "record": "Write three honest sentences about your project and what you will learn next.",
          "after": "You presented your own work in Portuguese. That is exactly what an interview or a class asks for."
        }
      },
      {
        "say": "What next? PORT 104 is Getting Around: buses, hotels, the body and weather. Brazil’s official test for foreigners is the Celpe-Bras."
      },
      {
        "say": "Keep the habit small: fifteen minutes a day, a podcast, a song, a message to a friend. A little every day beats a long session once a month."
      },
      {
        "speak": {
          "text": "Parabéns, e até a próxima!",
          "say": "pah-rah-BEHNSS ee ah-TEH ah PROH-see-mah",
          "means": "Congratulations, and see you next time!"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I am learning Brazilian Portuguese.",
          "accept": [
            "Estou aprendendo português do Brasil.",
            "Eu estou aprendendo português do Brasil.",
            "Estou aprendendo português brasileiro.",
            "Estou aprendendo o português do Brasil."
          ],
          "hint": "Estou aprendendo …"
        }
      },
      {
        "translate": {
          "ask": "Write in Portuguese: I wrote three dialogues.",
          "accept": [
            "Escrevi três diálogos.",
            "Eu escrevi três diálogos.",
            "Escrevi 3 diálogos."
          ],
          "hint": "Escrevi …"
        }
      },
      {
        "listen": {
          "text": "Meu nível é iniciante, A dois.",
          "ask": "What does he say about his level?",
          "replies": [
            "Beginner, A2",
            "Advanced, C2",
            "Intermediate, B1"
          ],
          "right": 0,
          "why": "Iniciante is beginner and A dois is A2. Advanced would be C1 or C2."
        }
      },
      {
        "pause": "Perguntas? Ask me about finishing, the résumé line, an interview or what to study next. Hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the résumé line for your Portuguese and one sentence about the project, honestly.",
          "example": "Portuguese (Brazilian): beginner, A1–A2, self-assessed. Wrote and recorded three errand dialogues: market, directions, invitation."
        }
      },
      {
        "say": "You finished a real project. Parabéns, and see you in PORT 104!"
      }
    ],
    "recap": [
      "Finish with one clean page and one recording, titled and dated, and keep a safe copy.",
      "Show it to a real person and ask what was easy or hard to understand.",
      "Name your level honestly: A1–A2 means everyday tasks; write it as self-assessed on a résumé.",
      "In an interview say what you can do in Portuguese, then keep learning with small daily habits and PORT 104."
    ],
    "words": [
      {
        "term": "o projeto",
        "means": "the project",
        "say": "oo proh-ZHEH-toh"
      },
      {
        "term": "o nível",
        "means": "the level",
        "say": "oo NEE-vew"
      },
      {
        "term": "iniciante",
        "means": "beginner",
        "say": "ee-nee-see-AN-chee"
      },
      {
        "term": "o currículo",
        "means": "the résumé",
        "say": "oo koo-HEE-koo-loo"
      },
      {
        "term": "o idioma",
        "means": "the language",
        "say": "oo ee-jee-OH-mah"
      },
      {
        "term": "apresentar",
        "means": "to present; to introduce",
        "say": "ah-preh-zen-TAR"
      },
      {
        "term": "parabéns",
        "means": "congratulations",
        "say": "pah-rah-BEHNSS"
      },
      {
        "term": "sozinho / sozinha",
        "means": "by myself",
        "say": "soh-ZEEN-yoo / soh-ZEEN-yah"
      },
      {
        "term": "o próximo",
        "means": "the next",
        "say": "oo PROH-see-moo"
      },
      {
        "term": "continuar",
        "means": "to continue",
        "say": "kohn-chee-noo-AR"
      }
    ],
    "homework": {
      "deed": "Project step 4: finish it, share it and write your résumé line",
      "how": "1. Put your corrected dialogues on one clean page with a title, your name and the date.\n2. Re-record the audio if the first take was poor, and name the file with the date.\n3. Send both to a friend, a tutor or a language partner and ask what was easiest and hardest to understand.\n4. Write your résumé line honestly: Portuguese (Brazilian), beginner, A1–A2, self-assessed.\n5. Keep the page, the recording and the line together in one folder."
    }
  },
];

export const EXAM = [
  {
    ask: 'At the feira, you point at a pile of pears and want to know the price of all of them. Which question is right?',
    replies: ['Quanto custa as peras?', 'Quanto custam as peras?', 'Quantos custa as peras?', 'Onde ficam as peras?'],
    right: 1,
    why: 'Peras is plural, so custam. Custa goes with a single thing, and onde ficam asks where they are.',
  },
  {
    ask: 'A vendor says “duzentos e cinquenta reais.” How much is it?',
    replies: ['R$ 205', 'R$ 2.050', 'R$ 520', 'R$ 250'],
    right: 3,
    why: 'Duzentos is 200 and cinquenta is 50, joined by e: 250. Quinhentos e vinte would be 520.',
  },
  {
    ask: 'Which is the right way to say 1.200 reais?',
    replies: ['mil e duzentos reais', 'cem e duzentos reais', 'dois mil reais', 'doze cem reais'],
    right: 0,
    why: 'Mil is 1,000 and duzentos is 200, so 1,200 is mil e duzentos. It is not cem, which is exactly 100.',
  },
  {
    ask: 'You owe R$ 37 and hand over a R$ 50 note. What does the seller say about the change?',
    replies: ['Seu troco é onze reais.', 'Seu troco é treze reais.', 'Seu troco é vinte e sete reais.', 'Seu troco é trinta e sete reais.'],
    right: 1,
    why: 'Fifty minus thirty-seven is thirteen: treze reais. Troco is change.',
  },
  {
    ask: 'Complete: “A farmácia fica ___ praça, ao lado do banco.”',
    replies: ['no', 'do', 'da', 'na'],
    right: 3,
    why: 'Em plus a gives na, in or on the square. Da is de plus a, and no goes with a masculine word.',
  },
  {
    ask: 'A stranger tells you: “Siga em frente e, no semáforo, vire à esquerda.” What do you do?',
    replies: ['Turn left at the light', 'Turn right at the light', 'Stop at the light and wait', 'Turn left before the light'],
    right: 0,
    why: 'Siga em frente is go straight, no semáforo is at the light and vire à esquerda is turn left.',
  },
  {
    ask: 'Which sentence means “Tomorrow we are going to visit my aunt”?',
    replies: ['Amanhã nós vão visitar minha tia.', 'Amanhã nós vamos visitar minha tia.', 'Amanhã nós vou visitar minha tia.', 'Amanhã nós visitar minha tia.'],
    right: 1,
    why: 'Nós goes with vamos, and ir plus an infinitive gives the plan: vamos visitar. Vão is for they.',
  },
  {
    ask: 'Your friend asks “Vamos ao cinema amanhã?” and you are busy. Which reply is polite?',
    replies: ['Combinado!', 'Não vou ao cinema, não quero.', 'Que pena! Eu tenho um compromisso.', 'Boa ideia, vamos!'],
    right: 2,
    why: 'Que pena! Eu tenho um compromisso declines kindly. Combinado and Boa ideia say yes.',
  },
  {
    ask: 'You are in a shop and the clerk talks too fast. Which request is natural?',
    replies: ['Eu tenho que falar devagar.', 'Eu quero devagar.', 'Pode falar mais devagar, por favor?', 'Posso falar mais devagar?'],
    right: 2,
    why: 'Pode falar mais devagar? asks the other person to slow down. Posso falar would ask whether you may speak.',
  },
  {
    ask: 'Which means “I want to go, but I have to work”?',
    replies: ['Posso ir, mas quero trabalhar.', 'Tenho que ir, mas posso trabalhar.', 'Quero ir, porque tenho trabalhar.', 'Quero ir, mas tenho que trabalhar.'],
    right: 3,
    why: 'Quero ir is I want to go, mas is but, and tenho que trabalhar is I have to work. Ter needs que.',
  },
  {
    "ask": "Your market total looks wrong: three kilos at R$ 4 a kilo, and the seller says “Dá quinze reais.” What is the correct total?",
    "replies": [
      "R$ 7",
      "R$ 12",
      "R$ 15",
      "R$ 43"
    ],
    "right": 1,
    "why": "Three kilos at four reais each is 3 × 4 = 12. Check by multiplying, and ask Pode conferir a conta?"
  },
  {
    "ask": "Cheese costs R$ 40 a kilo. How much is meio quilo?",
    "replies": [
      "R$ 80",
      "R$ 10",
      "R$ 20",
      "R$ 40"
    ],
    "right": 2,
    "why": "Half a kilo costs half the price per kilo: half of 40 is 20. R$ 10 would be 250 grams."
  },
  {
    "ask": "Complete the direction: “O banco fica ___ avenida, ao lado ___ farmácia.”",
    "replies": [
      "na … da",
      "no … da",
      "na … de a",
      "em a … da"
    ],
    "right": 0,
    "why": "Avenida takes na (em + a), and ao lado da is next to the (de + a). De a and em a are never written."
  },
  {
    "ask": "Which sentence says “Tomorrow I am going to study”?",
    "replies": [
      "Amanhã eu vou estudo.",
      "Amanhã eu vai estudar.",
      "Amanhã eu estudar vou.",
      "Amanhã eu vou estudar."
    ],
    "right": 3,
    "why": "Only ir changes: vou, followed by the infinitive estudar. Vai goes with ele, ela and você."
  },
  {
    "ask": "In Brazil a sign says the party is on “1/5”. What date is it?",
    "replies": [
      "January 5",
      "May 1",
      "May 5",
      "January 1"
    ],
    "right": 1,
    "why": "Brazil writes the day first, so 1/5 is the first of May, dia primeiro de maio."
  },
  {
    "ask": "At a shop you want to sound polite when you order a coffee. What do you say?",
    "replies": [
      "Quero um café agora.",
      "Me dá um café.",
      "Eu queria um café, por favor.",
      "Café, rápido."
    ],
    "right": 2,
    "why": "Eu queria … por favor is the polite shop form. Quero and me dá are blunt, and the last is rude."
  },
  {
    "ask": "The cashier asks “À vista ou parcelado?” and you want to pay in three payments with no interest. What do you say?",
    "replies": [
      "À vista, por favor.",
      "Sem CPF, obrigado.",
      "Quer sacola?",
      "Em três vezes sem juros."
    ],
    "right": 3,
    "why": "Em três vezes sem juros is three payments, no interest. À vista would be one payment."
  },
  {
    "ask": "Before you get into an app ride, what should you check?",
    "replies": [
      "That the plate and the driver’s name match the app",
      "That the car is red",
      "That the driver knows your name",
      "That the fare is zero"
    ],
    "right": 0,
    "why": "Match the plate and driver’s name shown in the app before you open the door. It is the standard safety check."
  },
  {
    "ask": "You write a formal email to a manager. Which closing is standard?",
    "replies": [
      "Beijos",
      "Tchau",
      "Atenciosamente",
      "Até já, amigo"
    ],
    "right": 2,
    "why": "Atenciosamente is the usual formal closing. Beijos and tchau are for friends and family."
  },
  {
    "ask": "After finishing PORT 101 to 103, which résumé line is honest?",
    "replies": [
      "Portuguese: fluent",
      "Portuguese: native",
      "Portuguese: advanced, C2",
      "Portuguese (Brazilian): beginner, A1–A2, self-assessed"
    ],
    "right": 3,
    "why": "An honest, specific level is safest. Overstating it is easy to expose in an interview and costs trust."
  },
];
