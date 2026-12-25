import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Reading: General Article (eng-article)
 * 3 passage-groups × 5 subQuestions = 15 blueprint items
 */
export const practiceGeneralArticle: Question[] = [
  {
    id: 'alevel-eng-p-art-001',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Why Night Skies Matter for Pollinators',
      kind: 'passage',
      body: `While honeybees and butterflies attract most public attention during daylight hours, nocturnal pollinators such as hawkmoths and night-foraging beetles play an equally vital role in wildflower reproduction. Unlike daytime bees, which tend to focus on clusters of a few flower species at a time, moths often travel longer distances between scattered meadows, transporting pollen across isolated plant populations and keeping regional gene pools healthy.

Recent field trials across northern meadows revealed how fragile this night shift can be. Researchers set up identical wildflower plots—half left in natural darkness and half illuminated by standard white LED streetlamps—and tracked insect visits with infrared cameras. Over two summers, lit plots experienced nearly sixty percent fewer nighttime pollinator visits than dark control plots. Worse still, the disruption did not end at sunrise: because fewer flowers were pollinated overnight, those same meadows produced noticeably fewer seeds by autumn, reducing nectar and food availability even for daytime insects the following spring.

Fortunately, protecting the night shift does not require plunging towns into unsafe darkness. Ecologists and lighting engineers have tested practical compromises that preserve human visibility while sparing wildlife. Shielding outdoor fixtures so beams point strictly downward prevents glare from spilling into roadside hedges, while switching from blue-rich white LEDs to warmer amber wavelengths dramatically reduces the blinding effect on moth eyes. In two pilot villages that installed motion-dimming pathway lights, electricity bills fell by nearly a third and nocturnal insect activity rebounded within a single growing season.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-art-001-1',
        stem: 'According to paragraph 1, what distinct ecological advantage do moths offer compared with honeybees?',
        choices: [
          { id: 'A', text: 'They pollinate crops exclusively inside indoor greenhouses.' },
          {
            id: 'B',
            text: 'They remain active only under bright white LED streetlamps.',
          },
          { id: 'C', text: 'They produce twice as much honey during cool summer nights.' },
          {
            id: 'D',
            text: 'They carry pollen over wider distances, connecting isolated wildflower patches.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 1 อธิบายว่าผีเสื้อกลางคืนมักเดินทางไกลกว่าระหว่างทุ่งหญ้าที่กระจายห่างกัน จึงช่วยขนถ่ายละอองเรณูเชื่อมประชากรพืชที่แยกขาดจากกันและรักษาความหลากหลายทางพันธุกรรม',
          distractors: {
            A: 'ผิด — ไม่ได้กล่าวถึงเรือนกระจกในร่ม',
            B: 'ผิด — แสงไฟ LED สีขาวกลับรบกวนผีเสื้อกลางคืนอย่างหนัก',
            C: 'ผิด — ผีเสื้อกลางคืนไม่ได้ผลิตน้ำผึ้ง',
            D: 'ถูกต้อง — ตรงกับประโยคที่สองของย่อหน้า 1',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-001-2',
        stem: 'What was the main finding of the two-summer meadow field trials?',
        choices: [
          {
            id: 'A',
            text: 'Daytime bees completely compensated for the missing nocturnal insects.',
          },
          {
            id: 'B',
            text: 'Infrared cameras frightened away daytime butterflies from dark plots.',
          },
          { id: 'C', text: 'Lit meadows produced sixty percent more wildflower seeds by autumn.' },
          {
            id: 'D',
            text: 'Artificial night lighting sharply reduced nocturnal pollinator visits and later seed yields.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่าแปลงที่มีไฟส่องมีแมลงกลางคืนมาเยือนลดลงเกือบ 60% และส่งผลให้ติดเมล็ดลดลงในฤดูใบไม้ร่วง',
          distractors: {
            A: 'ผิด — ตรงกันข้าม ผลกระทบยังลุกลามไปลดอาหารของแมลงกลางวันในฤดูใบไม้ผลิถัดไป',
            B: 'ผิด — กล้องอินฟราเรดใช้บันทึกภาพ ไม่ได้ไล่ผีเสื้อ',
            C: 'ผิด — ความหมายตรงข้าม จำนวนแมลงลดลงเกือบ 60% และเมล็ดลดลง',
            D: 'ถูกต้อง — ตรงตามผลการทดลองทั้งสองระยะในย่อหน้า 2',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-001-3',
        stem: 'Why did artificial lighting at night end up affecting daytime insects as well?',
        choices: [
          { id: 'A', text: 'Streetlamps remained switched on throughout sunny afternoons.' },
          {
            id: 'B',
            text: 'Reduced nighttime pollination led to fewer seeds and less nectar the next spring.',
          },
          { id: 'C', text: 'Hawkmoths began competing directly with honeybees at midday.' },
          { id: 'D', text: 'Warmer amber bulbs attracted all daytime bees away from meadows.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่าการผสมเกสรกลางคืนที่ลดลงทำให้ทุ่งหญ้าติดเมล็ดน้อยลง ส่งผลให้ปริมาณน้ำหวานและอาหารสำหรับแมลงกลางวันในฤดูใบไม้ผลิถัดไปลดลงตามไปด้วย',
          distractors: {
            A: 'ผิด — ไม่ได้เปิดไฟตอนกลางวัน',
            B: 'ถูกต้อง — ตรงตามห่วงโซ่ผลกระทบในย่อหน้า 2',
            C: 'ผิด — ไม่มีการแข่งขันหาอาหารตอนเที่ยงวัน',
            D: 'ผิด — หลอดสีอำพันเป็นวิธีแก้ไขที่ช่วยลดผลกระทบ',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-001-4',
        stem: 'Which lighting adjustment is recommended by ecologists in paragraph 3?',
        choices: [
          { id: 'A', text: 'Shutting off all town streetlamps permanently after sunset' },
          { id: 'B', text: 'Installing brighter blue-rich white LEDs along roadside hedges' },
          { id: 'C', text: 'Using downward-shielded fixtures with warmer amber bulbs' },
          { id: 'D', text: 'Placing infrared floodlights above every wildflower meadow' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 3 แนะนำให้ใส่โคมบังแสงให้ส่องลงด้านล่าง (shielding outdoor fixtures) และเปลี่ยนจาก LED สีขาวอมฟ้าเป็นหลอดสีเหลืองอำพันโทนอุ่น (warmer amber wavelengths)',
          distractors: {
            A: 'ผิด — บทความย้ำว่าไม่จำเป็นต้องทำให้เมืองมืดจนไม่ปลอดภัย',
            B: 'ผิด — หลอดสีขาวอมฟ้าคือชนิดที่รบกวนสายตาผีเสื้อกลางคืนมากที่สุด',
            C: 'ถูกต้อง — ตรงตามข้อเสนอแนะในย่อหน้า 3',
            D: 'ผิด — ไม่มีการเสนอให้ติดไฟสปอตไลต์อินฟราเรด',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-001-5',
        stem: 'What dual benefit did the two pilot villages observe after installing motion-dimming pathway lights?',
        choices: [
          {
            id: 'A',
            text: 'Lower electricity costs and a rapid recovery in nocturnal insect activity',
          },
          {
            id: 'B',
            text: 'Higher tourist visits and zero nighttime traffic accidents',
          },
          { id: 'C', text: 'Longer winter growing seasons and more honeybee hives' },
          { id: 'D', text: 'Complete elimination of beetles and cheaper LED replacements' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคสุดท้ายระบุว่าหมู่บ้านนำร่องทั้งสองแห่งมีค่าไฟฟ้าลดลงเกือบหนึ่งในสาม และกิจกรรมของแมลงกลางคืนฟื้นตัวกลับมาภายในฤดูเพาะปลูกเดียว',
          distractors: {
            A: 'ถูกต้อง — ค่าไฟลดลงเกือบ 1/3 + กิจกรรมแมลงกลางคืนฟื้นตัวเร็ว',
            B: 'ผิด — ไม่ได้กล่าวถึงนักท่องเที่ยวหรืออุบัติเหตุจราจร',
            C: 'ผิด — ไม่เกี่ยวกับการยืดฤดูหนาวหรือรังผึ้ง',
            D: 'ผิด — โครงการต้องการอนุรักษ์แมลงกลางคืน ไม่ใช่กำจัด',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความนิเวศวิทยาเรื่องมลภาวะทางแสงนี้ฝึกจับเหตุ–ผลข้ามช่วงเวลา (กลางคืน→ฤดูใบไม้ร่วง→ฤดูใบไม้ผลิ) และทางออกเชิงปฏิบัติ',
      distractors: {},
    },
    tips: [
      'ระวังตัวลวงแบบสุดโต่ง เช่น permanently, completely, never ซึ่งมักขัดกับโทนวิชาการที่เน้นทางออกสายกลาง',
    ],
    tags: ['reading', 'general-article', 'ecology'],
    estimatedSeconds: 260,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-art-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'The Power of "Desirable Difficulty" in Studying',
      kind: 'passage',
      body: `Ask most high school students how they prepare for a major exam, and two strategies dominate the list: rereading textbook chapters and highlighting key lines in bright neon ink. Both techniques feel comforting because familiar sentences glide smoothly across the page, creating a pleasant sense of mastery. Cognitive psychologists, however, call this sensation the "illusion of fluency"—recognizing an idea when it sits right in front of you is a far cry from retrieving it from memory under exam pressure.

Decades of classroom experiments point toward a counterintuitive principle known as "desirable difficulty." Learning sticks far more reliably when study sessions introduce manageable mental effort rather than effortless repetition. Two tools embody this principle particularly well: active retrieval practice and interleaving. Instead of reading notes three times in a row, students who close the book and attempt to summarize concepts from scratch—or test themselves with low-stakes quizzes—force their brains to rebuild memory pathways. Even unsuccessful retrieval attempts sharpen attention, priming the mind to absorb the correct explanation moments later.

Interleaving, meanwhile, challenges the traditional habit of "blocked practice," where learners solve twenty identical algebra problems before moving to the next topic. By mixing related problem types within a single session, students must pause and diagnose which method fits each question—the exact skill demanded on a real exam paper. Although interleaved practice feels slower and more frustrating during the first week, longitudinal studies consistently show that learners outperform blocked-practice peers on delayed tests taken weeks later.

The takeaway is not to make studying needlessly miserable, but to judge study methods by long-term retention rather than short-term comfort. When a practice session feels slightly strenuous, that mental friction is rarely a sign of failure; more often, it is the very signal that durable learning is taking place.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-art-002-1',
        stem: 'What do cognitive psychologists mean by the "illusion of fluency" in paragraph 1?',
        choices: [
          {
            id: 'A',
            text: 'Forgetting neon highlighters at home on the day of an exam',
          },
          { id: 'B', text: 'Speaking a foreign language smoothly without studying vocabulary' },
          {
            id: 'C',
            text: 'Believing you have mastered material simply because it looks familiar while rereading',
          },
          { id: 'D', text: 'Reading a textbook faster than other classmates in the library' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 1 อธิบายว่าการอ่านซ้ำและไฮไลต์ทำให้คุ้นตาจนรู้สึกเหมือนเข้าใจดีแล้ว ทั้งที่จริงการคุ้นหน้าคำตอนมองเห็นต่างจากการดึงความจำออกมาใช้จริงในห้องสอบ',
          distractors: {
            A: 'ผิด — ไม่ได้หมายถึงการลืมปากกาไฮไลต์',
            B: 'ผิด — ไม่เกี่ยวกับการพูดภาษาต่างประเทศ',
            C: 'ถูกต้อง — ตรงตามคำนิยาม illusion of fluency ในย่อหน้า 1',
            D: 'ผิด — ไม่ใช่การแข่งความเร็วในการอ่านหนังสือ',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-002-2',
        stem: 'Why does the author say even failed retrieval attempts can be useful?',
        choices: [
          {
            id: 'A',
            text: 'They allow students to skip reading the correct explanation afterward.',
          },
          {
            id: 'B',
            text: 'They reduce the time needed to highlight textbook chapters.',
          },
          { id: 'C', text: 'They guarantee higher grades on low-stakes classroom quizzes.' },
          {
            id: 'D',
            text: 'They heighten focus and prepare the brain to learn the right answer immediately after.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่า "Even unsuccessful retrieval attempts sharpen attention, priming the mind to absorb the correct explanation moments later."',
          distractors: {
            A: 'ผิด — ตรงกันข้าม ช่วยให้สมองพร้อมซึมซับคำอธิบายที่ถูกต้องต่อจากนั้น',
            B: 'ผิด — ไม่เกี่ยวกับการไฮไลต์หนังสือ',
            C: 'ผิด — ไม่ได้การันตีคะแนนควิซทันที',
            D: 'ถูกต้อง — ตรงตามประโยคสุดท้ายของย่อหน้า 2',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-002-3',
        stem: 'How does "interleaving" differ from "blocked practice"?',
        choices: [
          {
            id: 'A',
            text: 'Interleaving mixes different but related problem types in one session rather than repeating one type.',
          },
          {
            id: 'B',
            text: 'Interleaving requires students to study for twenty hours without taking any breaks.',
          },
          {
            id: 'C',
            text: 'Blocked practice forces learners to diagnose methods across mixed exam subjects.',
          },
          {
            id: 'D',
            text: 'Blocked practice consistently produces higher scores on delayed exams weeks later.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 3 เปรียบเทียบว่า blocked practice ทำโจทย์แบบเดียวกันซ้ำ ๆ 20 ข้อรวด ส่วน interleaving คละโจทย์หลายแบบที่เกี่ยวข้องกันในรอบเดียวเพื่อให้สมองฝึกเลือกวิธีแก้ปัญหา',
          distractors: {
            A: 'ถูกต้อง — ตรงกับคำอธิบาย interleaving ในย่อหน้า 3',
            B: 'ผิด — ไม่ได้บอกให้เรียน 20 ชั่วโมงไม่พัก',
            C: 'ผิด — สลับนิยามกัน นั่นคือลักษณะของ interleaving',
            D: 'ผิด — สลับผลลัพธ์กัน interleaving ชนะในข้อสอบระยะยาว (delayed tests)',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-002-4',
        stem: 'What does the word "strenuous" in paragraph 4 most nearly mean?',
        choices: [
          { id: 'A', text: 'Effortless and relaxing' },
          { id: 'B', text: 'Demanding mental effort' },
          { id: 'C', text: 'Completely meaningless' },
          { id: 'D', text: 'Accidentally repetitive' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บริบท "When a practice session feels slightly strenuous, that mental friction is rarely a sign of failure" ใช้คำว่า mental friction ขยายความชัดเจนว่า strenuous หมายถึงต้องใช้ความพยายามทางสมองพอสมควร',
          distractors: {
            A: 'ผิด — ความหมายตรงข้าม',
            B: 'ถูกต้อง — strenuous = ต้องออกแรง/ใช้ความพยายามมาก',
            C: 'ผิด — ไม่ตรงบริบท',
            D: 'ผิด — ไม่ได้แปลว่าซ้ำซากโดยบังเอิญ',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-002-5',
        stem: 'What is the main message of the final paragraph?',
        choices: [
          {
            id: 'A',
            text: 'Feeling some mental strain during practice usually signals effective long-term learning.',
          },
          {
            id: 'B',
            text: 'Students should choose study strategies that feel easiest in the moment.',
          },
          {
            id: 'C',
            text: 'Exam preparation works best only when students feel completely miserable.',
          },
          {
            id: 'D',
            text: 'Psychologists discourage all forms of self-testing before major exams.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายย้ำว่าอย่าตัดสินวิธีเรียนจากความสบายใจระยะสั้น แต่ให้ดูความจำระยะยาว ความฝืดทางสมองเล็กน้อยระหว่างฝึกคือสัญญาณว่าการเรียนรู้ที่ยั่งยืนกำลังเกิดขึ้น',
          distractors: {
            A: 'ถูกต้อง — สรุปสาระสำคัญของย่อหน้า 4 ได้ครบถ้วน',
            B: 'ผิด — ตรงข้ามกับคำแนะนำในย่อหน้าสุดท้าย',
            C: 'ผิด — ประโยคแรกปฏิเสธชัดเจน ("not to make studying needlessly miserable")',
            D: 'ผิด — ตรงกันข้าม นักจิตวิทยาสนับสนุนการทดสอบตัวเอง (active retrieval)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความจิตวิทยาการเรียนรู้นี้ฝึกการตีความคำศัพท์เชิงแนวคิด (illusion of fluency, desirable difficulty, interleaving vs blocked practice)',
      distractors: {},
    },
    tips: [
      'เมื่อบทความเปรียบเทียบแนวคิดคู่ตรงข้าม (เช่น Interleaving vs Blocked Practice) ให้จับคู่ลักษณะของแต่ละฝั่งให้ชัดเพื่อไม่สับสนตัวลวงแบบสลับคู่',
    ],
    tags: ['reading', 'general-article', 'psychology'],
    estimatedSeconds: 260,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-art-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'How Ancient Windcatchers Inspire Zero-Energy Cooling',
      kind: 'passage',
      body: `Long before mechanical compressors and refrigerant gases transformed modern skylines, builders across arid regions of Iran, Oman, and Egypt engineered remarkably effective air-conditioning systems out of mudbrick, timber, and physics. Known in Persian as badgirs—literally "windcatchers"—these tall rooftop chimneys were shaped to scoop prevailing breezes high above dusty street level and channel them down into living quarters below.

The mechanics behind a traditional windcatcher are deceptively clever. On breezy afternoons, openings facing the wind force cooler upper-level air down an internal shaft while warmer indoor air escapes through leeward vents on the opposite side. In many historic desert towns, architects enhanced this circulation by routing the incoming draft over an underground water canal called a qanat; as dry air swept across the cool water surface, evaporation lowered indoor temperatures by up to twelve degrees Celsius without consuming a single watt of electricity. Even on windless nights, thick earthen walls that had absorbed solar heat during the day radiated warmth gently upward, creating a chimney effect that drew fresh night air through courtyard windows.

During the late twentieth century, cheap fossil-fuel power and glass-walled international towers pushed vernacular cooling techniques to the margins. Today, however, as global cooling demand surges and heatwaves strain urban electrical grids, contemporary architects are revisiting badgir geometry with computational fluid-dynamics software. Rather than copying mudbrick towers wholesale, modern hybrid designs integrate sleek rooftop wind scoops with automated louvers that open when outdoor temperatures are favorable and seal tightly during extreme midday heat, trimming mechanical cooling loads in schools and civic halls by thirty to fifty percent.

Critics rightly note that passive wind towers cannot match precision air conditioning in humid tropical megacities or high-rise glass offices where wind patterns are erratic. Yet proponents never claimed vernacular design was a universal replacement. Instead, rediscovering how passive architecture cooperates with local climate reminds engineers that the cleanest kilowatt of cooling energy is the one a building never needs to draw from the grid in the first place.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-art-003-1',
        stem: 'How did linking a windcatcher to an underground qanat improve indoor cooling?',
        choices: [
          {
            id: 'A',
            text: 'Water pumps powered by windmills sprayed mist directly onto rooftops.',
          },
          {
            id: 'B',
            text: 'Subterranean pipes circulated chemical refrigerants through mudbrick walls.',
          },
          {
            id: 'C',
            text: 'Dry incoming air passed over cool subterranean water, lowering its temperature through evaporation.',
          },
          {
            id: 'D',
            text: 'The canal blocked prevailing breezes from entering the living quarters.',
          },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 2 อธิบายว่าเมื่ออากาศแห้งพัดผ่านผิวน้ำเย็นในคลองใต้ดิน (qanat) การระเหยของน้ำช่วยลดอุณหภูมิภายในบ้านลงได้ถึง 12 องศาเซลเซียสโดยไม่ใช้ไฟฟ้าเลย',
          distractors: {
            A: 'ผิด — ไม่ได้ใช้ปั๊มน้ำพ่นละอองบนหลังคา',
            B: 'ผิด — ไม่ได้ใช้สารทำความเย็นเคมี',
            C: 'ถูกต้อง — ตรงกับกลไก evaporative cooling ในย่อหน้า 2',
            D: 'ผิด — ตรงข้าม ช่วยเสริมการไหลเวียนอากาศเย็นเข้าตัวบ้าน',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-003-2',
        stem: 'How did traditional windcatchers continue cooling homes on completely windless nights?',
        choices: [
          { id: 'A', text: 'Automated louvers opened to let rooftop fans blow air downward.' },
          {
            id: 'B',
            text: 'Warmth stored in thick earthen walls rose upward, pulling cool night air in from courtyards.',
          },
          {
            id: 'C',
            text: 'Residents poured buckets of cold water down the chimney shafts every hour.',
          },
          { id: 'D', text: 'They stopped functioning entirely whenever winds died down.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 2 ประโยคสุดท้ายระบุว่าในคืนที่ไร้ลม ผนังดินหนาที่สะสมความร้อนตอนกลางวันจะคายความร้อนลอยขึ้นด้านบน เกิดปรากฏการณ์ปล่องไฟ (chimney effect) ดึงลมเย็นยามค่ำจากลานบ้านเข้ามาแทนที่',
          distractors: {
            A: 'ผิด — automated louvers เป็นของอาคารไฮบริดยุคใหม่ในย่อหน้า 3 ไม่ใช่แบบโบราณ',
            B: 'ถูกต้อง — ตรงกับหลักการ chimney effect ในย่อหน้า 2',
            C: 'ผิด — ไม่ได้กล่าวถึงการเทน้ำลงปล่อง',
            D: 'ผิด — ยังทำงานได้แม้ในคืนที่ไม่มีลม',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-003-3',
        stem: 'How do modern hybrid buildings adapt the traditional badgir concept in paragraph 3?',
        choices: [
          { id: 'A', text: 'By replacing all glass windows with identical mudbrick towers' },
          {
            id: 'B',
            text: 'By removing computational fluid-dynamics modeling from architectural training',
          },
          {
            id: 'C',
            text: 'By banning mechanical air conditioning in every school and civic hall',
          },
          {
            id: 'D',
            text: 'By combining rooftop wind scoops with automated louvers that adjust to outdoor conditions',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่าสถาปนิกสมัยใหม่ไม่ได้ลอกหอคอยอิฐดินดิบมาทั้งดุ้น แต่ผสานปล่องรับลมบนหลังคาเข้ากับบานเกล็ดอัตโนมัติ (automated louvers) ที่เปิดรับลมเมื่ออากาศเหมาะและปิดสนิทช่วงแดดจัด',
          distractors: {
            A: 'ผิด — ระบุชัดว่า "Rather than copying mudbrick towers wholesale"',
            B: 'ผิด — สถาปนิกใช้ซอฟต์แวร์พลศาสตร์ของไหล (CFD) เข้ามาช่วยออกแบบ',
            C: 'ผิด — ลดภาระแอร์ลง 30–50% ไม่ได้แบนแอร์ทั้งหมด',
            D: 'ถูกต้อง — ตรงตามรายละเอียดระบบไฮบริดในย่อหน้า 3',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-003-4',
        stem: 'According to paragraph 4, where are passive wind towers LESS effective?',
        choices: [
          { id: 'A', text: 'In dry desert towns with steady afternoon breezes' },
          {
            id: 'B',
            text: 'In low-rise civic halls equipped with automated rooftop louvers',
          },
          { id: 'C', text: 'In historic schools located near underground water canals' },
          {
            id: 'D',
            text: 'In humid tropical megacities and glass skyscrapers with erratic winds',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 4 ยอมรับข้อจำกัดว่าหอรับลมแบบพาสซีฟไม่สามารถเทียบเครื่องปรับอากาศในมหานครเขตร้อนชื้นหรืออาคารกระจกสูงที่ทิศทางลมแปรปรวนได้',
          distractors: {
            A: 'ผิด — นั่นคือสภาพแวดล้อมที่ badgir ทำงานได้ดีที่สุด',
            B: 'ผิด — ย่อหน้า 3 ยกตัวอย่างว่าลดภาระทำความเย็นได้ถึง 30–50%',
            C: 'ผิด — โรงเรียนและหอประชุมใกล้แหล่งน้ำเหมาะกับระบบไฮบริดมาก',
            D: 'ถูกต้อง — ตรงกับประโยคแรกของย่อหน้า 4',
          },
        },
      },
      {
        id: 'alevel-eng-p-art-003-5',
        stem: 'What does the word "vernacular" in paragraphs 3 and 4 most nearly mean?',
        choices: [
          { id: 'A', text: 'Mechanically powered' },
          { id: 'B', text: 'Traditional and locally adapted' },
          { id: 'C', text: 'Financially unaffordable' },
          { id: 'D', text: 'Legally mandatory' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บริบทเทียบ "vernacular cooling techniques" (เทคนิคทำความเย็นพื้นถิ่นดั้งเดิมอย่าง badgir) กับ "glass-walled international towers" (ตึกกระจกสมัยใหม่แบบสากล) ดังนั้น vernacular หมายถึงสถาปัตยกรรมพื้นถิ่นที่สอดคล้องกับท้องถิ่น',
          distractors: {
            A: 'ผิด — ตรงกันข้าม เป็นระบบพาสซีฟไม่ใช้เครื่องกล',
            B: 'ถูกต้อง — vernacular architecture = สถาปัตยกรรมพื้นถิ่นที่ปรับให้เข้ากับภูมิอากาศท้องถิ่น',
            C: 'ผิด — ไม่เกี่ยวกับราคาแพง',
            D: 'ผิด — ไม่ใช่ข้อบังคับทางกฎหมาย',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความสถาปัตยกรรมยั่งยืนระดับยากนี้ทดสอบการติดตามกลไกทางฟิสิกส์ (evaporation, chimney effect), การปรับประยุกต์แบบไฮบริด และคำศัพท์เฉพาะทาง (vernacular)',
      distractors: {},
    },
    tips: [
      'เมื่อเจอคำศัพท์ยากที่ไม่คุ้น (เช่น vernacular) ให้หาคำคู่ตรงข้ามในประโยคเดียวกัน (เช่น international towers) จะเดาความหมายได้ทันที',
    ],
    tags: ['reading', 'general-article', 'architecture'],
    estimatedSeconds: 280,
    source: 'original',
    version: 1,
  },
];
