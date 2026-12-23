import Dexie, { type Table } from 'dexie';
import type {
  BackupPayload,
  BookmarkRecord,
  ExamSessionRecord,
  ItemHistoryRecord,
  LessonProgressRecord,
  SrsCardRecord,
  UserProfile,
  UserSettings,
} from './schema';
import { getTodayIsoDate } from './utils';

export const DEFAULT_PROFILE: UserProfile = {
  id: 'default',
  onboardingDone: false,
  targetExams: ['tgat1', 'tgat2', 'tgat3'],
  examDate: '2027-12-12',
  dailyGoal: 20,
  targetScores: {
    tgat1: 70,
    tgat2: 70,
    tgat3: 75,
    tpat1: 200,
    tpat5: 75,
  },
  currentStreak: 0,
  longestStreak: 0,
  lastStudyDate: null,
};

export const DEFAULT_SETTINGS: UserSettings = {
  id: 'default',
  theme: 'system',
  fontSize: 'md',
  showPracticeTimer: true,
};

class PrepPassDB extends Dexie {
  profile!: Table<UserProfile, string>;
  settings!: Table<UserSettings, string>;
  sessions!: Table<ExamSessionRecord, string>;
  itemHistory!: Table<ItemHistoryRecord, number>;
  srsCards!: Table<SrsCardRecord, string>;
  bookmarks!: Table<BookmarkRecord, string>;
  lessonProgress!: Table<LessonProgressRecord, string>;

  constructor() {
    super('PrepPassTH_DB');
    this.version(1).stores({
      profile: 'id',
      settings: 'id',
      sessions: 'id, exam, mode, status, startedAt, completedAt',
      itemHistory: '++id, questionId, exam, subtopic, answeredAt, isCorrect',
      srsCards: 'questionId, exam, box, nextReviewAt',
      bookmarks: 'key, kind, exam, createdAt',
      lessonProgress: 'lessonId, exam, completedAt',
    });
  }
}

export const db = new PrepPassDB();

export async function getOrCreateProfile(): Promise<UserProfile> {
  const existing = await db.profile.get('default');
  if (existing) return existing;
  await db.profile.put(DEFAULT_PROFILE);
  return DEFAULT_PROFILE;
}

export async function getOrCreateSettings(): Promise<UserSettings> {
  const existing = await db.settings.get('default');
  if (existing) return existing;
  await db.settings.put(DEFAULT_SETTINGS);
  return DEFAULT_SETTINGS;
}

export async function recordStudyActivityStreak(): Promise<UserProfile> {
  const profile = await getOrCreateProfile();
  const today = getTodayIsoDate();
  if (profile.lastStudyDate === today) {
    return profile;
  }

  let nextStreak = 1;
  if (profile.lastStudyDate) {
    const prev = new Date(`${profile.lastStudyDate}T00:00:00`);
    const curr = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      nextStreak = profile.currentStreak + 1;
    }
  }

  const updated: UserProfile = {
    ...profile,
    currentStreak: nextStreak,
    longestStreak: Math.max(profile.longestStreak, nextStreak),
    lastStudyDate: today,
  };
  await db.profile.put(updated);
  return updated;
}

export async function exportAllData(): Promise<BackupPayload> {
  const [profile, settings, sessions, itemHistory, srsCards, bookmarks, lessonProgress] =
    await Promise.all([
      db.profile.get('default'),
      db.settings.get('default'),
      db.sessions.toArray(),
      db.itemHistory.toArray(),
      db.srsCards.toArray(),
      db.bookmarks.toArray(),
      db.lessonProgress.toArray(),
    ]);

  return {
    app: 'preppass-th',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profile,
    settings,
    sessions,
    itemHistory,
    srsCards,
    bookmarks,
    lessonProgress,
  };
}

export async function importAllData(rawJson: string): Promise<void> {
  const { BackupPayloadSchema } = await import('./schema');
  const parsedJson: unknown = JSON.parse(rawJson);
  const payload = BackupPayloadSchema.parse(parsedJson);

  await db.transaction(
    'rw',
    [
      db.profile,
      db.settings,
      db.sessions,
      db.itemHistory,
      db.srsCards,
      db.bookmarks,
      db.lessonProgress,
    ],
    async () => {
      await Promise.all([
        db.profile.clear(),
        db.settings.clear(),
        db.sessions.clear(),
        db.itemHistory.clear(),
        db.srsCards.clear(),
        db.bookmarks.clear(),
        db.lessonProgress.clear(),
      ]);

      if (payload.profile) await db.profile.put(payload.profile);
      if (payload.settings) await db.settings.put(payload.settings);
      if (payload.sessions.length) {
        await db.sessions.bulkPut(payload.sessions as ExamSessionRecord[]);
      }
      if (payload.itemHistory.length) {
        await db.itemHistory.bulkPut(payload.itemHistory as ItemHistoryRecord[]);
      }
      if (payload.srsCards.length) {
        await db.srsCards.bulkPut(payload.srsCards as SrsCardRecord[]);
      }
      if (payload.bookmarks.length) {
        await db.bookmarks.bulkPut(payload.bookmarks as BookmarkRecord[]);
      }
      if (payload.lessonProgress.length) {
        await db.lessonProgress.bulkPut(payload.lessonProgress as LessonProgressRecord[]);
      }
    },
  );
}

export async function resetAllData(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.profile,
      db.settings,
      db.sessions,
      db.itemHistory,
      db.srsCards,
      db.bookmarks,
      db.lessonProgress,
    ],
    async () => {
      await Promise.all([
        db.profile.clear(),
        db.settings.clear(),
        db.sessions.clear(),
        db.itemHistory.clear(),
        db.srsCards.clear(),
        db.bookmarks.clear(),
        db.lessonProgress.clear(),
      ]);
      await db.profile.put(DEFAULT_PROFILE);
      await db.settings.put(DEFAULT_SETTINGS);
    },
  );
}
