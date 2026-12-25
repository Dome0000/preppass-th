import type { UserProfile, UserSettings } from './schema';

export const DEFAULT_PROFILE: UserProfile = {
  id: 'default',
  onboardingDone: false,
  targetExams: ['tgat1', 'tgat2', 'tgat3'],
  examDate: '2027-12-12',
  alevelExamDate: '2027-03-14',
  dailyGoal: 20,
  targetScores: {
    tgat1: 70,
    tgat2: 70,
    tgat3: 75,
    tpat1: 200,
    tpat5: 75,
    'alevel-math1': 60,
    'alevel-eng': 70,
    'alevel-soc': 65,
    'alevel-thai': 70,
    'alevel-sci': 65,
    'alevel-chem': 60,
    'alevel-bio': 65,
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
