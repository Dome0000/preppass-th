import { describe, expect, it } from 'vitest';
import { db, exportAllData, importAllData, resetAllData } from '@/lib/db';

describe('IndexedDB Export / Import Round-Trip', () => {
  it('exports all stores, resets cleanly, and restores exact data on import', async () => {
    await resetAllData();

    await db.profile.put({
      id: 'default',
      onboardingDone: true,
      targetExams: ['tgat1', 'tpat1'],
      examDate: '2027-11-15',
      dailyGoal: 35,
      targetScores: { tgat1: 80, tgat2: 75, tgat3: 85, tpat1: 220, tpat5: 70 },
      currentStreak: 4,
      longestStreak: 9,
      lastStudyDate: '2026-12-23',
    });
    await db.settings.put({
      id: 'default',
      theme: 'dark',
      fontSize: 'lg',
      showPracticeTimer: false,
    });
    await db.bookmarks.put({
      key: 'lesson:tgat1-l1',
      kind: 'lesson',
      targetId: 'tgat1-l1',
      exam: 'tgat1',
      titleTh: 'บทเรียนทดสอบ',
      createdAt: 1_700_000_000_000,
    });
    await db.srsCards.put({
      questionId: 'q-srs-1',
      exam: 'tgat2',
      topic: 'Spatial',
      subtopic: 'folding-rotation',
      box: 3,
      nextReviewAt: 1_700_500_000_000,
      lastReviewedAt: 1_700_000_000_000,
      wrongCount: 2,
      correctStreak: 2,
    });
    await db.lessonProgress.put({
      lessonId: 'tgat1-l1',
      exam: 'tgat1',
      completedAt: 1_700_000_000_000,
      checkQuizScore: 4,
      checkQuizTotal: 5,
    });
    await db.sessions.put({
      id: 'sess-rt-1',
      exam: 'tgat1',
      titleTh: 'TGAT1 Mock 1',
      mode: 'mock',
      status: 'completed',
      questionIds: ['tgat1-m1-qr-001'],
      currentIndex: 0,
      answers: { 'tgat1-m1-qr-001': { kind: 'single', choiceId: 'A' } },
      flaggedIds: [],
      timeLimitSec: 3600,
      remainingSec: 1200,
      startedAt: 1_700_000_000_000,
      lastSavedAt: 1_700_000_100_000,
      completedAt: 1_700_000_100_000,
      perItemMs: { 'tgat1-m1-qr-001': 15_000 },
    });
    await db.itemHistory.add({
      questionId: 'tgat1-m1-qr-001',
      exam: 'tgat1',
      part: 'speaking',
      section: 'question-response',
      topic: 'Greeting',
      subtopic: 'qr-social',
      answeredAt: 1_700_000_100_000,
      earned: 1,
      possible: 1,
      isCorrect: true,
      elapsedMs: 15_000,
    });

    const exported = await exportAllData();
    const json = JSON.stringify(exported);

    await resetAllData();
    expect(await db.bookmarks.count()).toBe(0);
    expect(await db.srsCards.count()).toBe(0);
    expect(await db.sessions.count()).toBe(0);
    expect(await db.itemHistory.count()).toBe(0);
    expect((await db.profile.get('default'))?.dailyGoal).toBe(20);

    await importAllData(json);
    expect((await db.profile.get('default'))?.dailyGoal).toBe(35);
    expect((await db.profile.get('default'))?.targetExams).toEqual(['tgat1', 'tpat1']);
    expect((await db.settings.get('default'))?.theme).toBe('dark');
    expect((await db.bookmarks.get('lesson:tgat1-l1'))?.titleTh).toBe('บทเรียนทดสอบ');
    expect((await db.srsCards.get('q-srs-1'))?.box).toBe(3);
    expect((await db.lessonProgress.get('tgat1-l1'))?.checkQuizScore).toBe(4);
    expect((await db.sessions.get('sess-rt-1'))?.titleTh).toBe('TGAT1 Mock 1');
    expect(await db.itemHistory.count()).toBe(1);
  });

  it('rejects invalid backup payloads without wiping existing data', async () => {
    await expect(importAllData('{"app":"wrong-app","schemaVersion":1}')).rejects.toThrow();
    await expect(importAllData('not valid json')).rejects.toThrow();
    // Tampered records inside matching envelope must fail strict schema validation before clearing DB
    await expect(
      importAllData(
        JSON.stringify({
          app: 'preppass-th',
          schemaVersion: 1,
          exportedAt: '2026-12-23T00:00:00.000Z',
          sessions: [{ bad: true }],
          itemHistory: [],
          srsCards: [],
          bookmarks: [],
          lessonProgress: [],
        }),
      ),
    ).rejects.toThrow();
    await expect(
      importAllData(
        JSON.stringify({
          app: 'preppass-th',
          schemaVersion: 1,
          exportedAt: '2026-12-23T00:00:00.000Z',
          sessions: [],
          itemHistory: [],
          srsCards: [{ questionId: 'x', box: 99 }],
          bookmarks: [],
          lessonProgress: [],
        }),
      ),
    ).rejects.toThrow();
    expect((await db.bookmarks.get('lesson:tgat1-l1'))?.titleTh).toBe('บทเรียนทดสอบ');
    expect((await db.sessions.get('sess-rt-1'))?.titleTh).toBe('TGAT1 Mock 1');
  });

  it('imports v1.0 profiles without alevelExamDate and round-trips v1.1 numeric/complex answers', async () => {
    await resetAllData();
    const v1Payload = {
      app: 'preppass-th',
      schemaVersion: 1,
      exportedAt: '2026-12-23T00:00:00.000Z',
      profile: {
        id: 'default',
        onboardingDone: true,
        targetExams: ['tgat1', 'alevel-math1'],
        examDate: '2027-12-12',
        dailyGoal: 25,
        targetScores: { tgat1: 80 },
        currentStreak: 2,
        longestStreak: 5,
        lastStudyDate: '2026-12-24',
      },
      sessions: [
        {
          id: 'sess-v11',
          exam: 'alevel-math1',
          titleTh: 'A-Level Math 1',
          mode: 'mock',
          status: 'completed',
          questionIds: ['q-num', 'q-cpx'],
          currentIndex: 1,
          answers: {
            'q-num': { kind: 'numeric', raw: '0012.50', value: 12.5 },
            'q-cpx': { kind: 'complex', choices: { '1': 'yes', '2': 'no', '3': 'yes' } },
          },
          flaggedIds: [],
          timeLimitSec: 5400,
          remainingSec: 100,
          startedAt: 1_700_000_000_000,
          lastSavedAt: 1_700_000_100_000,
          perItemMs: {},
        },
      ],
      itemHistory: [],
      srsCards: [],
      bookmarks: [],
      lessonProgress: [],
    };

    await importAllData(JSON.stringify(v1Payload));
    const prof = await db.profile.get('default');
    expect(prof?.alevelExamDate).toBe('2027-03-14');
    expect(prof?.targetScores['alevel-math1']).toBe(60);
    expect(prof?.targetScores.tgat1).toBe(80);

    const sess = await db.sessions.get('sess-v11');
    expect(sess?.answers['q-num']).toEqual({ kind: 'numeric', raw: '0012.50', value: 12.5 });
    expect(sess?.answers['q-cpx']).toEqual({
      kind: 'complex',
      choices: { '1': 'yes', '2': 'no', '3': 'yes' },
    });
  });
});
