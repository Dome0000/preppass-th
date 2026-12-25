import { z } from 'zod';

export const AccentTokenSchema = z.enum([
  'blue',
  'violet',
  'teal',
  'rose',
  'amber',
  'indigo',
  'emerald',
  'cyan',
  'orange',
  'fuchsia',
  'sky',
  'slate',
]);
export type AccentToken = z.infer<typeof AccentTokenSchema>;

export const ExamCategorySchema = z.enum(['tgat', 'tpat', 'alevel']);
export type ExamCategory = z.infer<typeof ExamCategorySchema>;

export const ReferenceSheetSchema = z.enum(['periodic-table']);
export type ReferenceSheet = z.infer<typeof ReferenceSheetSchema>;

export const ScoringModeSchema = z.enum([
  'mcq',
  'weighted-sjt',
  'linkage',
  'numeric-input',
  'complex-mcq',
]);
export type ScoringMode = z.infer<typeof ScoringModeSchema>;

export const BlueprintSubtopicSchema = z.object({
  id: z.string().min(1),
  titleTh: z.string().min(1),
  targetPracticeCount: z.number().int().positive(),
});

export const BlueprintSectionSchema = z.object({
  id: z.string().min(1),
  titleTh: z.string().min(1),
  itemCount: z.number().int().positive(),
  timeLimitMin: z.number().positive().optional(),
  choiceCount: z.number().int().min(0).max(5),
  scoringMode: ScoringModeSchema,
  pointsPerItem: z.number().positive().optional(),
  order: z.number().int().positive(),
  subtopics: z.array(BlueprintSubtopicSchema).min(1),
});

export const BlueprintPartSchema = z.object({
  id: z.string().min(1),
  titleTh: z.string().min(1),
  timeLimitMin: z.number().positive(),
  maxScore: z.number().positive(),
  order: z.number().int().positive(),
  sections: z.array(BlueprintSectionSchema).min(1),
});

export const ExamBlueprintSchema = z.object({
  exam: z.string().min(1),
  code: z.string().min(1),
  titleTh: z.string().min(1),
  titleEn: z.string().min(1),
  category: ExamCategorySchema.default('tgat'),
  accentToken: AccentTokenSchema,
  referenceSheet: ReferenceSheetSchema.optional(),
  totalItems: z.number().int().positive(),
  totalTimeMin: z.number().positive(),
  maxScore: z.number().positive(),
  officialScaleWeight: z
    .object({
      labelTh: z.string().min(1),
      maxWeightedScore: z.number().positive(),
    })
    .optional(),
  combinedGroup: z
    .object({
      id: z.string().min(1),
      titleTh: z.string().min(1),
      totalTimeMin: z.number().positive(),
    })
    .optional(),
  linkageScoring: z
    .object({
      wrongCodePenaltyRatio: z.number().min(0).max(1),
    })
    .optional(),
  coverageReady: z.boolean(),
  source: z.string().min(1),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.array(z.string()).optional(),
  parts: z.array(BlueprintPartSchema).min(1),
});

export type ExamBlueprint = z.infer<typeof ExamBlueprintSchema>;
export type BlueprintPart = z.infer<typeof BlueprintPartSchema>;
export type BlueprintSection = z.infer<typeof BlueprintSectionSchema>;
export type ExamId =
  | 'tgat1'
  | 'tgat2'
  | 'tgat3'
  | 'tpat1'
  | 'tpat5'
  | 'alevel-math1'
  | 'alevel-eng'
  | 'alevel-soc'
  | 'alevel-thai'
  | 'alevel-sci'
  | 'alevel-chem'
  | 'alevel-bio'
  | (string & {});

export const ChoiceSchema = z
  .object({
    id: z.string().min(1),
    text: z.string().optional(),
    svg: z.string().optional(),
    svgAltTh: z.string().optional(),
  })
  .refine((c) => Boolean(c.text || c.svg), {
    message: 'Choice must have either text or svg',
  });
export type Choice = z.infer<typeof ChoiceSchema>;

export const ExplanationSchema = z.object({
  summary: z.string().min(1),
  distractors: z.record(z.string(), z.string()),
});
export type Explanation = z.infer<typeof ExplanationSchema>;

const BaseQuestionSchema = z.object({
  id: z.string().min(3),
  exam: z.string().min(1),
  pool: z.enum(['practice', 'mock']),
  mockSetId: z.string().min(1).optional(),
  part: z.string().min(1),
  section: z.string().min(1),
  topic: z.string().min(1),
  subtopic: z.string().min(1),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  explanation: ExplanationSchema,
  tips: z.array(z.string()),
  tags: z.array(z.string()),
  estimatedSeconds: z.number().int().positive(),
  source: z.literal('original'),
  version: z.number().int().positive(),
});

export const McqQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('mcq'),
  stem: z.string().min(1),
  choices: z.array(ChoiceSchema).min(4).max(5),
  answer: z.string().min(1),
});

export const PassageSubQuestionSchema = z.object({
  id: z.string().min(1),
  stem: z.string().min(1),
  choices: z.array(ChoiceSchema).min(4).max(5),
  answer: z.string().min(1).optional(),
  weights: z.record(z.string(), z.number().min(0)).optional(),
  maxWeight: z.number().positive().optional(),
  explanation: ExplanationSchema,
});
export type PassageSubQuestion = z.infer<typeof PassageSubQuestionSchema>;

export const PassageGroupQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('passage-group'),
  stimulus: z.object({
    title: z.string().optional(),
    kind: z.enum(['passage', 'dialogue', 'table', 'chart']),
    body: z.string().min(1),
    svg: z.string().optional(),
  }),
  subQuestions: z.array(PassageSubQuestionSchema).min(1),
});

export const FigureMcqQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('figure-mcq'),
  stem: z.string().min(1),
  figureSvg: z.string().min(10),
  figureAltTh: z.string().min(3),
  choices: z.array(ChoiceSchema).min(4).max(5),
  answer: z.string().min(1),
});

export const WeightedSjtQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('weighted-sjt'),
  stem: z.string().min(1),
  choices: z.array(ChoiceSchema).min(4).max(5),
  weights: z.record(z.string(), z.number().min(0)),
  maxWeight: z.number().positive(),
  bestChoiceId: z.string().min(1),
  multiSelect: z.boolean().optional(),
  correctChoiceIds: z.array(z.string().min(1)).optional(),
});

export const LinkageCodeRelationSchema = z.enum(['A', 'D', 'F', 'H']);
export type LinkageCodeRelation = z.infer<typeof LinkageCodeRelationSchema>;

export const LinkageLinkSchema = z.object({
  target: z.string().regex(/^(\d{2}|99)$/),
  relation: LinkageCodeRelationSchema,
});
export type LinkageLink = z.infer<typeof LinkageLinkSchema>;

export const LinkageQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('linkage'),
  passageTitle: z.string().min(1),
  passageMarked: z.string().min(20),
  statements: z
    .array(
      z.object({
        code: z.string().regex(/^\d{2}$/),
        text: z.string().min(1),
      }),
    )
    .min(4)
    .max(25),
  answerKey: z.record(z.string(), z.array(LinkageLinkSchema).min(1).max(4)),
});

export const NumericInputQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('numeric-input'),
  stem: z.string().min(1),
  figureSvg: z.string().min(10).optional(),
  figureAltTh: z.string().min(3).optional(),
  answerValue: z.number().min(0).max(9999.99),
  tolerance: z.number().min(0).max(1).optional(),
  unitTh: z.string().min(1).optional(),
  decimalPlaces: z.number().int().min(0).max(2).optional(),
  minValue: z.number().min(0).optional(),
  maxValue: z.number().max(9999.99).optional(),
});

export const ComplexMcqStatementSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  answer: z.enum(['yes', 'no']),
});
export type ComplexMcqStatement = z.infer<typeof ComplexMcqStatementSchema>;

export const ComplexMcqQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal('complex-mcq'),
  stem: z.string().min(1),
  figureSvg: z.string().min(10).optional(),
  figureAltTh: z.string().min(3).optional(),
  statements: z.array(ComplexMcqStatementSchema).length(3),
});

export const QuestionSchema = z.discriminatedUnion('type', [
  McqQuestionSchema,
  PassageGroupQuestionSchema,
  FigureMcqQuestionSchema,
  WeightedSjtQuestionSchema,
  LinkageQuestionSchema,
  NumericInputQuestionSchema,
  ComplexMcqQuestionSchema,
]);

export type Question = z.infer<typeof QuestionSchema>;
export type McqQuestion = z.infer<typeof McqQuestionSchema>;
export type PassageGroupQuestion = z.infer<typeof PassageGroupQuestionSchema>;
export type FigureMcqQuestion = z.infer<typeof FigureMcqQuestionSchema>;
export type WeightedSjtQuestion = z.infer<typeof WeightedSjtQuestionSchema>;
export type LinkageQuestion = z.infer<typeof LinkageQuestionSchema>;
export type NumericInputQuestion = z.infer<typeof NumericInputQuestionSchema>;
export type ComplexMcqQuestion = z.infer<typeof ComplexMcqQuestionSchema>;

export const LessonFrontmatterSchema = z.object({
  id: z.string().min(3),
  exam: z.string().min(1),
  part: z.string().min(1),
  section: z.string().min(1),
  topic: z.string().min(1),
  titleTh: z.string().min(2),
  summaryTh: z.string().min(5),
  estimatedMin: z.number().int().positive(),
  keyTakeaways: z.array(z.string().min(1)).min(1),
  commonTraps: z.array(z.string().min(1)).min(1),
  checkQuizIds: z.array(z.string().min(1)).min(1),
});

export const LessonSchema = LessonFrontmatterSchema.extend({
  bodyMarkdown: z.string().min(20),
});
export type Lesson = z.infer<typeof LessonSchema>;

/** User answers stored per question ID */
export type QuestionAnswer =
  | { kind: 'single'; choiceId: string }
  | { kind: 'multi'; choiceIds: string[] }
  | { kind: 'passage'; subAnswers: Record<string, string> }
  | { kind: 'linkage'; links: Record<string, LinkageLink[]> }
  | { kind: 'numeric'; raw: string; value: number | null }
  | { kind: 'complex'; choices: Record<string, 'yes' | 'no'> };

export const UserProfileSchema = z.object({
  id: z.literal('default'),
  onboardingDone: z.boolean(),
  targetExams: z.array(z.string()),
  examDate: z.string(), // YYYY-MM-DD (TGAT / TPAT)
  alevelExamDate: z.string().optional(), // YYYY-MM-DD (A-Level)
  dailyGoal: z.number().int().min(5).max(200),
  targetScores: z.record(z.string(), z.number().min(0).max(300)),
  currentStreak: z.number().int().min(0),
  longestStreak: z.number().int().min(0),
  lastStudyDate: z.string().nullable(),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

export const UserSettingsSchema = z.object({
  id: z.literal('default'),
  theme: z.enum(['light', 'dark', 'system']),
  fontSize: z.enum(['sm', 'md', 'lg']),
  showPracticeTimer: z.boolean(),
});
export type UserSettings = z.infer<typeof UserSettingsSchema>;

export interface SectionScoreBreakdown {
  sectionId: string;
  sectionTitleTh: string;
  earned: number;
  possible: number;
  scaled100: number;
  correctCount: number;
  totalCount: number;
  avgSecondsPerItem: number;
}

export interface TopicScoreBreakdown {
  topic: string;
  subtopic: string;
  earned: number;
  possible: number;
  accuracyPct: number;
  count: number;
}

export interface ScoreSummary {
  rawEarned: number;
  rawPossible: number;
  scaled100: number;
  officialScore: number;
  officialMaxScore: number;
  weightedQuotaScore?: { labelTh: string; score: number; maxScore: number };
  estimatedTScore?: {
    tScore: number;
    percentile: number;
    benchmarkYear: string;
  };
  totalElapsedSec: number;
  avgSecondsPerItem: number;
  answeredCount: number;
  totalQuestions: number;
  sectionBreakdown: SectionScoreBreakdown[];
  topicBreakdown: TopicScoreBreakdown[];
  itemScores: Record<string, { earned: number; possible: number; isFullCredit: boolean }>;
}

export interface ExamSessionRecord {
  id: string;
  exam: ExamId;
  titleTh: string;
  mode: 'practice' | 'mock' | 'combined-mock' | 'custom-mock' | 'review';
  partId?: string;
  mockSetId?: string;
  status: 'in_progress' | 'completed';
  questionIds: string[];
  currentIndex: number;
  answers: Record<string, QuestionAnswer>;
  flaggedIds: string[];
  timeLimitSec: number | null;
  remainingSec: number | null;
  startedAt: number;
  lastSavedAt: number;
  completedAt?: number;
  perItemMs: Record<string, number>;
  scoreSummary?: ScoreSummary;
}

export interface ItemHistoryRecord {
  id?: number;
  questionId: string;
  exam: ExamId;
  part: string;
  section: string;
  topic: string;
  subtopic: string;
  answeredAt: number;
  earned: number;
  possible: number;
  isCorrect: boolean;
  elapsedMs: number;
}

export interface SrsCardRecord {
  questionId: string;
  exam: ExamId;
  topic: string;
  subtopic: string;
  box: 1 | 2 | 3 | 4 | 5;
  nextReviewAt: number;
  lastReviewedAt: number;
  wrongCount: number;
  correctStreak: number;
}

export interface BookmarkRecord {
  key: string; // "question:<id>" | "lesson:<id>"
  kind: 'question' | 'lesson';
  targetId: string;
  exam: ExamId;
  titleTh: string;
  createdAt: number;
}

export interface LessonProgressRecord {
  lessonId: string;
  exam: ExamId;
  completedAt: number;
  checkQuizScore?: number;
  checkQuizTotal?: number;
}

export const QuestionAnswerSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('single'), choiceId: z.string() }),
  z.object({ kind: z.literal('multi'), choiceIds: z.array(z.string()) }),
  z.object({ kind: z.literal('passage'), subAnswers: z.record(z.string(), z.string()) }),
  z.object({ kind: z.literal('linkage'), links: z.record(z.string(), z.array(LinkageLinkSchema)) }),
  z.object({ kind: z.literal('numeric'), raw: z.string(), value: z.number().nullable() }),
  z.object({ kind: z.literal('complex'), choices: z.record(z.string(), z.enum(['yes', 'no'])) }),
]);

export const ScoreSummarySchema = z.object({
  rawEarned: z.number(),
  rawPossible: z.number(),
  scaled100: z.number(),
  officialScore: z.number(),
  officialMaxScore: z.number(),
  weightedQuotaScore: z
    .object({ labelTh: z.string(), score: z.number(), maxScore: z.number() })
    .optional(),
  estimatedTScore: z
    .object({ tScore: z.number(), percentile: z.number(), benchmarkYear: z.string() })
    .optional(),
  totalElapsedSec: z.number(),
  avgSecondsPerItem: z.number(),
  answeredCount: z.number(),
  totalQuestions: z.number(),
  sectionBreakdown: z.array(
    z.object({
      sectionId: z.string(),
      sectionTitleTh: z.string(),
      earned: z.number(),
      possible: z.number(),
      scaled100: z.number(),
      correctCount: z.number(),
      totalCount: z.number(),
      avgSecondsPerItem: z.number(),
    }),
  ),
  topicBreakdown: z.array(
    z.object({
      topic: z.string(),
      subtopic: z.string(),
      earned: z.number(),
      possible: z.number(),
      accuracyPct: z.number(),
      count: z.number(),
    }),
  ),
  itemScores: z.record(
    z.string(),
    z.object({ earned: z.number(), possible: z.number(), isFullCredit: z.boolean() }),
  ),
});

export const ExamSessionRecordSchema = z.object({
  id: z.string().min(1),
  exam: z.string().min(1),
  titleTh: z.string(),
  mode: z.enum(['practice', 'mock', 'combined-mock', 'custom-mock', 'review']),
  partId: z.string().optional(),
  mockSetId: z.string().optional(),
  status: z.enum(['in_progress', 'completed']),
  questionIds: z.array(z.string()),
  currentIndex: z.number().int().min(0),
  answers: z.record(z.string(), QuestionAnswerSchema),
  flaggedIds: z.array(z.string()),
  timeLimitSec: z.number().nullable(),
  remainingSec: z.number().nullable(),
  startedAt: z.number(),
  lastSavedAt: z.number(),
  completedAt: z.number().optional(),
  perItemMs: z.record(z.string(), z.number()),
  scoreSummary: ScoreSummarySchema.optional(),
});

export const ItemHistoryRecordSchema = z.object({
  id: z.number().optional(),
  questionId: z.string().min(1),
  exam: z.string().min(1),
  part: z.string(),
  section: z.string(),
  topic: z.string(),
  subtopic: z.string(),
  answeredAt: z.number(),
  earned: z.number(),
  possible: z.number(),
  isCorrect: z.boolean(),
  elapsedMs: z.number(),
});

export const SrsCardRecordSchema = z.object({
  questionId: z.string().min(1),
  exam: z.string().min(1),
  topic: z.string(),
  subtopic: z.string(),
  box: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  nextReviewAt: z.number(),
  lastReviewedAt: z.number(),
  wrongCount: z.number().int().min(0),
  correctStreak: z.number().int().min(0),
});

export const BookmarkRecordSchema = z.object({
  key: z.string().min(1),
  kind: z.enum(['question', 'lesson']),
  targetId: z.string().min(1),
  exam: z.string().min(1),
  titleTh: z.string(),
  createdAt: z.number(),
});

export const LessonProgressRecordSchema = z.object({
  lessonId: z.string().min(1),
  exam: z.string().min(1),
  completedAt: z.number(),
  checkQuizScore: z.number().optional(),
  checkQuizTotal: z.number().optional(),
});

export const BackupPayloadSchema = z.object({
  app: z.literal('preppass-th'),
  schemaVersion: z.number().int().positive(),
  exportedAt: z.string(),
  profile: UserProfileSchema.optional(),
  settings: UserSettingsSchema.optional(),
  sessions: z.array(ExamSessionRecordSchema),
  itemHistory: z.array(ItemHistoryRecordSchema),
  srsCards: z.array(SrsCardRecordSchema),
  bookmarks: z.array(BookmarkRecordSchema),
  lessonProgress: z.array(LessonProgressRecordSchema),
});
export type BackupPayload = z.infer<typeof BackupPayloadSchema>;
