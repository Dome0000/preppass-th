import type { Question } from '../../../lib/schema';
import { MOCK1_VISUAL_LIBRARY_SVG, MOCK1_VISUAL_RAILPASS_SVG } from '../svg';

/**
 * A-Level 82 Mock 1 — Part 2: Reading (First 4 sections = 24 items)
 * - advertisement (eng-ad): 2 passage-groups × 3 subQuestions = 6 items
 * - product-review (eng-review): 1 passage-group × 6 subQuestions = 6 items
 * - news-report (eng-news): 1 passage-group × 6 subQuestions = 6 items
 * - visual-reading (eng-visual): 2 passage-groups × 3 subQuestions = 6 items
 */
export const mock1ReadingPart1: Question[] = [
  // Advertisement 1 (3 items)
  {
    id: 'alevel-eng-m1-ad-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'HARBORVIEW KAYAK & ECO-TOURS — Autumn Sunrise Paddle',
      kind: 'passage',
      body: `HARBORVIEW KAYAK & ECO-TOURS
Experience the tranquil mangrove channels of Coral Bay before the city wakes!

• Schedule: Every Saturday & Sunday, 6:00 AM – 8:30 AM (check-in closes at 5:45 AM)
• Price: $38 per adult | $26 for students with valid school/university ID
• Group Bonus: Book 4 or more tickets in a single reservation and receive 15% off the total order.
• Included: Stable tandem kayak, life vest, waterproof dry bag, guided wildlife commentary, and herbal iced tea at the pier.
• Requirements: Participants must be at least 12 years old and able to tread water for 2 minutes. No prior kayaking experience is necessary—a 15-minute safety briefing is provided before launch.
• Weather Policy: In the event of lightning or high winds, trips are rescheduled at no extra charge or refunded in full within 5 business days.

Reserve online at www.harborvieweco.example at least 24 hours in advance. Walk-ins are accepted only if seats remain.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-ad-001-1',
        stem: 'Who is eligible to participate in the Autumn Sunrise Paddle?',
        choices: [
          {
            id: 'A',
            text: 'Only certified kayakers with at least one year of paddling experience',
          },
          { id: 'B', text: 'Children under 10 accompanied by a licensed lifeguard' },
          { id: 'C', text: 'Beginners aged 12 or older who can tread water for two minutes' },
          { id: 'D', text: 'University students who bring their own tandem kayaks' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'โฆษณาระบุเงื่อนไขว่าอายุอย่างน้อย 12 ปี ลอยตัวในน้ำได้ 2 นาที และไม่จำเป็นต้องมีประสบการณ์พายเรือคายัคมาก่อน',
          distractors: {
            A: 'ผิด — ระบุชัดเจนว่า "No prior kayaking experience is necessary"',
            B: 'ผิด — ต้องอายุอย่างน้อย 12 ปีขึ้นไป',
            C: 'ถูกต้อง — ตรงตามเงื่อนไข Requirements ทุกประการ',
            D: 'ผิด — ทางทัวร์มีเรือคายัคคู่ให้พร้อม ไม่ต้องนำมาเอง และเปิดรับบุคคลทั่วไปด้วย',
          },
        },
      },
      {
        id: 'alevel-eng-m1-ad-001-2',
        stem: 'How can a group of four friends save money on this tour?',
        choices: [
          { id: 'A', text: 'By arriving as walk-in guests after 5:45 AM' },
          { id: 'B', text: 'By choosing a weekday morning instead of a weekend' },
          { id: 'C', text: 'By bringing their own dry bags and life vests' },
          { id: 'D', text: 'By booking all four tickets together in one reservation' },
        ],
        answer: 'D',
        explanation: {
          summary: 'หัวข้อ Group Bonus ระบุว่าหากจอง 4 ใบขึ้นไปในรายการจองเดียวจะได้รับส่วนลด 15% จากยอดรวม',
          distractors: {
            A: 'ผิด — ปิดเช็กอินเวลา 5:45 น. และการ Walk-in ไม่มีส่วนลด',
            B: 'ผิด — ทัวร์จัดเฉพาะวันเสาร์และอาทิตย์เท่านั้น',
            C: 'ผิด — อุปกรณ์รวมอยู่ในแพ็กเกจอยู่แล้ว ไม่ได้มีส่วนลดหากนำมาเอง',
            D: 'ถูกต้อง — ตรงกับเงื่อนไข Group Bonus (15% off)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-ad-001-3',
        stem: 'What happens if severe weather forces the tour to be canceled?',
        choices: [
          { id: 'A', text: 'Guests may either reschedule for free or get a full refund.' },
          { id: 'B', text: 'Guests must pay a rescheduling fee to pick another weekend.' },
          { id: 'C', text: 'Guests receive a store voucher valid only for herbal tea.' },
          { id: 'D', text: 'The tour switches to an indoor swimming pool without notice.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'หัวข้อ Weather Policy ระบุว่าหากมีฟ้าผ่าหรือลมแรง สามารถเลื่อนวันได้โดยไม่มีค่าใช้จ่ายเพิ่ม หรือรับเงินคืนเต็มจำนวนภายใน 5 วันทำการ',
          distractors: {
            A: 'ถูกต้อง — เลื่อนวันฟรีหรือคืนเงินเต็มจำนวน',
            B: 'ผิด — ระบุชัดเจนว่า "at no extra charge"',
            C: 'ผิด — ไม่มีการให้คูปองชาสมุนไพรแทน',
            D: 'ผิด — ไม่ได้กล่าวถึงสระว่ายน้ำในร่ม',
          },
        },
      },
    ],
    explanation: {
      summary:
        'การอ่านโฆษณาเน้นการสแกนหัวข้อย่อย (Requirements, Group Bonus, Weather Policy) เพื่อเทียบรายละเอียดอย่างแม่นยำ',
      distractors: {},
    },
    tips: [
      'กวาดสายตาหาหัวข้อย่อยแบบ bullet points ก่อนอ่านละเอียด จะช่วยตอบข้อสอบ Advertisement ได้ภายใน 2 นาที',
    ],
    tags: ['reading', 'advertisement', 'eco-tour'],
    estimatedSeconds: 150,
    source: 'original',
    version: 1,
  },

  // Advertisement 2 (3 items)
  {
    id: 'alevel-eng-m1-ad-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'NOVA CO-STUDY LOUNGE — Exam Season Night Pass',
      kind: 'passage',
      body: `NEED A QUIET PLACE TO PREPARE FOR FINALS?
Welcome to Nova Co-Study Lounge (3rd Floor, Elm Street Arcade — 2 minutes from Metro Exit 4)

Special Finals Pass (Valid November 1 – December 15):
• Open daily from 7:00 AM until 1:00 AM (Silent Zone seats cannot be used for phone calls or group discussions).
• Unlimited high-speed fiber Wi-Fi, individual power outlets, ergonomic chairs, and complimentary filter coffee or chamomile tea.
• Small meeting booths (2–4 people) can be reserved at the front desk for up to 2 hours per day at no extra fee for pass holders.
• Pricing: $9 per single day | $45 for a 7-day pass | $110 for a 30-day pass.
• Printing & Scanning: First 20 black-and-white pages free with any 7-day or 30-day pass ($0.10 per page thereafter).
• Outside food with strong odors is not permitted; sealed water bottles and light snacks are welcome.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-ad-002-1',
        stem: 'Which activity is strictly prohibited in the Silent Zone?',
        choices: [
          { id: 'A', text: 'Plugging a laptop into an individual power outlet' },
          { id: 'B', text: 'Making phone calls or holding group discussions' },
          { id: 'C', text: 'Drinking complimentary chamomile tea' },
          { id: 'D', text: 'Bringing a sealed bottle of drinking water' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประกาศระบุในวงเล็บว่า "(Silent Zone seats cannot be used for phone calls or group discussions)"',
          distractors: {
            A: 'ผิด — มีปลั๊กไฟประจำที่นั่งให้บริการตามปกติ',
            B: 'ถูกต้อง — ห้ามใช้โทรศัพท์หรือคุยงานกลุ่มในโซนเงียบ',
            C: 'ผิด — กาแฟและชาคาโมมายล์ให้บริการฟรีแก่ผู้ใช้งาน',
            D: 'ผิด — ขวดน้ำปิดสนิทสามารถนำเข้าได้',
          },
        },
      },
      {
        id: 'alevel-eng-m1-ad-002-2',
        stem: 'Which pass holder qualifies for 20 free black-and-white printed pages?',
        choices: [
          { id: 'A', text: 'Students who buy a 7-day or 30-day pass' },
          { id: 'B', text: 'Only visitors who reserve a small meeting booth' },
          { id: 'C', text: 'Anyone purchasing a $9 single-day pass' },
          { id: 'D', text: 'Visitors arriving before 7:00 AM on weekdays' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'หัวข้อ Printing & Scanning ระบุว่า "First 20 black-and-white pages free with any 7-day or 30-day pass"',
          distractors: {
            A: 'ถูกต้อง — เฉพาะผู้ถือบัตร 7 วัน หรือ 30 วัน',
            B: 'ผิด — สิทธิ์พิมพ์ฟรีขึ้นอยู่กับประเภทบัตร ไม่ใช่การจองห้องประชุม',
            C: 'ผิด — บัตรรายวัน $9 ไม่รวมสิทธิ์พิมพ์ฟรี 20 หน้า',
            D: 'ผิด — ร้านเปิด 7:00 น. และไม่ได้มีโปรโมชันเข้าก่อนเวลา',
          },
        },
      },
      {
        id: 'alevel-eng-m1-ad-002-3',
        stem: 'What is TRUE about the small meeting booths?',
        choices: [
          { id: 'A', text: 'They must be booked three weeks in advance online.' },
          { id: 'B', text: 'They accommodate up to twelve people at a time.' },
          { id: 'C', text: 'Pass holders can book one for up to two hours daily for free.' },
          { id: 'D', text: 'They cost an extra $15 per hour for all visitors.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประกาศระบุว่าห้องประชุมขนาดเล็ก (2–4 คน) จองได้ที่เคาน์เตอร์หน้างานได้สูงสุดวันละ 2 ชั่วโมงโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับผู้ถือบัตร',
          distractors: {
            A: 'ผิด — จองที่ front desk ไม่ใช่ล่วงหน้า 3 สัปดาห์ออนไลน์',
            B: 'ผิด — รองรับเพียง 2–4 คน ไม่ใช่ 12 คน',
            C: 'ถูกต้อง — จองฟรีได้สูงสุด 2 ชั่วโมงต่อวันสำหรับผู้ถือบัตร',
            D: 'ผิด — ระบุว่า "at no extra fee for pass holders"',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ระวังเงื่อนไขข้อยกเว้นในประกาศ เช่น ข้อจำกัดของบัตรรายวันเทียบกับบัตรรายสัปดาห์/รายเดือน และกฎระเบียบการใช้พื้นที่',
      distractors: {},
    },
    tips: ['วงกลมคำบอกข้อยกเว้น เช่น except, only, cannot, not permitted เพื่อไม่ให้โดนตัวลวง'],
    tags: ['reading', 'advertisement', 'study-space'],
    estimatedSeconds: 150,
    source: 'original',
    version: 1,
  },

  // Product Review (6 items)
  {
    id: 'alevel-eng-m1-rev-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'product-review',
    topic: 'Product Review',
    subtopic: 'eng-review',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Verified Buyer Review: AeroQuiet S4 Wireless Headphones (4.0 / 5.0 Stars)',
      kind: 'passage',
      body: `Reviewed by Daniel K. — Purchased 6 weeks ago | Verified Buyer

I bought the AeroQuiet S4 headphones primarily for long train commutes and late-night editing sessions in a noisy apartment. After six weeks of daily use, I can confidently say they punch well above their $149 price tag—though a couple of minor quirks kept me from giving them a full five stars.

First, the active noise cancellation (ANC) is genuinely impressive. On the morning rail line, the low rumble of the tracks fades into a soft murmur, allowing me to listen to podcasts at 40% volume instead of cranking it up. Sound quality is warm and well-balanced straight out of the box: vocals come through crisply, and bass lines feel lively without drowning out acoustic instruments. If you prefer a brighter sound profile, the companion mobile app offers a straightforward five-band equalizer that saves presets directly to the headset.

Comfort and battery life are equally strong points. Weighing just 235 grams with memory-foam ear cushions, the S4 never pinched my glasses even during a four-hour flight. Battery performance actually beat the advertised 35 hours—I averaged nearly 39 hours with ANC switched on, and a ten-minute USB-C top-up easily got me through an entire afternoon of classes.

So what held back the fifth star? First, the built-in microphone struggles in gusty outdoor conditions; callers on the other end complained that street wind occasionally muffled my voice, though indoor calls sounded completely clear. Second, the ear cups swivel flat rather than folding inward, meaning the included carrying pouch takes up noticeably more room in a slim backpack than rival models. Finally, multipoint Bluetooth switching between my laptop and phone occasionally took five or six seconds to hand off audio.

Overall Verdict: If your main priorities are comfort, marathon battery life, and dependable noise cancellation under $150, the AeroQuiet S4 is an easy recommendation. However, commuters who take frequent phone calls on windy sidewalks—or minimalists who need pocket-sized folding hinges—might want to test a higher-tier alternative first.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-rev-001-1',
        stem: "What was Daniel's primary reason for purchasing the AeroQuiet S4 headphones?",
        choices: [
          { id: 'A', text: 'To record outdoor music videos in windy weather' },
          { id: 'B', text: 'To use during train rides and late-night work in a noisy apartment' },
          { id: 'C', text: 'To replace his broken laptop speakers during university lectures' },
          { id: 'D', text: 'To compare five different brands for a technology magazine' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าแรกประโยคแรกระบุตรงตัวว่า "primarily for long train commutes and late-night editing sessions in a noisy apartment"',
          distractors: {
            A: 'ผิด — ไม่ได้ซื้อเพื่อถ่ายวิดีโอกลางแจ้ง',
            B: 'ถูกต้อง — ตรงกับเหตุผลหลักในประโยคเปิดเรื่อง',
            C: 'ผิด — ไม่ได้กล่าวว่าลำโพงแล็ปท็อปเสีย',
            D: 'ผิด — ผู้เขียนเป็นผู้ซื้อจริง (Verified Buyer) ไม่ใช่ผู้รีวิวให้นิตยสาร',
          },
        },
      },
      {
        id: 'alevel-eng-m1-rev-001-2',
        stem: 'What does the phrase "punch well above their $149 price tag" in paragraph 1 mean?',
        choices: [
          { id: 'A', text: 'They are far more expensive than comparable headphones.' },
          { id: 'B', text: 'Their packaging was damaged during delivery.' },
          { id: 'C', text: 'Their price recently increased to more than $149.' },
          { id: 'D', text: 'They perform better than one would normally expect at that price.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'สำนวน "punch above one\'s weight / price tag" หมายถึงให้คุณภาพหรือประสิทธิภาพเหนือกว่ามาตรฐานของระดับราคานั้น',
          distractors: {
            A: 'ผิด — ความหมายตรงข้าม ผู้เขียนมองว่าคุ้มค่าเกินราคา',
            B: 'ผิด — ไม่ได้แปลตรงตัวว่าต่อยหรือทำลายกล่อง',
            C: 'ผิด — ไม่ได้กล่าวถึงการขึ้นราคาสินค้า',
            D: 'ถูกต้อง — ประสิทธิภาพสูงเกินราคา $149',
          },
        },
      },
      {
        id: 'alevel-eng-m1-rev-001-3',
        stem: 'According to paragraph 3, what surprised Daniel about the battery life?',
        choices: [
          { id: 'A', text: 'It drained twice as fast whenever ANC was turned on.' },
          { id: 'B', text: 'It took over ten hours to charge for a single afternoon of use.' },
          { id: 'C', text: 'It required a proprietary charger that was sold separately.' },
          { id: 'D', text: "It lasted longer in real use than the company's advertised figure." },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่า "Battery performance actually beat the advertised 35 hours—I averaged nearly 39 hours with ANC switched on"',
          distractors: {
            A: 'ผิด — ตรงข้าม แบตอึดมากแม้เปิด ANC',
            B: 'ผิด — ชาร์จเพียง 10 นาที (ten-minute top-up) ก็ใช้ได้ตลอดบ่าย',
            C: 'ผิด — ใช้สายชาร์จ USB-C มาตรฐาน',
            D: 'ถูกต้อง — ใช้จริงได้เกือบ 39 ชั่วโมง เกินกว่าที่โฆษณาไว้ 35 ชั่วโมง',
          },
        },
      },
      {
        id: 'alevel-eng-m1-rev-001-4',
        stem: 'Which of the following is NOT mentioned as a drawback of the headphones?',
        choices: [
          { id: 'A', text: 'Outdoor wind interference during phone calls' },
          { id: 'B', text: 'A bulky carrying footprint because the ear cups do not fold inward' },
          { id: 'C', text: 'Uncomfortable pressure against eyeglasses on long trips' },
          { id: 'D', text: 'A brief delay when switching Bluetooth audio between two devices' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 3 ชมว่าหูฟังไม่บีบขาแว่นเลยตลอดเที่ยวบิน 4 ชั่วโมง ("never pinched my glasses") ดังนั้นข้อ C จึงไม่ใช่ข้อเสีย',
          distractors: {
            A: 'กล่าวถึงในย่อหน้า 4 (street wind muffled my voice)',
            B: 'กล่าวถึงในย่อหน้า 4 (swivel flat rather than folding inward)',
            C: 'ถูกต้อง — ข้อนี้เป็นจุดเด่น ไม่ใช่ข้อเสีย',
            D: 'กล่าวถึงในย่อหน้า 4 (multipoint switching took 5–6 seconds)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-rev-001-5',
        stem: "How would the reviewer's overall tone best be described?",
        choices: [
          { id: 'A', text: 'Sarcastic and dismissive' },
          { id: 'B', text: 'Balanced and constructive' },
          { id: 'C', text: 'Overly promotional and uncritical' },
          { id: 'D', text: 'Frustrated and regretful' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ผู้เขียนให้ 4/5 ดาว ชื่นชมจุดแข็งอย่างมีข้อมูลประกอบ (ANC, เสียง, ความสบาย, แบต) และวิจารณ์ข้อจำกัดอย่างตรงไปตรงมา (ไมค์กลางแจ้ง, พับไม่ได้, สลับอุปกรณ์ช้าเล็กน้อย)',
          distractors: {
            A: 'ผิด — ไม่มีการประชดประชันหรือดูแคลน',
            B: 'ถูกต้อง — สมดุล มีเหตุผล และเป็นประโยชน์ต่อผู้ตัดสินใจซื้อ',
            C: 'ผิด — มีการชี้ข้อด้อย 3 ข้อชัดเจน ไม่ได้อวยอย่างเดียว',
            D: 'ผิด — ผู้เขียนพอใจและแนะนำให้ซื้อสำหรับกลุ่มเป้าหมายที่เหมาะสม',
          },
        },
      },
      {
        id: 'alevel-eng-m1-rev-001-6',
        stem: 'Who is LEAST likely to be satisfied with the AeroQuiet S4 according to the final verdict?',
        choices: [
          { id: 'A', text: 'A student who studies in libraries and values long battery life' },
          { id: 'B', text: 'A traveler wearing glasses on four-hour flights' },
          {
            id: 'C',
            text: 'A sales representative who frequently makes calls while walking outdoors',
          },
          { id: 'D', text: 'A podcast listener commuting daily on a noisy train' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'สรุปท้ายรีวิวเตือนว่าผู้ที่ต้องคุยโทรศัพท์บ่อย ๆ บนทางเท้าที่มีลมแรงควรลองรุ่นอื่นก่อน เพราะไมโครโฟนรับลมกลางแจ้งได้ไม่ดี',
          distractors: {
            A: 'ผิด — ตรงกับจุดแข็งด้าน ANC และแบตเตอรี่อึด',
            B: 'ผิด — ผู้เขียนยืนยันว่าใส่สบายไม่บีบแว่นบนไฟลต์ 4 ชั่วโมง',
            C: 'ถูกต้อง — กลุ่มที่ต้องคุยโทรศัพท์กลางแจ้งบ่อย ๆ จะติดปัญหาไมค์รับเสียงลม',
            D: 'ผิด — ตรงกับการใช้งานหลักของผู้รีวิวเองที่ได้ผลดีมาก',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ข้อสอบ Product Review มักทดสอบจุดเด่น–ข้อด้อย ความหมายสำนวนในบริบท น้ำเสียงผู้เขียน (Tone) และการอนุมานกลุ่มผู้ใช้งานที่เหมาะหรือไม่เหมาะกับสินค้า',
      distractors: {},
    },
    tips: [
      'ในรีวิวสินค้า ให้แบ่งโครงสร้างในใจทันที: เหตุผลที่ซื้อ → ข้อดี (Pros) → ข้อเสีย (Cons) → คำแนะนำสรุป (Verdict)',
    ],
    tags: ['reading', 'product-review', 'technology'],
    estimatedSeconds: 300,
    source: 'original',
    version: 1,
  },

  // News Report (6 items)
  {
    id: 'alevel-eng-m1-news-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'news-report',
    topic: 'News Report',
    subtopic: 'eng-news',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Coastal Towns Turn Discarded Oyster Shells into Living Flood Barriers',
      kind: 'passage',
      body: `BAYPORT — For decades, tonnes of empty oyster shells collected from seafood restaurants along the southern coast ended up in municipal landfills, adding disposal costs for small business owners. Now, a coalition of marine biologists, local diners, and town engineers is giving those shells a second life as underwater wave breakers.

Under the "Shell-to-Shore" initiative launched eighteen months ago, forty-two participating restaurants separate rinsed oyster shells into ventilated bins collected twice a week by volunteer drivers. Rather than dumping the shells directly into the sea, project coordinators cure them outdoors under sunlight for six months—a crucial step that eliminates land-based bacteria that could harm coastal ecosystems.

Once cured, the shells are packed into biodegradable mesh bags and anchored along shallow mudflats where storm tides have steadily chewed away shoreline roads. Within weeks, free-floating oyster larvae naturally attach themselves to the calcium-rich shells, gradually cementing the bags into self-repairing living reefs.

Early monitoring data released Tuesday by the Bayport Coastal Institute shows promising results. Along a 600-meter pilot stretch, wave height during autumn high tides dropped by an average of 34 percent compared with an unprotected neighboring beach, while shoreline sediment depth increased by nearly five centimeters. Meanwhile, juvenile crabs and small reef fish have returned to crevices between the shell clusters.

Still, researchers caution that shell reefs are not a cure-all. "They work remarkably well in calm bays and estuaries, where concrete seawalls often worsen erosion nearby," said Dr. Ananya Patel, the institute's lead coastal ecologist. "In open-ocean zones exposed to massive storm surges, however, living reefs must be paired with dunes or engineered barriers."

Encouraged by the pilot's low maintenance cost—roughly one-third that of poured concrete walls—three neighboring municipalities have already voted to join the shell collection network next spring.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-news-001-1',
        stem: 'What is the main purpose of this news report?',
        choices: [
          {
            id: 'A',
            text: 'To report on a community program recycling oyster shells to protect coastlines',
          },
          {
            id: 'B',
            text: 'To criticize seafood restaurants for overfishing oysters in Bayport',
          },
          { id: 'C', text: 'To warn tourists to avoid swimming near concrete seawalls' },
          { id: 'D', text: 'To announce a new tax on municipal landfill operators' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ข่าวรายงานโครงการ "Shell-to-Shore" ที่นำเปลือกหอยนางรมเหลือทิ้งจากร้านอาหารมาสร้างแนวปะการังมีชีวิตเพื่อลดแรงคลื่นและป้องกันการกัดเซาะชายฝั่ง',
          distractors: {
            A: 'ถูกต้อง — ครอบคลุมพาดหัวและสาระสำคัญของข่าวทั้งหมด',
            B: 'ผิด — ร้านอาหารในข่าวเป็นผู้ให้ความร่วมมือ ไม่ได้ถูกตำหนิเรื่องการจับสัตว์น้ำเกินขนาด',
            C: 'ผิด — ไม่มีการเตือนนักท่องเที่ยวเรื่องการว่ายน้ำ',
            D: 'ผิด — ไม่มีการกล่าวถึงภาษีฝังกลบขยะใหม่',
          },
        },
      },
      {
        id: 'alevel-eng-m1-news-001-2',
        stem: 'Why are the collected shells left outdoors in sunlight for six months before being placed in the sea?',
        choices: [
          { id: 'A', text: 'To bleach them white so boats can spot the barriers easily' },
          { id: 'B', text: 'To grind them into fine sand for highway construction' },
          { id: 'C', text: 'To remove terrestrial bacteria that might damage marine habitats' },
          { id: 'D', text: 'To wait until winter storms subside before anchoring the bags' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุชัดเจนว่า "a crucial step that eliminates land-based bacteria that could harm coastal ecosystems"',
          distractors: {
            A: 'ผิด — ไม่ได้ตากแดดเพื่อฟอกสีให้เรือมองเห็น',
            B: 'ผิด — ไม่ได้บดเป็นทรายทำถนน',
            C: 'ถูกต้อง — land-based bacteria = terrestrial bacteria ที่อาจเป็นอันตรายต่อระบบนิเวศชายฝั่ง',
            D: 'ผิด — ไม่ใช่เพื่อรอให้พายุฤดูหนาวสงบ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-news-001-3',
        stem: 'How do the shell bags become "self-repairing living reefs"?',
        choices: [
          { id: 'A', text: 'Engineers coat the mesh bags with waterproof cement every autumn.' },
          {
            id: 'B',
            text: 'Juvenile crabs carry stones from deeper waters onto the mudflats.',
          },
          {
            id: 'C',
            text: 'Volunteer divers stitch fresh restaurant shells onto the bags weekly.',
          },
          {
            id: 'D',
            text: 'Young oysters settle on the shells and fuse the clusters together naturally.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 3 อธิบายว่าตัวอ่อนหอยนางรม (oyster larvae) จะมาเกาะบนเปลือกหอยที่อุดมด้วยแคลเซียมแล้วค่อย ๆ เชื่อมประสานถุงเหล่านั้นให้กลายเป็นแนวปะการังมีชีวิต',
          distractors: {
            A: 'ผิด — ไม่ได้ฉาบปูนซีเมนต์ ตรงกันข้ามใช้ถุงตาข่ายย่อยสลายได้',
            B: 'ผิด — ลูกปูเพียงเข้ามาอาศัยในซอก ไม่ได้ขนหินมาสร้างแนว',
            C: 'ผิด — อาสาสมัครขับรถเก็บเปลือกหอยจากร้านอาหาร ไม่ใช่นักประดาน้ำไปเย็บถุง',
            D: 'ถูกต้อง — ตรงกับกระบวนการในย่อหน้า 3 (oyster larvae attach... cementing the bags)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-news-001-4',
        stem: "According to Tuesday's monitoring data, which outcome was observed along the 600-meter pilot site?",
        choices: [
          {
            id: 'A',
            text: 'Average wave height fell by roughly a third during autumn high tides.',
          },
          { id: 'B', text: 'Nearby beaches suffered five centimeters of additional erosion.' },
          { id: 'C', text: 'Local seafood restaurants closed due to higher disposal costs.' },
          {
            id: 'D',
            text: 'Maintenance expenses exceeded those of concrete seawalls by 34 percent.',
          },
        ],
        answer: 'A',
        explanation: {
          summary: 'ย่อหน้า 4 ระบุว่าความสูงคลื่นลดลงเฉลี่ย 34% ซึ่งใกล้เคียงกับหนึ่งในสาม (roughly a third)',
          distractors: {
            A: 'ถูกต้อง — 34 percent = roughly a third',
            B: 'ผิด — ตะกอนชายฝั่ง "เพิ่มขึ้น" (increased) เกือบ 5 เซนติเมตร ไม่ใช่ถูกกัดเซาะเพิ่ม',
            C: 'ผิด — ขัดกับเนื้อข่าวที่โครงการช่วยลดภาระค่ากำจัดขยะ',
            D: 'ผิด — ค่าบำรุงรักษาต่ำกว่ากำแพงคอนกรีต เหลือเพียงราว 1 ใน 3',
          },
        },
      },
      {
        id: 'alevel-eng-m1-news-001-5',
        stem: 'What limitation does Dr. Ananya Patel point out in paragraph 5?',
        choices: [
          { id: 'A', text: 'Biodegradable mesh bags dissolve too quickly in calm estuaries.' },
          {
            id: 'B',
            text: 'Living reefs alone are insufficient for coastlines facing heavy open-ocean surges.',
          },
          {
            id: 'C',
            text: 'Oyster shells cannot attract marine life without chemical fertilizers.',
          },
          {
            id: 'D',
            text: 'Volunteer drivers are unable to collect shells during the spring season.',
          },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Dr. Patel เตือนว่าในเขตทะเลเปิดที่มีคลื่นพายุซัดฝั่งรุนแรง (open-ocean zones exposed to massive storm surges) แนวเปลือกหอยอย่างเดียวไม่พอ ต้องใช้ร่วมกับเนินทรายหรือโครงสร้างวิศวกรรม',
          distractors: {
            A: 'ผิด — แนวเปลือกหอยทำงานได้ดีมากในอ่าวและปากแม่น้ำที่คลื่นสงบ',
            B: 'ถูกต้อง — ตรงกับคำเตือนในย่อหน้า 5',
            C: 'ผิด — ไม่มีการกล่าวถึงปุ๋ยเคมี',
            D: 'ผิด — ไม่ได้กล่าวถึงปัญหาการเก็บเปลือกหอยในฤดูใบไม้ผลิ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-news-001-6',
        stem: 'What does the word "chewed away" in paragraph 3 most nearly mean?',
        choices: [
          { id: 'A', text: 'Gradually eroded' },
          { id: 'B', text: 'Quickly repaired' },
          { id: 'C', text: 'Carefully measured' },
          { id: 'D', text: 'Completely flooded' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บริบท "where storm tides have steadily chewed away shoreline roads" หมายถึงคลื่นพายุค่อย ๆ กัดเซาะถนนเลียบชายฝั่งออกไปทีละน้อย (gradually eroded)',
          distractors: {
            A: 'ถูกต้อง — chew away = กัดกร่อน/กัดเซาะทีละน้อย',
            B: 'ผิด — ความหมายตรงข้าม',
            C: 'ผิด — ไม่เข้าบริบทของ storm tides',
            D: 'ผิด — กัดเซาะต่างจากการท่วมขังเฉย ๆ และคำว่า steadily สื่อถึงการค่อย ๆ กัดกร่อน',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รายงานข่าวมักเรียงโครงสร้างแบบปิรามิดหัวกลับ: สรุปข่าว (Lead) → ขั้นตอนการทำงาน → ผลลัพธ์เชิงตัวเลข → ข้อจำกัดจากผู้เชี่ยวชาญ → แนวโน้มอนาคต',
      distractors: {},
    },
    tips: ['ระวังการแปลงตัวเลขเป็นเศษส่วนภาษาอังกฤษ เช่น 34% ≈ roughly a third และ one-third ≈ 33%'],
    tags: ['reading', 'news-report', 'environment'],
    estimatedSeconds: 300,
    source: 'original',
    version: 1,
  },

  // Visual Reading 1 (3 items)
  {
    id: 'alevel-eng-m1-vis-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Chart: Northgate University Library Visitor Traffic',
      kind: 'chart',
      body: 'The grouped bar chart below compares the average number of students visiting Northgate University Library per three-hour time slot on weekdays (Monday–Friday) and weekends (Saturday–Sunday) during the spring semester.',
      svg: MOCK1_VISUAL_LIBRARY_SVG,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-vis-001-1',
        stem: 'During which time slot does the library experience its highest visitor traffic on both weekdays and weekends?',
        choices: [
          { id: 'A', text: '8–11 AM' },
          { id: 'B', text: '11 AM–2 PM' },
          { id: 'C', text: '2–5 PM' },
          { id: 'D', text: '5–8 PM' },
        ],
        answer: 'C',
        explanation: {
          summary: 'ช่วง 2–5 PM มีผู้ใช้บริการสูงสุดทั้งวันธรรมดา (280 คน) และวันหยุดสุดสัปดาห์ (210 คน)',
          distractors: {
            A: 'ผิด — ช่วงเช้ามีคนน้อยที่สุด (120 / 50)',
            B: 'ผิด — เป็นอันดับสอง (240 / 140)',
            C: 'ถูกต้อง — สูงสุดทั้งสองกลุ่มที่ 280 และ 210 คน',
            D: 'ผิด — ลดลงเหลือ 160 และ 90 คน',
          },
        },
      },
      {
        id: 'alevel-eng-m1-vis-001-2',
        stem: 'In which time slot is the numerical gap between weekday and weekend visitors the LARGEST?',
        choices: [
          { id: 'A', text: '8–11 AM' },
          { id: 'B', text: '11 AM–2 PM' },
          { id: 'C', text: '2–5 PM' },
          { id: 'D', text: '5–8 PM' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'คำนวณส่วนต่างแต่ละช่วงเวลา: 8–11 AM = 120 − 50 = 70; 11 AM–2 PM = 240 − 140 = 100; 2–5 PM = 280 − 210 = 70; 5–8 PM = 160 − 90 = 70 ดังนั้นช่วง 11 AM–2 PM ต่างกันมากที่สุด (100 คน)',
          distractors: {
            A: 'ผิด — ต่างกัน 70 คน (120 − 50)',
            B: 'ถูกต้อง — ต่างกัน 100 คน (240 − 140) มากที่สุด',
            C: 'ผิด — ต่างกัน 70 คน (280 − 210)',
            D: 'ผิด — ต่างกัน 70 คน (160 − 90)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-vis-001-3',
        stem: 'Based on the chart and footnote, which statement is TRUE?',
        choices: [
          {
            id: 'A',
            text: 'Weekday evening visitors outnumber weekday midday visitors.',
          },
          {
            id: 'B',
            text: 'More students visit on weekend afternoons (2–5 PM) than on weekday mornings (11 AM–2 PM).',
          },
          { id: 'C', text: 'The library remains open until 10:00 PM every day of the week.' },
          {
            id: 'D',
            text: 'Weekend morning traffic (8–11 AM) is less than half of weekday morning traffic.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ช่วง 8–11 AM วันหยุดมี 50 คน ส่วนวันธรรมดามี 120 คน ซึ่งครึ่งหนึ่งของ 120 คือ 60 ดังนั้น 50 น้อยกว่าครึ่งหนึ่งอย่างชัดเจน',
          distractors: {
            A: 'ผิด — เย็นวันธรรมดา (160) น้อยกว่ากลางวันวันธรรมดา (240)',
            B: 'ผิด — บ่ายวันหยุด (210) น้อยกว่าช่วง 11 AM–2 PM วันธรรมดา (240)',
            C: 'ผิด — หมายเหตุระบุว่าเสาร์–อาทิตย์ปิด 8:00 PM ไม่ใช่ 10:00 PM',
            D: 'ถูกต้อง — 50 < 60 (ครึ่งหนึ่งของ 120)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'การอ่านกราฟแท่งแบบกลุ่มต้องเช็กทั้งความสูงแต่ละแท่ง ผลต่างระหว่างแท่ง และหมายเหตุ (Note) ใต้กราฟเสมอ',
      distractors: {},
    },
    tips: ['อย่ามองข้ามบรรทัด Note ใต้กราฟหรือตาราง เพราะข้อสอบ A-Level มักออกตัวลวงจากหมายเหตุ'],
    tags: ['reading', 'visual-reading', 'bar-chart'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },

  // Visual Reading 2 (3 items)
  {
    id: 'alevel-eng-m1-vis-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Table: Coastal Rail Network Tourist Pass Comparison',
      kind: 'table',
      body: 'The comparison table below summarizes the validity, pricing, express-train eligibility, and seat reservation benefits for four tourist passes offered by the Coastal Rail Network.',
      svg: MOCK1_VISUAL_RAILPASS_SVG,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-vis-002-1',
        stem: 'A tourist wants to take express trains on four non-consecutive days spread across two weeks. Which pass best suits this itinerary?',
        choices: [
          { id: 'A', text: 'Day Hopper' },
          { id: 'B', text: 'Weekend Flex' },
          { id: 'C', text: 'Explorer 5' },
          { id: 'D', text: 'Grand Coastal' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'นักท่องเที่ยวต้องการเดินทาง 4 วันแบบไม่ต่อเนื่องกันภายใน 2 สัปดาห์ (14 วัน) และขึ้นรถไฟด่วนได้ ซึ่งตรงกับ Explorer 5 (Any 5 in 14 days + Express Trains Included)',
          distractors: {
            A: 'ผิด — ใช้ได้วันเดียวและไม่รวมรถไฟด่วน',
            B: 'ผิด — ใช้ได้แค่ 3 วันติดกัน (consecutive days)',
            C: 'ถูกต้อง — เลือกใช้ 5 วันใดก็ได้ภายใน 14 วันและรวมรถไฟด่วน',
            D: 'ผิด — ใช้ได้เพียง 7 วันติดกัน ไม่ครอบคลุมช่วง 2 สัปดาห์',
          },
        },
      },
      {
        id: 'alevel-eng-m1-vis-002-2',
        stem: 'How much would an adult traveler pay in total if they buy the Weekend Flex pass and make FOUR seat reservations during their trip?',
        choices: [
          { id: 'A', text: '$58' },
          { id: 'B', text: '$63' },
          { id: 'C', text: '$68' },
          { id: 'D', text: '$78' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Weekend Flex ราคา $58 รวมสิทธิ์จองที่นั่งฟรี 2 ครั้ง ครั้งต่อไปคิด $5 ต่อครั้ง ดังนั้นจอง 4 ครั้งต้องจ่ายเพิ่ม 2 × $5 = $10 รวมเป็น $58 + $10 = $68',
          distractors: {
            A: 'ผิด — ลืมบวกค่าจองที่นั่งเพิ่ม 2 ครั้ง',
            B: 'ผิด — บวกค่าจองเพิ่มเพียง 1 ครั้ง ($5)',
            C: 'ถูกต้อง — $58 + (4 − 2) × $5 = $68',
            D: 'ผิด — คิดค่าจองทั้งหมด 4 ครั้งโดยไม่หักสิทธิ์ฟรี 2 ครั้งแรก',
          },
        },
      },
      {
        id: 'alevel-eng-m1-vis-002-3',
        stem: 'According to the table and footnotes, which statement is NOT true?',
        choices: [
          {
            id: 'A',
            text: 'All four pass tiers cover local commuter trains and city buses within Zone A.',
          },
          {
            id: 'B',
            text: 'Grand Coastal is the only tier that includes ferry access and unlimited free reservations.',
          },
          {
            id: 'C',
            text: 'A 20-year-old university student with valid ID can get 15% off the Day Hopper pass.',
          },
          { id: 'D', text: 'Day Hopper holders cannot book reserved seats.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หมายเหตุข้อแรกระบุว่า "Students aged 12–25 with valid ID receive 15% off all tiers except Day Hopper." ดังนั้น Day Hopper ไม่ได้ส่วนลดนักเรียน 15%',
          distractors: {
            A: 'เป็นความจริง — ตรงตามหมายเหตุบรรทัดที่สอง',
            B: 'เป็นความจริง — Grand Coastal เป็นแพ็กเกจเดียวที่มี + Ferry และ Unlimited free',
            C: 'ถูกต้อง (เป็นข้อความที่เป็นเท็จ) — หมายเหตุยกเว้น Day Hopper ชัดเจน',
            D: 'เป็นความจริง — ช่อง Seat Reservations ของ Day Hopper ระบุ Not available',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ตารางเปรียบเทียบมักออกโจทย์ 3 แนวหลัก: เลือกแพ็กเกจให้เหมาะกับเงื่อนไข, คำนวณค่าใช้จ่ายรวมเงื่อนไขย่อย, และเช็กข้อยกเว้นใน Footnote',
      distractors: {},
    },
    tips: ['ระวังคำว่า consecutive (ต่อเนื่องกัน) vs non-consecutive และคำว่า except ในหมายเหตุ'],
    tags: ['reading', 'visual-reading', 'table'],
    estimatedSeconds: 200,
    source: 'original',
    version: 1,
  },
];
