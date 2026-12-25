import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Reading: News Report (eng-news)
 * 3 passage-groups × 5 subQuestions = 15 blueprint items
 */
export const practiceNewsReport: Question[] = [
  {
    id: 'alevel-eng-p-news-001',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'news-report',
    topic: 'News Report',
    subtopic: 'eng-news',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Regional Library Launches "Tool & Kitchen Gear" Lending Counter',
      kind: 'passage',
      body: `RIVERDALE — Residents who need an electric drill for a single afternoon shelf project or a dehydrator for seasonal mangoes no longer have to buy appliances that gather dust in closets. On Monday, Riverdale Public Library opened its first "Library of Things," allowing cardholders to borrow over 120 household tools, sewing machines, and specialty kitchen gadgets free of charge.

Funded by a $18,000 municipal waste-reduction grant and donations from neighborhood hardware shops, the collection focuses on items people rarely use more than twice a year. Cardholders aged eighteen and older may check out up to two items at a time for seven days, with a modest late fee of $2 per day to encourage prompt returns.

Before lending any power tool, library technicians inspect cords and blades and include a laminated safety card inside each carrying case. "We noticed that young renters in small apartments simply lack both the budget and the storage space to own a full toolbox," said head librarian Marcus Vance. "Sharing high-quality tools saves families money and keeps cheap, short-lived gadgets out of the landfill."

Within forty-eight hours of the launch, more than ninety items had already been checked out, with cordless drills, carpet steamers, and label makers topping the waitlist. Library officials plan to expand the catalog with camping lanterns and bicycle repair stands this autumn.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-news-001-1',
        stem: 'What is the main news reported in this article?',
        choices: [
          {
            id: 'A',
            text: 'Riverdale Public Library is replacing printed books with hardware tools.',
          },
          {
            id: 'B',
            text: 'Apartment landlords have banned tenants from owning cordless drills.',
          },
          {
            id: 'C',
            text: 'Local hardware stores are protesting municipal waste-reduction grants.',
          },
          {
            id: 'D',
            text: 'A public library has started lending household tools and kitchen appliances for free.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ข่าวรายงานการเปิด "Library of Things" ของห้องสมุดประชาชน Riverdale ที่ให้สมาชิกยืมเครื่องมือช่างและอุปกรณ์ครัวกว่า 120 รายการฟรี',
          distractors: {
            A: 'ผิด — ไม่ได้แทนที่หนังสือ แต่เปิดเคาน์เตอร์ให้ยืมสิ่งของเพิ่มเติม',
            B: 'ผิด — ไม่มีการแบนสว่านไร้สายจากเจ้าของอพาร์ตเมนต์',
            C: 'ผิด — ร้านฮาร์ดแวร์ในชุมชนเป็นผู้ร่วมบริจาค ไม่ได้ประท้วง',
            D: 'ถูกต้อง — สรุปประเด็นหลักของข่าวตรงตามพาดหัวและย่อหน้า 1',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-001-2',
        stem: 'How is the "Library of Things" financed and stocked?',
        choices: [
          {
            id: 'A',
            text: 'Through a municipal waste-reduction grant and donations from local hardware shops',
          },
          {
            id: 'B',
            text: 'Through a $50 annual membership surcharge on all cardholders',
          },
          { id: 'C', text: 'By selling late-fee vouchers to apartment management companies' },
          { id: 'D', text: 'By renting camping lanterns to tourists during summer' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุชัดว่าได้รับเงินสนับสนุนจากทุนลดขยะของเทศบาล $18,000 และการบริจาคจากร้านฮาร์ดแวร์ในย่านนั้น',
          distractors: {
            A: 'ถูกต้อง — ตรงตามประโยคแรกของย่อหน้า 2',
            B: 'ผิด — ให้สมาชิกยืมฟรี ไม่มีค่าธรรมเนียมสมาชิกรายปี $50',
            C: 'ผิด — ค่าปรับคืนช้า $2/วันมีไว้กระตุ้นให้คืนตรงเวลา ไม่ใช่แหล่งทุนก่อตั้ง',
            D: 'ผิด — ตะเกียงแคมปิ้งเป็นแผนขยายในฤดูใบไม้ร่วง',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-001-3',
        stem: 'Which borrowing rule applies to the new lending counter?',
        choices: [
          { id: 'A', text: 'Borrowers must pay $2 per day starting from the day of checkout.' },
          { id: 'B', text: 'Cardholders 18 or older may borrow up to two items for one week.' },
          { id: 'C', text: 'High school students under 16 can borrow power tools unsupervised.' },
          { id: 'D', text: 'Items may be kept for up to thirty days with no late fees.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่าสมาชิกอายุ 18 ปีขึ้นไปยืมได้สูงสุด 2 ชิ้นต่อครั้ง นาน 7 วัน (one week) และปรับ $2 ต่อวันเมื่อคืนช้า',
          distractors: {
            A: 'ผิด — $2/วันคือค่าปรับคืนช้า (late fee) ไม่ใช่ค่าเช่ารายวันตั้งแต่วันแรก',
            B: 'ถูกต้อง — ตรงตามเงื่อนไขย่อหน้า 2 ทุกประการ',
            C: 'ผิด — ต้องอายุ 18 ปีขึ้นไป',
            D: 'ผิด — ยืมได้ 7 วันและมีค่าปรับคืนช้า',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-001-4',
        stem: 'What safety step do library technicians take before lending power tools?',
        choices: [
          {
            id: 'A',
            text: 'They check cords and blades and pack a laminated safety card inside each case.',
          },
          {
            id: 'B',
            text: "They visit the borrower's apartment to install shelves personally.",
          },
          { id: 'C', text: 'They require borrowers to pass a two-hour electrical wiring exam.' },
          { id: 'D', text: 'They remove batteries from cordless drills until return day.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่าช่างของห้องสมุดตรวจสายไฟและใบมีด พร้อมใส่การ์ดความปลอดภัยเคลือบพลาสติกไว้ในกล่องทุกใบ',
          distractors: {
            A: 'ถูกต้อง — ตรงกับประโยคแรกของย่อหน้า 3',
            B: 'ผิด — ไม่ได้ไปติดตั้งให้ถึงบ้าน',
            C: 'ผิด — ไม่มีการสอบเดินสายไฟ',
            D: 'ผิด — ไม่ได้ถอดแบตเตอรี่ออก',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-001-5',
        stem: 'What does the early checkout rate in paragraph 4 suggest about the program?',
        choices: [
          { id: 'A', text: 'Residents were hesitant to try borrowing tools from a library.' },
          {
            id: 'B',
            text: 'Only kitchen appliances attracted interest from cardholders.',
          },
          {
            id: 'C',
            text: 'Demand was immediately strong, with over three-quarters of items borrowed in two days.',
          },
          { id: 'D', text: 'The library plans to close the counter before autumn.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'มีของกว่า 120 ชิ้น และภายใน 48 ชั่วโมง (2 วัน) ถูกยืมไปแล้วกว่า 90 ชิ้น (90/120 = 75% หรือ three-quarters) แสดงถึงความนิยมอย่างสูงทันทีที่เปิดตัว',
          distractors: {
            A: 'ผิด — ตรงข้าม มีคนยืมอย่างคึกคักมาก',
            B: 'ผิด — สินค้ายอดนิยมอันดับต้น ๆ คือสว่านไร้สาย เครื่องทำความสะอาดพรม และเครื่องพิมพ์ฉลาก',
            C: 'ถูกต้อง — มากกว่า 90 จาก 120 ชิ้นภายใน 48 ชั่วโมง และมีคิวจองรอ',
            D: 'ผิด — ตรงข้าม มีแผนขยายเพิ่มในฤดูใบไม้ร่วง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รายงานข่าวชุมชนนี้เน้นการสแกนตัวเลข (120 items, $18,000, 18+, 7 days, 90 items in 48 hours) และการตีความความสำเร็จของโครงการ',
      distractors: {},
    },
    tips: ['ระวังคำถามเทียบสัดส่วนจากตัวเลขสองย่อหน้า เช่น 90 จาก 120 ชิ้น = 3/4 (three-quarters)'],
    tags: ['reading', 'news-report', 'community'],
    estimatedSeconds: 220,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-news-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'news-report',
    topic: 'News Report',
    subtopic: 'eng-news',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Night-Train Revival Draws Record Young Travelers Across Northern Corridors',
      kind: 'passage',
      body: `COPENHAGEN — After nearly two decades of steady decline in the face of budget airlines, overnight sleeper trains are staging an unexpected comeback across northern Europe—and railway operators say travelers under thirty are driving much of the surge.

According to annual ridership figures published Wednesday by EuroRail Alliance, bookings on cross-border sleeper routes rose 41 percent last year, with passengers aged 18 to 29 accounting for almost half of all couchette tickets sold. Industry analysts point to two converging trends: growing concern over aviation carbon emissions and the rising hidden costs of airport transfers, baggage surcharges, and early-morning hotel stays.

"When you board a sleeper at ten in the evening and wake up in the center of another capital at eight, you save both a hotel night and half a workday," explained Sofia Lindholm, a twenty-four-year-old architecture student traveling from Stockholm to Hamburg. Recent upgrades have also helped shed the mode's outdated image; newly commissioned coaches feature private mini-cabins with soundproof sliding doors, reading lamps, and reliable USB-C charging ports.

Still, rail executives acknowledge stubborn bottlenecks. Unlike commercial jets that can cross borders seamlessly, international sleeper trains must comply with different electrical voltages, signaling systems, and track regulations in every country they pass through. Building new sleeper carriages also takes up to four years due to specialized factory backlogs.

Even so, three national rail agencies announced Thursday that they will jointly order sixty additional multi-voltage sleeper coaches—a move transport ministries hope will double overnight capacity by 2030.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-news-002-1',
        stem: 'Which demographic group is highlighted as a major force behind the return of sleeper trains?',
        choices: [
          { id: 'A', text: 'Retired tourists traveling in luxury dining cars' },
          { id: 'B', text: 'Young travelers aged between 18 and 29' },
          { id: 'C', text: 'Commercial airline pilots commuting between hubs' },
          { id: 'D', text: 'Families with children under six years old' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 1–2 ระบุว่าผู้เดินทางอายุน้อยกว่า 30 ปี (โดยเฉพาะช่วง 18–29 ปี) คิดเป็นเกือบครึ่งหนึ่งของตั๋วตู้นอนที่ขายได้',
          distractors: {
            A: 'ผิด — ไม่ได้กล่าวถึงนักท่องเที่ยวเกษียณ',
            B: 'ถูกต้อง — ตรงกับย่อหน้า 1 และ 2 (under thirty / aged 18 to 29)',
            C: 'ผิด — ไม่ได้กล่าวถึงนักบินพาณิชย์',
            D: 'ผิด — ไม่ได้กล่าวถึงครอบครัวเด็กเล็ก',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-002-2',
        stem: 'According to paragraph 2, what TWO factors explain the growing popularity of overnight trains?',
        choices: [
          { id: 'A', text: 'Faster speeds than airplanes and free gourmet dinners' },
          {
            id: 'B',
            text: 'Identical railway signaling systems across every European country',
          },
          { id: 'C', text: 'Government bans on all budget airlines across northern Europe' },
          {
            id: 'D',
            text: 'Climate awareness about flying and extra hidden costs linked to air travel',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุปัจจัย 2 ข้อคือความกังวลเรื่องการปล่อยคาร์บอนจากการบิน และค่าใช้จ่ายแฝงที่เพิ่มขึ้นของการเดินทางไปสนามบิน ค่าน้ำหนักกระเป๋า และค่าโรงแรม',
          distractors: {
            A: 'ผิด — รถไฟนอนไม่ได้เร็วกว่าเครื่องบินและไม่ได้พูดถึงอาหารฟรี',
            B: 'ผิด — ย่อหน้า 4 ระบุตรงกันข้ามว่าแต่ละประเทศมีระบบสัญญาณและแรงดันไฟฟ้าต่างกัน',
            C: 'ผิด — ไม่มีการแบนสายการบินต้นทุนต่ำ',
            D: 'ถูกต้อง — ตรงกับ "two converging trends" ในย่อหน้า 2',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-002-3',
        stem: 'What practical advantage does Sofia Lindholm mention in paragraph 3?',
        choices: [
          {
            id: 'A',
            text: 'Every carriage includes a full architectural design studio.',
          },
          { id: 'B', text: 'Sleeper tickets are completely free for architecture students.' },
          { id: 'C', text: 'Trains can change routes mid-journey whenever passengers request.' },
          {
            id: 'D',
            text: 'Passengers avoid paying for a hotel night and arrive downtown ready for the day.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Sofia อธิบายว่าการขึ้นรถไฟตอน 4 ทุ่มและตื่นใจกลางเมืองหลวงอีกแห่งตอน 8 โมงเช้าช่วยประหยัดทั้งค่าโรงแรม 1 คืนและเวลาทำงานครึ่งวัน',
          distractors: {
            A: 'ผิด — ไม่ได้มีสตูดิโอออกแบบบนรถไฟ',
            B: 'ผิด — ไม่ได้บอกว่านักศึกษาสถาปัตย์ขึ้นฟรี',
            C: 'ผิด — ไม่มีการเปลี่ยนเส้นทางกลางคัน',
            D: 'ถูกต้อง — ตรงกับคำสัมภาษณ์ของ Sofia ในย่อหน้า 3',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-002-4',
        stem: 'Why is expanding international sleeper-train service technically challenging?',
        choices: [
          { id: 'A', text: 'Young travelers refuse to share compartments with USB-C ports.' },
          {
            id: 'B',
            text: 'Countries use different electrical and signaling standards, and new coaches face long production waits.',
          },
          {
            id: 'C',
            text: 'Most northern European capitals no longer have central train stations.',
          },
          {
            id: 'D',
            text: 'Overnight trains are prohibited from crossing national borders after midnight.',
          },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 4 ชี้ 2 อุปสรรคหลักคือมาตรฐานแรงดันไฟฟ้า/สัญญาณ/รางที่ต่างกันในแต่ละประเทศ และคิวโรงงานผลิตรถไฟนอนใหม่ที่ใช้เวลานานถึง 4 ปี',
          distractors: {
            A: 'ผิด — USB-C และห้องแคปซูลส่วนตัวเป็นจุดขายที่ช่วยปรับภาพลักษณ์ให้ดีขึ้น',
            B: 'ถูกต้อง — ตรงกับย่อหน้า 4 ครบทั้งสองประเด็น',
            C: 'ผิด — ย่อหน้า 3 ระบุชัดว่าตื่นขึ้นกลางเมืองหลวง (in the center of another capital)',
            D: 'ผิด — ไม่ได้ห้ามข้ามแดนหลังเที่ยงคืน',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-002-5',
        stem: 'What does the word "bottlenecks" in paragraph 4 most closely mean?',
        choices: [
          { id: 'A', text: 'Scenic mountain tunnels' },
          { id: 'B', text: 'Promotional ticket discounts' },
          { id: 'C', text: 'Obstacles that slow down expansion' },
          { id: 'D', text: 'Glass refreshment containers' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'บริบท "Still, rail executives acknowledge stubborn bottlenecks" ตามด้วยการอธิบายข้อจำกัดเรื่องมาตรฐานต่างประเทศและคิวผลิตยาว 4 ปี ดังนั้น bottlenecks หมายถึงคอขวดหรืออุปสรรคที่ชะลอการขยายตัว',
          distractors: {
            A: 'ผิด — ไม่ได้หมายถึงอุโมงค์ภูเขา',
            B: 'ผิด — ไม่เกี่ยวกับส่วนลดตั๋ว',
            C: 'ถูกต้อง — bottleneck = คอขวด/อุปสรรคที่จำกัดความเร็วในการเติบโต',
            D: 'ผิด — ไม่ได้แปลตรงตัวว่าคอขวดแก้ว',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รายงานข่าวคมนาคมนี้มีโครงสร้างครบแบบข่าวเศรษฐกิจ–สังคม: สถิติการเติบโต → ปัจจัยขับเคลื่อน → เสียงผู้ใช้งานจริง → อุปสรรคเชิงโครงสร้าง → แผนลงทุนอนาคต',
      distractors: {},
    },
    tips: ['คำว่า "Still," หรือ "However," ต้นย่อหน้าข่าวคือสัญญาณเปลี่ยนเข้าสู่ประเด็นข้อจำกัดหรือความท้าทายทันที'],
    tags: ['reading', 'news-report', 'transport'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-news-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'news-report',
    topic: 'News Report',
    subtopic: 'eng-news',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Botanists Verify Century-Old Mountain Seed Vault Germinated After Wildfire',
      kind: 'passage',
      body: `VALENCIA — Eighteen months after a fast-moving wildfire scorched 2,400 hectares of Mediterranean pine woodland in the Sierra Alta reserve, ecologists surveying the blackened slopes have documented an unexpected botanical rebound: more than three hundred seedlings of a rare mountain thyme once feared locally extinct have sprouted across the ash.

Initial field reports indicate that the plants did not blow in from neighboring valleys. Instead, genetic analysis conducted by the Valencia Plant Conservation Lab confirmed that the seedlings emerged from dormant seeds buried two to five centimeters beneath the soil—some estimated by radiocarbon dating of surrounding charcoal layers to have lain waiting for nearly eighty years.

"Many fire-adapted Mediterranean shrubs actually require heat pulses or chemical compounds found in wood smoke to break dormancy," explained Dr. Elena Morales, the study's senior botanist. "Without occasional low-intensity fires, dense pine canopies shade out the forest floor and lock these species inside the underground seed bank."

Yet researchers warn against misinterpreting the discovery as good news about megafires. While moderate blazes triggered germination along cooler north-facing ridges, the hottest core of the fire—where soil temperatures exceeded 180 degrees Celsius—sterilized the seed bank completely, leaving barren slopes vulnerable to winter mudslides.

In response, forestry authorities say they will incorporate the findings into a revised management plan combining controlled winter brush-clearing with targeted seed collection, ensuring rare alpine flora can survive both prolonged shade and increasingly severe summer heatwaves.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-news-003-1',
        stem: 'How did scientists determine where the newly sprouted mountain thyme seedlings came from?',
        choices: [
          {
            id: 'A',
            text: 'Genetic testing showed they grew from long-dormant seeds buried in the soil.',
          },
          {
            id: 'B',
            text: 'They tracked wind currents carrying fresh seeds from coastal farms.',
          },
          { id: 'C', text: 'Park rangers admitted to scattering thyme seeds from helicopters.' },
          {
            id: 'D',
            text: 'Tourists reported seeing mature thyme bushes survive the flames intact.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่าการวิเคราะห์ทางพันธุกรรมยืนยันว่าต้นกล้างอกมาจากเมล็ดพักตัวที่ฝังอยู่ใต้ดินลึก 2–5 ซม. (บางเมล็ดอยู่นานเกือบ 80 ปี) ไม่ใช่ถูกลมพัดมาจากหุบเขาอื่น',
          distractors: {
            A: 'ถูกต้อง — ตรงตามผลวิเคราะห์ทางพันธุกรรมในย่อหน้า 2',
            B: 'ผิด — ย่อหน้า 2 ปฏิเสธชัดว่าไม่ได้พัดมาจากหุบเขาข้างเคียง',
            C: 'ผิด — ไม่มีการโปรยเมล็ดจากเฮลิคอปเตอร์',
            D: 'ผิด — ต้นเดิมถูกไฟไหม้จนคิดว่าสูญพันธุ์ไปแล้วในพื้นที่นี้',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-003-2',
        stem: 'According to Dr. Elena Morales, what kept the rare thyme from sprouting before the fire?',
        choices: [
          { id: 'A', text: 'Winter mudslides washed away all the soil on north-facing ridges.' },
          {
            id: 'B',
            text: 'Local hikers harvested all the seedlings during summer.',
          },
          {
            id: 'C',
            text: 'Thick pine canopies blocked sunlight and the seeds lacked heat or smoke triggers.',
          },
          { id: 'D', text: 'Soil temperatures remained permanently above 180 degrees Celsius.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 3 อธิบายว่าไม้พุ่มเมดิเตอร์เรเนียนหลายชนิดต้องอาศัยความร้อนหรือสารเคมีในควันไฟในการกระตุ้นให้งอก และเมื่อไม่มีไฟอ่อน ๆ เรือนยอดสนที่หนาทึบก็บดบังแสงจนกักเมล็ดไว้ใต้ดิน',
          distractors: {
            A: 'ผิด — ดินถล่มฤดูหนาวเป็นความเสี่ยงหลังไฟป่าที่รุนแรงเกินไปในย่อหน้า 4',
            B: 'ผิด — ไม่มีการกล่าวถึงนักเดินป่าเก็บต้นกล้า',
            C: 'ถูกต้อง — ครบทั้งสองเหตุผลในคำสัมภาษณ์ของ Dr. Morales',
            D: 'ผิด — อุณหภูมิ 180°C เกิดเฉพาะใจกลางไฟป่าที่รุนแรงที่สุด',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-003-3',
        stem: 'Why do researchers caution against viewing the discovery as positive news about megafires?',
        choices: [
          {
            id: 'A',
            text: 'Because megafires never produce the wood smoke needed by shrubs',
          },
          {
            id: 'B',
            text: 'Because mountain thyme is an invasive weed that kills native pine trees',
          },
          { id: 'C', text: 'Because radiocarbon dating proved the seeds were only two years old' },
          {
            id: 'D',
            text: "Because extreme heat at the fire's core killed buried seeds and left soil prone to mudslides",
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 4 เตือนว่าไฟป่าระดับอ่อนถึงปานกลางช่วยกระตุ้นการงอกได้จริง แต่ใจกลางไฟป่าที่ร้อนจัดเกิน 180°C กลับทำลายคลังเมล็ดพันธุ์จนหมดสิ้น (sterilized the seed bank) และทำให้ลาดเขาเสี่ยงดินถล่ม',
          distractors: {
            A: 'ผิด — ปัญหาของ megafire คือความร้อนที่สูงเกินไปจนฆ่าเมล็ด ไม่ใช่ขาดควัน',
            B: 'ผิด — ไทม์ภูเขาเป็นพืชหายากประจำถิ่น ไม่ใช่วัชพืชรุกราน',
            C: 'ผิด — อายุเกือบ 80 ปี ไม่ใช่ 2 ปี',
            D: 'ถูกต้อง — ตรงตามคำเตือนในย่อหน้า 4',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-003-4',
        stem: 'What does the word "sterilized" in paragraph 4 mean in this context?',
        choices: [
          { id: 'A', text: 'Destroyed all living capacity so nothing could sprout' },
          { id: 'B', text: 'Cleaned for medical surgery' },
          { id: 'C', text: 'Enriched with ash nutrients for faster growth' },
          { id: 'D', text: 'Protected from winter rainfall' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บริบท "sterilized the seed bank completely, leaving barren slopes" หมายถึงความร้อนจัดฆ่าเมล็ดพันธุ์จนหมดความสามารถในการงอก เหลือแต่ลาดเขาว่างเปล่าแห้งแล้ง',
          distractors: {
            A: 'ถูกต้อง — ทำลายความมีชีวิตของเมล็ดพันธุ์จนไม่สามารถงอกได้ (รับกับคำว่า barren slopes)',
            B: 'ผิด — เป็นความหมายทางการแพทย์ ไม่ตรงบริบทนิเวศวิทยา',
            C: 'ผิด — ความหมายตรงข้าม',
            D: 'ผิด — ตรงข้าม ลาดเขาว่างเปล่ากลับเสี่ยงดินถล่มจากฝนฤดูหนาวมากขึ้น',
          },
        },
      },
      {
        id: 'alevel-eng-p-news-003-5',
        stem: 'What action do forestry officials plan to take based on the study?',
        choices: [
          {
            id: 'A',
            text: 'Stop all fire prevention and allow summer wildfires to burn unchecked',
          },
          { id: 'B', text: 'Pair controlled winter brush-clearing with targeted seed collection' },
          { id: 'C', text: 'Replace all Mediterranean pines with faster-growing tropical trees' },
          { id: 'D', text: 'Close the Sierra Alta reserve to conservation scientists permanently' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายระบุแผนปรับปรุงการจัดการป่าไม้โดยผสมผสานการถางพุ่มไม้ควบคุมในฤดูหนาว (controlled winter brush-clearing) กับการเก็บเมล็ดพันธุ์แบบเจาะจง',
          distractors: {
            A: 'ผิด — ไม่ได้ปล่อยไฟป่าฤดูร้อนไหม้ตามยถากรรม',
            B: 'ถูกต้อง — ตรงตามย่อหน้าสุดท้ายทุกคำ',
            C: 'ผิด — ไม่มีการเปลี่ยนเป็นไม้เขตร้อน',
            D: 'ผิด — หน่วยงานป่าไม้นำงานวิจัยของนักวิทยาศาสตร์มาประยุกต์ใช้จริง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'รายงานข่าววิทยาศาสตร์ระดับยากนี้ทดสอบการแยกข้อเท็จจริงเชิงเงื่อนไข (ไฟป่าอ่อน vs ไฟป่ารุนแรง) และการตีความคำศัพท์ในบริบทเฉพาะทาง (dormancy, sterilized)',
      distractors: {},
    },
    tips: [
      'เมื่อเจอคำศัพท์ที่คุ้นในความหมายอื่น (เช่น sterilized = ฆ่าเชื้อ) ให้เช็กบริบทรอบข้าง (barren slopes) เพื่อแปลให้ตรงบริบทบทความ',
    ],
    tags: ['reading', 'news-report', 'ecology'],
    estimatedSeconds: 260,
    source: 'original',
    version: 1,
  },
];
