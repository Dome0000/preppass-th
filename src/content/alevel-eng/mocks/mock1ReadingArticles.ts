import type { Question } from '../../../lib/schema';

/**
 * A-Level 82 Mock 1 — Part 2: Reading — General Articles (16 items)
 * - general-article (eng-article): 2 original articles of ~500–600 words each × 8 subQuestions = 16 items
 */
export const mock1ReadingArticles: Question[] = [
  // Article 1 (~545 words, 8 items)
  {
    id: 'alevel-eng-m1-art-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Article 1: The Quiet Architecture of Urban Soundscapes',
      kind: 'passage',
      body: `Walk across any major metropolis at midday and your ears will register a restless chorus: idling delivery vans, distant sirens, humming air-conditioning units, and the metallic clatter of commuter trains. For most of the twentieth century, municipal authorities treated urban sound purely as a nuisance to be measured in decibels and suppressed through zoning laws or concrete highway walls. Yet over the past fifteen years, a growing field known as acoustic urbanism has challenged that narrow view, arguing that great cities are defined not simply by the absence of noise, but by the deliberate presence of restorative sound.

The distinction matters far more than aesthetic preference. Public-health researchers tracking residents in densely populated districts have consistently linked chronic exposure to low-frequency traffic roar with elevated stress hormones, fragmented sleep, and impaired classroom concentration among primary-school children. Paradoxically, however, attempts to engineer dead silence in public plazas often backfire. When a courtyard feels eerily quiet, visitors become hyper-aware of nearby conversations and footsteps, making them feel self-conscious rather than relaxed.

To solve this riddle, acoustic designers study how natural environments layer sound. In a forested park, rustling leaves and trickling streams create a gentle acoustic blanket that masks harsh mechanical frequencies without overwhelming human speech. Landscape architects now apply the same principle to compact city blocks. By planting dense hedges of broad-leaved shrubs along sidewalks, curving stone pathways away from arterial roads, and installing stepped water basins whose soft splash matches the frequency range of distant tire friction, planners can reshape how residents perceive loudness—even when objective decibel meters drop by only a few points.

A striking example comes from a revitalized square in central Ghent, where municipal planners converted an asphalt parking lot into a pedestrian garden framed by birch trees and shallow granite channels. Before the redesign, surveys showed that nearly seventy percent of passersby described the square as stressful and rushed through it without stopping. Twelve months after reopening, measured traffic noise at the perimeter had fallen modestly, yet the share of visitors who rated the space as calm more than doubled, and average dwell time tripled. People lingered because the soundscape signaled safety and leisure rather than transit.

Technology is also giving citizens a direct voice in acoustic planning. Community mapping projects invite joggers, cyclists, and retirees to log brief audio clips alongside emotional tags on open-source city maps. Such crowdsourced soundwalks frequently uncover blind spots that official sensors miss. A rooftop cooling fan that complies with legal volume limits, for instance, may still produce a high-pitched whine that ruins an entire neighborhood's evening peace. Armed with resident recordings, local councils can target repairs precisely instead of enforcing blanket restrictions.

Ultimately, acoustic urbanism asks cities to treat the ear with the same respect long granted to the eye. Municipalities spend fortunes curating skylines, streetlamps, and public murals, while leaving the auditory environment to chance. As urban populations continue to rise, designing streets that welcome birdsong, flowing water, and comfortable conversation may prove to be one of the most cost-effective investments in civic well-being—turning crowded cities from places people merely endure into places where they genuinely restore their energy.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-art-001-1',
        stem: 'What is the central argument of the passage?',
        choices: [
          {
            id: 'A',
            text: 'Urban planners should actively design pleasant soundscapes rather than merely reducing decibel levels.',
          },
          {
            id: 'B',
            text: 'Cities should ban all delivery vans and commuter trains from central districts.',
          },
          {
            id: 'C',
            text: 'Concrete highway walls are the most cost-effective way to improve public health.',
          },
          {
            id: 'D',
            text: 'Crowdsourced maps have completely replaced official acoustic sensors worldwide.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บทความชี้ให้เห็นว่าแนวคิด acoustic urbanism ไม่ได้มุ่งแค่ลดเสียงดังให้เงียบสนิท แต่เน้นการออกแบบสภาพแวดล้อมทางเสียงที่ช่วยฟื้นฟูจิตใจ (restorative sound)',
          distractors: {
            A: 'ถูกต้อง — ตรงกับใจความหลักที่เปิดประเด็นในย่อหน้า 1 และสรุปในย่อหน้า 6',
            B: 'ผิด — สุดโต่งเกินจริง บทความไม่ได้เสนอให้แบนรถขนส่งหรือรถไฟทั้งหมด',
            C: 'ผิด — ย่อหน้า 1 ระบุว่ากำแพงคอนกรีตเป็นเพียงแนวทางเดิมที่มองแคบ',
            D: 'ผิด — แผนที่จากประชาชนช่วยเสริมจุดบอด ไม่ได้แทนที่เซ็นเซอร์ทางการทั้งหมด',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-2',
        stem: 'According to paragraph 2, why do completely silent public plazas often fail to relax visitors?',
        choices: [
          {
            id: 'A',
            text: 'Primary-school children refuse to visit courtyards without background music.',
          },
          {
            id: 'B',
            text: 'Silent spaces attract more low-frequency traffic roar from nearby highways.',
          },
          {
            id: 'C',
            text: 'Visitors become overly conscious of small everyday sounds like footsteps and talk.',
          },
          { id: 'D', text: 'Municipal zoning laws prohibit silence in commercial plazas.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 2 ระบุว่า "When a courtyard feels eerily quiet, visitors become hyper-aware of nearby conversations and footsteps, making them feel self-conscious rather than relaxed."',
          distractors: {
            A: 'ผิด — เด็กประถมถูกกล่าวถึงในบริบทผลกระทบของเสียงจราจรต่อสมาธิในห้องเรียน',
            B: 'ผิด — ไม่ได้ทำให้เสียงจราจรเพิ่มขึ้น',
            C: 'ถูกต้อง — ความเงียบสนิททำให้ผู้คนรับรู้เสียงฝีเท้าและเสียงพูดคุยรอบข้างมากเกินไปจนรู้สึกประหม่า',
            D: 'ผิด — กฎหมายไม่ได้ห้ามความเงียบในลานสาธารณะ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-3',
        stem: 'How do stepped water basins improve the acoustic experience of a city block?',
        choices: [
          { id: 'A', text: 'They physically block heavy trucks from entering arterial roads.' },
          {
            id: 'B',
            text: 'They eliminate all mechanical noise so decibel readings drop to zero.',
          },
          {
            id: 'C',
            text: 'They absorb rainwater that would otherwise damage birch trees.',
          },
          {
            id: 'D',
            text: 'Their gentle splashing masks harsh traffic frequencies and alters how loud the area feels.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 3 อธิบายว่าอ่างน้ำแบบขั้นบันไดสร้างเสียงน้ำไหลเบา ๆ ในย่านความถี่เดียวกับเสียงยางรถ จึงช่วยกลบเสียงรบกวนและเปลี่ยนการรับรู้ความดังของคนได้',
          distractors: {
            A: 'ผิด — ไม่ได้ทำหน้าที่กั้นรถบรรทุก',
            B: 'ผิด — บทความระบุชัดว่าค่าเดซิเบลจริงอาจลดลงเพียงเล็กน้อย ไม่ใช่ลดเหลือศูนย์',
            C: 'ผิด — ไม่ได้กล่าวถึงการดูดซับน้ำฝนเพื่อต้นเบิร์ช',
            D: 'ถูกต้อง — ตรงกับหลักการ acoustic masking ในย่อหน้า 3',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-4',
        stem: 'What was notable about the revitalized square in central Ghent mentioned in paragraph 4?',
        choices: [
          {
            id: 'A',
            text: 'Visitors stayed much longer and felt calmer despite only a modest decibel reduction.',
          },
          {
            id: 'B',
            text: 'Traffic noise dropped by seventy percent within a single week.',
          },
          { id: 'C', text: 'Residents protested the removal of the asphalt parking lot.' },
          {
            id: 'D',
            text: 'The garden failed to attract visitors during the first twelve months.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 4 ระบุว่าแม้ค่าเสียงจราจรที่ขอบลานลดลงเพียงเล็กน้อย (fallen modestly) แต่สัดส่วนคนที่รู้สึกว่าพื้นที่สงบเพิ่มขึ้นกว่าสองเท่า และระยะเวลาที่ผู้คนอยู่พักผ่อนเพิ่มขึ้นสามเท่า',
          distractors: {
            A: 'ถูกต้อง — ตรงกับข้อมูลการสำรวจหลังเปิดใช้งาน 12 เดือน',
            B: 'ผิด — 70% คือสัดส่วนคนที่เคยรู้สึกเครียดก่อนปรับปรุง ไม่ใช่เปอร์เซ็นต์เสียงที่ลดลง',
            C: 'ผิด — ไม่มีการกล่าวถึงการประท้วง',
            D: 'ผิด — ตรงกันข้าม ระยะเวลาที่ผู้คนใช้ในลานเพิ่มขึ้นถึงสามเท่า',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-5',
        stem: 'What is the purpose of mentioning a rooftop cooling fan in paragraph 5?',
        choices: [
          {
            id: 'A',
            text: 'To prove that air-conditioning units are louder than commuter trains',
          },
          {
            id: 'B',
            text: 'To show that legal volume limits can fail to catch irritating sound qualities',
          },
          { id: 'C', text: 'To illustrate why retirees dislike open-source mapping applications' },
          { id: 'D', text: 'To argue that local councils should ban rooftop equipment citywide' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ผู้เขียนยกตัวอย่างพัดลมระบายความร้อนบนดาดฟ้าที่ระดับความดังผ่านเกณฑ์กฎหมาย แต่มีเสียงหวีดแหลม (high-pitched whine) รบกวนชุมชน เพื่อแสดงให้เห็นจุดบอดของเซ็นเซอร์วัดเดซิเบลทางการ',
          distractors: {
            A: 'ผิด — ไม่ได้เปรียบเทียบความดังกับรถไฟชานเมือง',
            B: 'ถูกต้อง — ชี้ให้เห็นว่าเสียงที่ผ่านเกณฑ์ความดังตามกฎหมายอาจยังสร้างความรำคาญได้จากโทนเสียง',
            C: 'ผิด — ผู้สูงอายุเป็นหนึ่งในกลุ่มที่ร่วมบันทึกเสียงบนแผนที่',
            D: 'ผิด — บทความเสนอให้ซ่อมแซมแบบตรงจุด ไม่ใช่ห้ามใช้แบบเหมารวม (blanket restrictions)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-6',
        stem: 'What does the word "curating" in paragraph 6 most closely mean?',
        choices: [
          { id: 'A', text: 'Carefully selecting and designing' },
          { id: 'B', text: 'Neglecting' },
          { id: 'C', text: 'Rapidly demolishing' },
          { id: 'D', text: 'Legally restricting' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บริบท "Municipalities spend fortunes curating skylines, streetlamps, and public murals" หมายถึงเทศบาลทุ่มงบประมาณคัดสรรและออกแบบภูมิทัศน์ทางสายตาอย่างพิถีพิถัน',
          distractors: {
            A: 'ถูกต้อง — curate หมายถึงคัดสรร จัดวาง และออกแบบอย่างใส่ใจ',
            B: 'ผิด — ความหมายตรงข้าม',
            C: 'ผิด — ไม่เกี่ยวกับการรื้อถอน',
            D: 'ผิด — ไม่ใช่การจำกัดทางกฎหมาย',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-7',
        stem: 'What does the phrase "that narrow view" in paragraph 1 refer to?',
        choices: [
          { id: 'A', text: 'The belief that cities should welcome birdsong and flowing water' },
          {
            id: 'B',
            text: 'The idea that commuter trains are noisier than delivery vans',
          },
          {
            id: 'C',
            text: 'The traditional approach of viewing urban sound solely as noise to be suppressed',
          },
          { id: 'D', text: 'The practice of inviting cyclists to record audio clips' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคก่อนหน้าในย่อหน้า 1 กล่าวว่าทางการเคยมองเสียงในเมืองเป็นเพียงความรำคาญที่วัดเป็นเดซิเบลและต้องกดเสียงลงด้วยกฎหมายหรือกำแพง ดังนั้น "that narrow view" จึงอ้างถึงแนวคิดดั้งเดิมนี้',
          distractors: {
            A: 'ผิด — นี่คือมุมมองใหม่ของ acoustic urbanism ไม่ใช่มุมมองแคบแบบเดิม',
            B: 'ผิด — ไม่มีการเปรียบเทียบความดังระหว่างรถไฟกับรถส่งของ',
            C: 'ถูกต้อง — อ้างถึงแนวทางศตวรรษที่ 20 ในประโยคก่อนหน้าโดยตรง',
            D: 'ผิด — แนวคิดนี้เพิ่งปรากฏในย่อหน้า 5',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-001-8',
        stem: "Which of the following can be inferred about the author's attitude toward acoustic urbanism?",
        choices: [
          { id: 'A', text: 'Skeptical of its benefits compared with concrete noise barriers' },
          { id: 'B', text: 'Supportive of its practical value for urban livability and health' },
          { id: 'C', text: 'Indifferent because visual architecture matters far more' },
          { id: 'D', text: 'Concerned that it makes cities too quiet and eerie for residents' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ผู้เขียนนำเสนอหลักฐานเชิงสุขภาพ ตัวอย่างความสำเร็จที่ Ghent และปิดท้ายว่าเป็นการลงทุนที่คุ้มค่าที่สุดอย่างหนึ่งเพื่อสุขภาวะของพลเมือง สะท้อนทัศนคติสนับสนุนอย่างชัดเจน',
          distractors: {
            A: 'ผิด — ผู้เขียนมองว่าแนวทางเดิมอย่างกำแพงคอนกรีตคับแคบเกินไป',
            B: 'ถูกต้อง — สนับสนุนคุณค่าเชิงปฏิบัติต่อสุขภาพและความน่าอยู่ของเมือง',
            C: 'ผิด — ผู้เขียนวิจารณ์ว่าเมืองให้ความสำคัญกับสายตามากเกินไปจนละเลยการได้ยิน',
            D: 'ผิด — acoustic urbanism ตั้งใจเลี่ยงความเงียบสนิทที่น่าอึดอัดด้วยการเติมเสียงธรรมชาติ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความยาวแนวสังคมเมืองและวิทยาศาสตร์สิ่งแวดล้อมนี้มีโครงสร้างชัดเจน: นิยามปัญหาเดิม → เหตุผลด้านสุขภาพ/จิตวิทยา → หลักการออกแบบ → กรณีศึกษา Ghent → เทคโนโลยีภาคประชาชน → บทสรุป',
      distractors: {},
    },
    tips: [
      'สำหรับบทความยาว 500–600 คำ ให้อ่านย่อหน้าแรกและย่อหน้าสุดท้ายก่อนเพื่อจับแก่นเรื่อง จากนั้นอ่านคำถามแล้วเจาะจงย่อหน้าตามตัวเลขที่โจทย์ระบุ',
    ],
    tags: ['reading', 'general-article', 'urban-design'],
    estimatedSeconds: 480,
    source: 'original',
    version: 1,
  },

  // Article 2 (~555 words, 8 items)
  {
    id: 'alevel-eng-m1-art-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: "Article 2: Why Forgotten Crops May Anchor Tomorrow's Harvests",
      kind: 'passage',
      body: `Walk down the grain aisle of a modern supermarket anywhere from Bangkok to Boston and you will encounter remarkable uniformity. Although botanists have cataloged more than seven thousand edible plant species throughout human history, roughly half of the calories humanity consumes today come from just three grasses: rice, wheat, and maize. That concentration is no accident. Over the past century, plant breeders poured extraordinary funding into boosting the yields of those staple grains, lifting millions out of famine and enabling global food supply chains to operate with industrial predictability.

Yet agricultural scientists increasingly warn that relying on such a narrow genetic portfolio carries hidden fragility. High-yield commercial varieties are bred to thrive under predictable rainfall, regular irrigation, and chemical fertilizer inputs. As heatwaves lengthen and monsoon seasons grow erratic, single-crop farming regions face synchronized losses. When an unexpected drought or fungal outbreak hits a uniform monoculture, an entire province can lose its harvest simultaneously because nearly every field shares the same biological vulnerabilities.

In response, agronomists and rural cooperatives are turning their attention back to "orphan crops"—hardy regional plants such as finger millet, bambara groundnut, amaranth, and winged bean that sustained local communities for generations before fading from mainstream markets. Far from being inferior leftovers of the past, many of these neglected species possess traits that modern laboratories would spend decades trying to engineer. Finger millet, for example, matures reliably in poor soils with less than half the rainfall required by standard maize, while packing three times the calcium content of milk by dry weight. Similarly, bambara groundnut fixes atmospheric nitrogen into depleted earth, reducing farmers' dependence on costly synthetic fertilizers.

Reviving forgotten crops, however, involves far more than distributing heirloom seeds. Farmers rarely switch acreage away from familiar staples unless they are confident someone will actually buy the harvest. For decades, orphan crops suffered from a stubborn bottleneck in post-harvest processing: small grains like millet were laborious to dehull by hand, and urban shoppers lacked convenient recipes or packaged products. Without reliable milling machines, fair procurement prices, and consumer demand, biodiversity initiatives quickly stall after initial research grants expire.

Encouraging signs suggest that this commercial gap is finally narrowing. Across several Asian and African food hubs, small-scale engineers have designed solar-powered micro-mills that strip tough millet husks in minutes rather than hours. At the same time, school lunch programs and inventive neighborhood bakeries have started blending indigenous flours into noodles, flatbreads, and breakfast porridges. By introducing resilient grains into everyday meals rather than marketing them exclusively as luxury health foods, these partnerships create steady year-round orders that give smallholders the financial security to diversify their fields.

Nobody is suggesting that rice, wheat, and maize should disappear from the dinner table. Those cornerstone crops remain indispensable for feeding eight billion people. Rather, food-system researchers advocate weaving resilient local species back alongside them—much like a prudent investor balances a portfolio across different assets. By pairing modern food-processing tools with centuries of regional agricultural wisdom, societies can build harvests that bend under climate shocks instead of breaking.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-art-002-1',
        stem: 'According to paragraph 1, why do rice, wheat, and maize dominate the modern global diet?',
        choices: [
          { id: 'A', text: 'They are the only three edible grasses known to botanists.' },
          {
            id: 'B',
            text: 'Supermarkets are legally required to sell only three staple grains.',
          },
          { id: 'C', text: 'They naturally contain more calcium than any other food crop.' },
          {
            id: 'D',
            text: 'A century of heavy research investment focused on maximizing their yields.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 1 อธิบายว่าตลอดศตวรรษที่ผ่านมา นักปรับปรุงพันธุ์พืชทุ่มงบวิจัยมหาศาลเพื่อเพิ่มผลผลิตของธัญพืชหลักทั้งสามชนิดนี้',
          distractors: {
            A: 'ผิด — นักพฤกษศาสตร์บันทึกพืชกินได้มากกว่า 7,000 ชนิด',
            B: 'ผิด — ไม่มีการกล่าวถึงข้อบังคับทางกฎหมายของซูเปอร์มาร์เก็ต',
            C: 'ผิด — พืชที่มีแคลเซียมสูงในบทความคือ finger millet ไม่ใช่ข้าว/ข้าวสาลี/ข้าวโพด',
            D: 'ถูกต้อง — ตรงกับประโยค "Over the past century, plant breeders poured extraordinary funding into boosting the yields..."',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-2',
        stem: 'Why does the author compare modern crop reliance to a "narrow genetic portfolio" in paragraph 2?',
        choices: [
          {
            id: 'A',
            text: 'To show that drought only affects coastal farming provinces',
          },
          {
            id: 'B',
            text: 'To argue that farmers should invest their profits in the stock market instead of seeds',
          },
          { id: 'C', text: 'To explain why chemical fertilizers have become cheaper over time' },
          {
            id: 'D',
            text: 'To highlight that growing genetically uniform crops leaves entire regions vulnerable to shared threats',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้า 2 ชี้ว่าเมื่อทั้งภูมิภาคปลูกพืชเชิงเดี่ยวที่มีพันธุกรรมเหมือนกันหมด หากเกิดภัยแล้งหรือโรคเชื้อรา จะเสียหายพร้อมกันทั้งจังหวัด (synchronized losses)',
          distractors: {
            A: 'ผิด — ไม่ได้จำกัดว่าภัยแล้งเกิดเฉพาะจังหวัดชายฝั่ง',
            B: 'ผิด — เป็นเพียงอุปมาทางการเงิน ไม่ได้ชวนเกษตรกรไปเล่นหุ้น',
            C: 'ผิด — บทความระบุในย่อหน้า 3 ว่าปุ๋ยเคมีมีราคาแพง (costly synthetic fertilizers)',
            D: 'ถูกต้อง — สื่อถึงความเปราะบางจากการพึ่งพาพืชเพียงไม่กี่สายพันธุ์ที่มีจุดอ่อนเหมือนกัน',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-3',
        stem: 'Which advantage of bambara groundnut is specifically mentioned in paragraph 3?',
        choices: [
          { id: 'A', text: 'It contains three times more calcium than dairy milk.' },
          {
            id: 'B',
            text: 'It naturally enriches poor soil with nitrogen, cutting synthetic fertilizer needs.',
          },
          {
            id: 'C',
            text: 'It can be milled without any electrical or solar equipment.',
          },
          { id: 'D', text: 'It grows faster than commercial rice in flooded paddies.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้า 3 ระบุว่า "bambara groundnut fixes atmospheric nitrogen into depleted earth, reducing farmers\' dependence on costly synthetic fertilizers."',
          distractors: {
            A: 'ผิด — นี่เป็นคุณสมบัติของ finger millet ไม่ใช่ bambara groundnut',
            B: 'ถูกต้อง — ตรึงไนโตรเจนจากอากาศลงดินช่วยลดการพึ่งพาปุ๋ยเคมี',
            C: 'ผิด — ไม่ได้กล่าวถึงการสีเมล็ดของ bambara groundnut',
            D: 'ผิด — ไม่มีการเปรียบเทียบกับข้าวในนาที่มีน้ำขัง',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-4',
        stem: 'According to paragraph 4, what is a major obstacle preventing farmers from reviving orphan crops?',
        choices: [
          { id: 'A', text: 'Heirloom seeds have completely vanished from rural communities.' },
          { id: 'B', text: 'International treaties banning indigenous grains in urban markets' },
          { id: 'C', text: 'Post-harvest processing difficulties and uncertain buyer demand' },
          { id: 'D', text: 'Lack of sunlight in Asian and African agricultural regions' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้า 4 ชี้ว่าอุปสรรคสำคัญคือความยุ่งยากหลังการเก็บเกี่ยว (เช่น การกะเทาะเปลือกด้วยมือ) และการขาดตลาดรับซื้อ/ความต้องการของผู้บริโภคในเมืองที่แน่นอน',
          distractors: {
            A: 'ผิด — ปัญหาไม่ใช่แค่การแจกเมล็ดพันธุ์ แต่คือตลาดและการแปรรูป',
            B: 'ผิด — ไม่มีการกล่าวถึงสนธิสัญญาระหว่างประเทศ',
            C: 'ถูกต้อง — ตรงกับประเด็นหลักของย่อหน้า 4 (bottleneck in post-harvest processing + reliable demand)',
            D: 'ผิด — ตรงกันข้าม ย่อหน้า 5 พูดถึงเครื่องสีข้าวฟ่างพลังงานแสงอาทิตย์ในเอเชียและแอฟริกา',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-5',
        stem: 'Why does paragraph 5 emphasize integrating indigenous flours into school lunches and everyday baked goods?',
        choices: [
          {
            id: 'A',
            text: 'Because daily staple meals build steady demand that gives farmers income stability',
          },
          {
            id: 'B',
            text: 'Because luxury health-food shops refuse to stock local grains',
          },
          {
            id: 'C',
            text: 'Because indigenous flours cannot be stored for more than twenty-four hours',
          },
          { id: 'D', text: 'Because bakeries receive free solar-powered mills from schools' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้า 5 อธิบายว่าการนำธัญพืชพื้นถิ่นเข้าสู่มื้ออาหารประจำวันแทนการขายเป็นสินค้าสุขภาพหรูหราเท่านั้น จะช่วยสร้างคำสั่งซื้อที่สม่ำเสมอตลอดปีและสร้างความมั่นคงทางการเงินให้เกษตรกรรายย่อย',
          distractors: {
            A: 'ถูกต้อง — สร้างคำสั่งซื้อสม่ำเสมอตลอดปี (steady year-round orders) ให้เกษตรกรกล้าปลูกพืชหลากหลาย',
            B: 'ผิด — ไม่ได้บอกว่าห้ามขายในร้านสุขภาพ เพียงแต่ไม่ควรจำกัดอยู่แค่ตลาดหรู',
            C: 'ผิด — ไม่ได้กล่าวถึงอายุการเก็บรักษา 24 ชั่วโมง',
            D: 'ผิด — ไม่ได้ระบุว่าโรงเรียนแจกเครื่องสีให้ร้านเบเกอรี',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-6',
        stem: 'What does the word "erratic" in paragraph 2 most nearly mean?',
        choices: [
          { id: 'A', text: 'Carefully scheduled' },
          { id: 'B', text: 'Gentle and refreshing' },
          { id: 'C', text: 'Unpredictable and irregular' },
          { id: 'D', text: 'Permanently frozen' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'บริบท "High-yield commercial varieties are bred to thrive under predictable rainfall... As heatwaves lengthen and monsoon seasons grow erratic" แสดงความขัดแย้งระหว่าง predictable กับ erratic ซึ่งแปลว่าคาดเดาไม่ได้/แปรปรวน',
          distractors: {
            A: 'ผิด — ความหมายตรงข้าม',
            B: 'ผิด — ไม่สอดคล้องกับบริบทภัยแล้งและคลื่นความร้อน',
            C: 'ถูกต้อง — erratic = แปรปรวน ไม่สม่ำเสมอ คาดเดาไม่ได้',
            D: 'ผิด — ไม่เกี่ยวกับการแช่แข็ง',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-7',
        stem: "What is the author's position regarding rice, wheat, and maize in the final paragraph?",
        choices: [
          { id: 'A', text: 'They should be phased out completely within the next decade.' },
          {
            id: 'B',
            text: 'They have become obsolete since the invention of solar micro-mills.',
          },
          { id: 'C', text: 'They should only be grown in northern climates like Boston.' },
          {
            id: 'D',
            text: 'They remain essential, but should be complemented by diverse regional crops.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายย้ำว่าไม่มีใครเสนอให้เลิกกินข้าว ข้าวสาลี และข้าวโพด เพราะยังจำเป็นต่อประชากรโลก 8 พันล้านคน แต่ควรปลูกพืชพื้นถิ่นที่ทนทานควบคู่กันไปเพื่อกระจายความเสี่ยง',
          distractors: {
            A: 'ผิด — ตรงกันข้าม ประโยคแรกของย่อหน้า 6 ปฏิเสธแนวคิดนี้ชัดเจน',
            B: 'ผิด — เครื่องสีพลังงานแสงอาทิตย์ใช้ช่วยแปรรูปข้าวฟ่าง ไม่ได้ทำให้พืชหลักล้าสมัย',
            C: 'ผิด — Boston ถูกกล่าวถึงเพียงตัวอย่างซูเปอร์มาร์เก็ตในย่อหน้า 1',
            D: 'ถูกต้อง — ยืนยันความจำเป็นของธัญพืชหลักควบคู่กับการกระจายความหลากหลายด้วยพืชพื้นถิ่น',
          },
        },
      },
      {
        id: 'alevel-eng-m1-art-002-8',
        stem: 'Which title would best serve as an alternative headline for this article?',
        choices: [
          {
            id: 'A',
            text: 'Diversifying Our Plates: How Neglected Crops Strengthen Food Security',
          },
          {
            id: 'B',
            text: 'The End of Modern Supermarkets',
          },
          { id: 'C', text: 'How Solar Panels Replaced Chemical Fertilizers Worldwide' },
          { id: 'D', text: 'A History of Bakery Recipes in Bangkok and Boston' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บทความเน้นเรื่องการกระจายความหลากหลายของพืชอาหารด้วยการฟื้นฟูพืชพื้นถิ่นที่ถูกลืม (orphan/neglected crops) เพื่อเสริมความมั่นคงทางอาหารในยุคภูมิอากาศแปรปรวน',
          distractors: {
            A: 'ถูกต้อง — ครอบคลุมประเด็นหลักทั้งหมดของบทความอย่างแม่นยำ',
            B: 'ผิด — แคบและบิดเบือน ไม่ได้พูดถึงจุดจบของซูเปอร์มาร์เก็ต',
            C: 'ผิด — จับเอาสองรายละเอียดคนละเรื่องมาปนกันและกล่าวเกินจริง',
            D: 'ผิด — เบเกอรีเป็นเพียงตัวอย่างย่อยในย่อหน้า 5',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความยาวด้านเกษตรกรรมและความมั่นคงทางอาหารนี้ทดสอบทั้งการจับใจความสำคัญ การแยกรายละเอียดพืชแต่ละชนิด คำศัพท์จากบริบท (erratic) และจุดยืนของผู้เขียนในย่อหน้าสรุป',
      distractors: {},
    },
    tips: [
      'เมื่อบทความกล่าวถึงตัวอย่างหลายชนิดใกล้กัน (เช่น finger millet กับ bambara groundnut) ให้ขีดเส้นใต้ชื่อพืชคู่กับจุดเด่นทันทีเพื่อไม่ให้จำสลับกัน',
    ],
    tags: ['reading', 'general-article', 'agriculture'],
    estimatedSeconds: 480,
    source: 'original',
    version: 1,
  },
];
