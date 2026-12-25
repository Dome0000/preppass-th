import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Reading: Product / Service Review (eng-review)
 * 3 passage-groups × 5 subQuestions = 15 blueprint items
 */
export const practiceProductReview: Question[] = [
  {
    id: 'alevel-eng-p-rev-001',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'product-review',
    topic: 'Product Review',
    subtopic: 'eng-review',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Customer Review: BreezeBrew Portable Cold-Brew Bottle (4.5 / 5.0 Stars)',
      kind: 'passage',
      body: `Reviewed by Mei L. — Verified Purchase

I used to spend almost four dollars every weekday morning on iced coffee before catching the bus, so I bought the BreezeBrew 650 mL cold-brew bottle hoping to break the habit. After two months of brewing overnight in my dorm mini-fridge, the bottle has already paid for itself several times over.

The design is refreshingly simple. You spoon coarsely ground coffee into the fine stainless-steel mesh cylinder, screw it onto the lid, fill the shatter-resistant Tritan bottle with cold water, and leave it in the fridge for twelve to fourteen hours. Because the mesh is tightly woven, my coffee comes out smooth and virtually sediment-free—far less bitter than hot coffee poured over ice. I also appreciate that the silicone seal has never leaked a single drop inside my canvas tote bag.

My only minor complaint is cleaning the narrow bottom of the mesh filter. Rinsing it under tap water removes most grounds, yet oily residue builds up after a week unless you use the slim bottle brush included in the box. Also, while the bottle is labeled dishwasher-safe, the instruction leaflet recommends hand-washing the lid so the silicone ring stays snug for years.

Bottom line: For students or commuters who want smooth iced coffee without cluttering a tiny kitchen with bulky machines, BreezeBrew is an easy win.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-rev-001-1',
        stem: 'What motivated Mei to purchase the BreezeBrew bottle?',
        choices: [
          { id: 'A', text: 'Her old espresso machine broke inside her dorm room.' },
          { id: 'B', text: 'She needed a hot-water thermos for winter camping trips.' },
          { id: 'C', text: 'She wanted to save money instead of buying café iced coffee daily.' },
          { id: 'D', text: 'She wanted to open a small cold-brew stand on campus.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าแรกระบุว่า Mei เคยจ่ายเกือบวันละ $4 ซื้อกาแฟเย็นทุกเช้าก่อนขึ้นรถเมล์ จึงซื้อขวดนี้มาเพื่อเลิกนิสัยสิ้นเปลืองนั้นและตอนนี้คุ้มทุนไปแล้วหลายเท่า',
          distractors: {
            A: 'ผิด — ไม่ได้กล่าวว่าเครื่องเอสเปรสโซเสีย',
            B: 'ผิด — เป็นขวดชงกาแฟสกัดเย็น (cold-brew) ไม่ใช่กระติกน้ำร้อนเดินป่า',
            C: 'ถูกต้อง — ตรงกับเหตุผลในย่อหน้า 1',
            D: 'ผิด — ไม่ได้ซื้อไปทำธุรกิจขายกาแฟ',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-001-2',
        stem: 'According to paragraph 2, why is the resulting coffee "virtually sediment-free"?',
        choices: [
          { id: 'A', text: 'Its stainless-steel mesh cylinder is tightly woven.' },
          { id: 'B', text: 'The bottle uses disposable paper filters sold separately.' },
          { id: 'C', text: 'The user must boil the water before chilling it overnight.' },
          { id: 'D', text: 'It only works with instant coffee powder rather than ground beans.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 2 อธิบายว่า "Because the mesh is tightly woven, my coffee comes out smooth and virtually sediment-free"',
          distractors: {
            A: 'ถูกต้อง — ตาข่ายสเตนเลสถักทอแน่นละเอียดจึงแทบไม่มีกากกาแฟหลุดออกมา',
            B: 'ผิด — ใช้ไส้กรองตาข่ายสเตนเลสถาวร ไม่ใช่กระดาษกรองใช้แล้วทิ้ง',
            C: 'ผิด — เติมน้ำเย็น (cold water) แล้วแช่ตู้เย็น',
            D: 'ผิด — ใช้เมล็ดกาแฟบดหยาบ (coarsely ground coffee)',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-001-3',
        stem: 'What small drawback does Mei mention in paragraph 3?',
        choices: [
          { id: 'A', text: 'The silicone seal frequently leaks inside tote bags.' },
          {
            id: 'B',
            text: 'The bottle shatters easily if dropped on a dorm floor.',
          },
          {
            id: 'C',
            text: 'The narrow bottom of the mesh filter needs brushing to remove oily buildup.',
          },
          { id: 'D', text: 'The slim cleaning brush must be purchased at an extra cost.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ข้อติเพียงเล็กน้อยคือการล้างก้นไส้กรองตาข่ายที่แคบซึ่งจะมีคราบน้ำมันสะสมหลังใช้หนึ่งสัปดาห์หากไม่ใช้แปรงล้างขวดที่แถมมาในกล่องขัด',
          distractors: {
            A: 'ผิด — ตรงข้าม Mei ชมว่าซีลซิลิโคนไม่เคยรั่วแม้แต่หยดเดียว',
            B: 'ผิด — ขวดทำจาก Tritan แบบทนแรงกระแทก (shatter-resistant)',
            C: 'ถูกต้อง — ตรงกับย่อหน้า 3',
            D: 'ผิด — แปรงล้างขวดรวมมาในกล่องอยู่แล้ว (included in the box)',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-001-4',
        stem: 'Why does the leaflet suggest washing the lid by hand?',
        choices: [
          { id: 'A', text: 'To shorten the overnight brewing time to six hours' },
          { id: 'B', text: 'Because dishwashers cannot remove coffee stains from plastic' },
          { id: 'C', text: 'Because the lid contains electronic temperature sensors' },
          { id: 'D', text: 'To prevent the silicone ring from loosening over time' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่าคู่มือแนะนำให้ล้างฝาด้วยมือเพื่อให้แหวนซิลิโคนยังคงแน่นสนิทใช้งานได้นานหลายปี ("so the silicone ring stays snug for years")',
          distractors: {
            A: 'ผิด — ไม่เกี่ยวกับระยะเวลาการแช่สกัดกาแฟ',
            B: 'ผิด — ไม่ใช่เรื่องคราบกาแฟบนพลาสติก',
            C: 'ผิด — ฝาไม่ได้มีเซ็นเซอร์อิเล็กทรอนิกส์',
            D: 'ถูกต้อง — stays snug = แน่นสนิทไม่หลวม',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-001-5',
        stem: 'What does the phrase "paid for itself several times over" in paragraph 1 mean?',
        choices: [
          {
            id: 'A',
            text: 'The money Mei saved by using the bottle far exceeds its original price.',
          },
          {
            id: 'B',
            text: "The seller refunded Mei's money multiple times by mistake.",
          },
          { id: 'C', text: 'Mei had to buy several replacement bottles within two months.' },
          { id: 'D', text: 'The bottle was significantly more expensive than café coffee.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'สำนวน "pay for itself" แปลว่าคุ้มค่าเงินที่จ่ายไปจากจำนวนเงินที่ประหยัดได้ และ "several times over" เน้นว่าคุ้มทุนไปแล้วหลายเท่า',
          distractors: {
            A: 'ถูกต้อง — ประหยัดเงินค่ากาแฟร้านได้มากกว่าราคาขวดหลายเท่าแล้ว',
            B: 'ผิด — ไม่เกี่ยวกับการคืนเงินผิดพลาด',
            C: 'ผิด — ยังใช้ขวดเดิมได้ดีตลอด 2 เดือน',
            D: 'ผิด — ตรงกันข้ามกับสาระสำคัญของย่อหน้า 1',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รีวิวสินค้าขนาดสั้นนี้เน้นสำนวนคุ้มค่าเงิน (paid for itself), คำอธิบายจุดเด่นด้านการใช้งาน และข้อควรระวังในการดูแลรักษา',
      distractors: {},
    },
    tips: ['จำสำนวน "pay for itself" = คุ้มทุน/ประหยัดจนคืนทุนค่าซื้อ ซึ่งพบบ่อยมากในรีวิวสินค้า'],
    tags: ['reading', 'product-review', 'lifestyle'],
    estimatedSeconds: 220,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-rev-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'product-review',
    topic: 'Product Review',
    subtopic: 'eng-review',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Service Review: Cedar Trail Eco-Lodge — Two-Night Stay (3.5 / 5.0 Stars)',
      kind: 'passage',
      body: `Reviewed by Somchai T. — Stayed in December with Family

Tucked along a misty pine ridge forty minutes outside town, Cedar Trail Eco-Lodge immediately wins you over with its architecture. Each timber cabin sits on stilts above native ferns, relying on cross-ventilation and solar roof panels rather than humming air conditioners. Waking up to hornbills gliding past our balcony felt genuinely magical, and the farm-to-table breakfast—featuring warm pumpkin soup, wild honey, and freshly roasted highland coffee—was easily the highlight of our stay.

The staff also deserve high marks. When our youngest son scraped his knee on the wooden nature trail, the front-desk manager brought a first-aid kit within two minutes and checked on him again at dinner. Their guided twilight walk introduced us to glowing forest fungi we would have walked right past on our own.

Where the lodge falls slightly short is practical communication before arrival. The booking confirmation did not mention that the final three kilometers of access road are unpaved gravel with steep hairpin turns; our compact city sedan barely made it up after an afternoon rain shower. Furthermore, although the website advertises "high-speed Wi-Fi in common areas," the dining pavilion's signal cut out every ten minutes, frustrating guests who needed to confirm onward travel tickets.

Would I return? Yes—provided I rent a higher-clearance vehicle and treat the weekend as a true digital detox. Cedar Trail delivers rare tranquility and heartfelt hospitality, but prospective guests deserve clearer road guidance up front.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-rev-002-1',
        stem: "What stood out as the single best part of Somchai's stay?",
        choices: [
          { id: 'A', text: 'The high-speed Wi-Fi inside the dining pavilion' },
          { id: 'B', text: 'The farm-to-table breakfast served at the lodge' },
          { id: 'C', text: 'The smooth paved highway leading up to the cabins' },
          { id: 'D', text: 'The air-conditioning units installed in every timber cabin' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าแรกระบุตรงตัวว่า "the farm-to-table breakfast... was easily the highlight of our stay."',
          distractors: {
            A: 'ผิด — Wi-Fi หลุดทุก 10 นาที เป็นข้อเสีย',
            B: 'ถูกต้อง — highlight of our stay = จุดเด่นที่สุดของการเข้าพัก',
            C: 'ผิด — ถนน 3 กม. สุดท้ายเป็นถนนลูกรังไม่ได้ลาดยาง',
            D: 'ผิด — ที่พักไม่ใช้แอร์ แต่ใช้การระบายอากาศธรรมชาติและโซลาร์เซลล์',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-002-2',
        stem: 'Why does the reviewer praise the lodge staff in paragraph 2?',
        choices: [
          {
            id: 'A',
            text: "They responded swiftly to a child's minor injury and led an informative walk.",
          },
          {
            id: 'B',
            text: "They drove the family's sedan up the gravel hill for free.",
          },
          { id: 'C', text: 'They refunded half the room rate because of the unstable Wi-Fi.' },
          { id: 'D', text: 'They installed new fiber-optic cables overnight.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 2 ชมผู้จัดการฟรอนต์ที่รีบนำชุดปฐมพยาบาลมาช่วยลูกชายภายใน 2 นาทีและติดตามอาการตอนมื้อค่ำ รวมถึงกิจกรรมเดินป่าพลบค่ำที่ให้ความรู้เรื่องเห็ดเรืองแสง',
          distractors: {
            A: 'ถูกต้อง — ตรงกับทั้งสองตัวอย่างในย่อหน้า 2',
            B: 'ผิด — ไม่ได้กล่าวว่าพนักงานขับรถให้',
            C: 'ผิด — ไม่มีการกล่าวถึงการคืนเงิน',
            D: 'ผิด — ไม่ได้ติดตั้งสายไฟเบอร์ใหม่',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-002-3',
        stem: "What caused difficulty for Somchai's family on their way to the lodge?",
        choices: [
          { id: 'A', text: 'Their GPS directed them to the wrong mountain range.' },
          { id: 'B', text: 'The lodge refused to let compact cars enter the parking lot.' },
          { id: 'C', text: 'They were not warned that the last stretch was steep, muddy gravel.' },
          { id: 'D', text: 'Heavy snowfall closed the main road for two days.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่าเอกสารยืนยันการจองไม่ได้แจ้งว่า 3 กม. สุดท้ายเป็นทางลูกรังลาดชันและโค้งหักศอก ทำให้รถเก๋งขนาดเล็กขึ้นแทบไม่ไหวหลังฝนตก',
          distractors: {
            A: 'ผิด — ไม่ใช่ปัญหา GPS พาหลงทาง',
            B: 'ผิด — ไม่ได้ห้ามรถเก๋งเข้าที่จอดรถ',
            C: 'ถูกต้อง — ขาดการแจ้งเตือนล่วงหน้าเรื่องสภาพถนนลูกรังลาดชันหลังฝนตก',
            D: 'ผิด — เป็นฝนตกช่วงบ่าย (afternoon rain shower) ไม่ใช่หิมะตก',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-002-4',
        stem: 'What does the phrase "falls slightly short" in paragraph 3 mean?',
        choices: [
          { id: 'A', text: "Exceeds every guest's expectations" },
          { id: 'B', text: 'Does not quite meet the expected standard' },
          { id: 'C', text: 'Is located at a lower elevation than advertised' },
          { id: 'D', text: 'Closes earlier than other nearby hotels' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'สำนวน "fall short (of)" แปลว่ายังไม่ถึงเกณฑ์/ยังขาดตกบกพร่องเล็กน้อยเมื่อเทียบกับมาตรฐานที่ควรจะเป็น',
          distractors: {
            A: 'ผิด — ความหมายตรงข้าม',
            B: 'ถูกต้อง — fall slightly short = ยังด้อยหรือบกพร่องอยู่เล็กน้อย',
            C: 'ผิด — ไม่ได้หมายถึงความสูงทางภูมิศาสตร์',
            D: 'ผิด — ไม่เกี่ยวกับเวลาปิดทำการ',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-002-5',
        stem: 'Under what condition would Somchai consider staying at Cedar Trail Eco-Lodge again?',
        choices: [
          { id: 'A', text: 'Only after the lodge installs air conditioning in every cabin' },
          {
            id: 'B',
            text: 'He states firmly that he will never return under any circumstances.',
          },
          { id: 'C', text: 'Only if they lower their room rates by fifty percent' },
          {
            id: 'D',
            text: 'If he brings a higher-clearance car and does not need reliable internet',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายระบุว่า "Yes—provided I rent a higher-clearance vehicle and treat the weekend as a true digital detox."',
          distractors: {
            A: 'ผิด — ผู้เขียนชื่นชมสถาปัตยกรรมระบายอากาศธรรมชาติที่ไม่ใช้แอร์',
            B: 'ผิด — ผู้เขียนตอบชัดเจนว่า "Yes"',
            C: 'ผิด — ไม่ได้พูดถึงการลดราคาห้องพัก',
            D: 'ถูกต้อง — ตรงกับเงื่อนไขหลังคำว่า provided (เช่ารถใต้ท้องสูง + พักผ่อนแบบงดใช้อินเทอร์เน็ต)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รีวิวบริการที่พัก (3.5 ดาว) มักบาลานซ์คำชมกับข้อบกพร่องอย่างละเอียด และใช้คำเชื่อมเงื่อนไขเช่น "provided (that)" ในบทสรุป',
      distractors: {},
    },
    tips: ['จำคำเชื่อมเงื่อนไข "provided (that)" = โดยมีเงื่อนไขว่า/ตราบใดที่ (เทียบเท่า if)'],
    tags: ['reading', 'product-review', 'hospitality'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-rev-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'product-review',
    topic: 'Product Review',
    subtopic: 'eng-review',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'App Review: LinguaLoop Flashcard Coach (3.0 / 5.0 Stars)',
      kind: 'passage',
      body: `Reviewed by Priya S. — 90-Day Pro Subscriber

LinguaLoop promises to supercharge vocabulary retention through spaced repetition and short voice-shadowing drills. Having completed a ninety-day streak preparing for my graduate entrance exam, I found an app caught halfway between brilliance and frustration.

Its greatest asset is the adaptive scheduling engine. Rather than forcing learners to drill words they already know, LinguaLoop tracks response speed alongside accuracy; cards you hesitate on for more than four seconds automatically reappear two days later, while effortless recalls are pushed back by weeks. The contextual example sentences—curated by human linguists rather than scraped randomly from the web—genuinely clarify subtle register differences between formal academic terms and casual synonyms.

Unfortunately, the user experience around that strong core feels cluttered. Every time you finish a ten-card set, celebratory animations, streak badges, and animated confetti take nearly eight seconds to dismiss, breaking concentration during timed study blocks. Even more irritating, the offline download mode advertised on the Pro subscription page caches only text cards, leaving audio pronunciations silent whenever I review on the subway. Customer support politely acknowledged the bug in March, yet two updates later it remains unresolved.

Verdict: LinguaLoop's underlying memory algorithm and curated sentences are genuinely top-notch. Still, serious exam candidates who study offline or prefer a distraction-free interface should test the seven-day free trial before committing to an annual plan.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-rev-003-1',
        stem: "How does LinguaLoop's adaptive scheduling engine decide when to show a card again?",
        choices: [
          { id: 'A', text: 'It repeats every vocabulary card on a fixed two-day cycle.' },
          {
            id: 'B',
            text: 'It only repeats words that the user mispronounces during voice drills.',
          },
          {
            id: 'C',
            text: 'It lets users manually drag cards into weekly folders after every quiz.',
          },
          {
            id: 'D',
            text: 'It evaluates both whether the answer is correct and how quickly the user responds.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่าแอปติดตามทั้งความเร็วในการตอบควบคู่กับความแม่นยำ ("tracks response speed alongside accuracy") หากลังเลเกิน 4 วินาทีจะนำกลับมาทวนในอีก 2 วัน',
          distractors: {
            A: 'ผิด — ไม่ได้ทวนทุกใบในรอบ 2 วันคงที่ คำที่จำแม่นจะถูกเลื่อนออกไปหลายสัปดาห์',
            B: 'ผิด — ไม่ได้อิงจากการออกเสียงผิดเพียงอย่างเดียว',
            C: 'ผิด — ระบบคำนวณตารางทบทวนอัตโนมัติ ไม่ใช่ให้ผู้ใช้ลากเอง',
            D: 'ถูกต้อง — พิจารณาทั้งความถูกต้องและความเร็วในการตอบ',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-003-2',
        stem: "Why does Priya value the app's example sentences?",
        choices: [
          { id: 'A', text: 'They are automatically pulled from trending social media posts.' },
          {
            id: 'B',
            text: 'They are written by linguists and highlight differences in formal versus casual usage.',
          },
          { id: 'C', text: 'They translate entire graduate textbooks into ten languages.' },
          { id: 'D', text: 'They are shorter than three words each for fast memorization.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 2 ชมว่าประโยคตัวอย่างคัดสรรโดยนักภาษาศาสตร์จริงและช่วยอธิบายความต่างของระดับภาษา (subtle register differences) ระหว่างคำวิชาการและคำทั่วไปได้ชัดเจน',
          distractors: {
            A: 'ผิด — ระบุชัดว่า "rather than scraped randomly from the web"',
            B: 'ถูกต้อง — ตรงตามรายละเอียดในย่อหน้า 2',
            C: 'ผิด — ไม่ได้แปลตำราทั้งเล่ม',
            D: 'ผิด — ไม่ได้กล่าวถึงความยาวไม่เกิน 3 คำ',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-003-3',
        stem: "What problem occurs when Priya uses the app's offline mode on the subway?",
        choices: [
          { id: 'A', text: 'Her ninety-day streak resets to zero automatically.' },
          { id: 'B', text: 'The app refuses to open without a high-speed cellular signal.' },
          { id: 'C', text: 'Text flashcards work, but audio pronunciations fail to play.' },
          { id: 'D', text: 'All Pro subscription cards disappear until she pays again.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่าโหมดออฟไลน์เก็บแคชเฉพาะการ์ดข้อความ ทำให้ไฟล์เสียงออกเสียงเงียบไปเมื่อใช้งานบนรถไฟใต้ดิน',
          distractors: {
            A: 'ผิด — ไม่ได้กล่าวว่าสถิติรายวันถูกรีเซ็ต',
            B: 'ผิด — การ์ดข้อความยังคงเปิดทบทวนได้',
            C: 'ถูกต้อง — caches only text cards, leaving audio pronunciations silent',
            D: 'ผิด — ไม่ได้ทำให้การ์ดหายไป',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-003-4',
        stem: 'Why does Priya describe the celebratory animations as irritating?',
        choices: [
          {
            id: 'A',
            text: 'They interrupt focus by taking several seconds to close after short sets.',
          },
          {
            id: 'B',
            text: 'They drain smartphone batteries in under ten minutes.',
          },
          { id: 'C', text: 'They only appear for users who pay for an extra animation pack.' },
          { id: 'D', text: 'They hide incorrect answers so learners cannot review mistakes.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 3 บอกว่าทุกครั้งที่จบชุด 10 ใบ แอนิเมชันและกระดาษโปรยใช้เวลาปิดเกือบ 8 วินาที ทำให้เสียสมาธิระหว่างช่วงจับเวลาอ่านหนังสือ ("breaking concentration during timed study blocks")',
          distractors: {
            A: 'ถูกต้อง — ขัดจังหวะสมาธิและเสียเวลาปิดเกือบ 8 วินาทีทุกชุด',
            B: 'ผิด — ไม่ได้กล่าวถึงแบตเตอรี่หมดเร็ว',
            C: 'ผิด — แสดงอัตโนมัติทุกชุด ไม่ใช่แพ็กเสริม',
            D: 'ผิด — ไม่ได้ซ่อนคำตอบที่ผิด',
          },
        },
      },
      {
        id: 'alevel-eng-p-rev-003-5',
        stem: 'What does Priya advise prospective Pro subscribers to do?',
        choices: [
          { id: 'A', text: 'Purchase the annual plan immediately to lock in a discount' },
          { id: 'B', text: 'Avoid spaced-repetition software altogether for graduate exams' },
          { id: 'C', text: 'Try the seven-day free trial first before paying for a full year' },
          { id: 'D', text: 'Contact customer support in March for a custom version' },
        ],
        answer: 'C',
        explanation: {
          summary: 'ประโยคสุดท้ายแนะนำว่าผู้เตรียมสอบจริงจังควรทดลองใช้ฟรี 7 วันก่อนตัดสินใจสมัครแผนรายปี',
          distractors: {
            A: 'ผิด — ตรงข้ามกับคำแนะนำให้ทดลองฟรีก่อน',
            B: 'ผิด — ผู้เขียนชมว่าอัลกอริทึม spaced repetition ของแอปยอดเยี่ยมมาก',
            C: 'ถูกต้อง — test the seven-day free trial before committing to an annual plan',
            D: 'ผิด — เดือนมีนาคมเป็นเวลาที่ผู้เขียนแจ้งบั๊กไปแล้วแต่ยังไม่ได้รับการแก้ไข',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รีวิวซอฟต์แวร์ระดับยากนี้ทดสอบความเข้าใจศัพท์วิชาการ เช่น spaced repetition, register differences, distraction-free และ caught halfway between X and Y',
      distractors: {},
    },
    tips: [
      'ในรีวิวที่มีคะแนนกลาง ๆ (3.0/5.0) ข้อสอบมักถามแยกให้ชัดว่า "แกนหลักที่ดี" คืออะไร และ "จุดที่ทำให้หักคะแนน" คืออะไร',
    ],
    tags: ['reading', 'product-review', 'software'],
    estimatedSeconds: 260,
    source: 'original',
    version: 1,
  },
];
