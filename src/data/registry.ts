import tgat1Blueprint from './blueprints/tgat1.json';
import tgat2Blueprint from './blueprints/tgat2.json';
import tgat3Blueprint from './blueprints/tgat3.json';
import tpat1Blueprint from './blueprints/tpat1.json';
import tpat5Blueprint from './blueprints/tpat5.json';
import benchmarksData from './benchmarks.json';
import type { ExamBlueprint, ExamId, Lesson, Question } from '../lib/schema';

export interface ExamContentPack {
  exam: ExamId;
  practice: Question[];
  mocks: Record<
    string,
    { id: string; titleTh: string; descriptionTh: string; questions: Question[] }
  >;
  lessons: Lesson[];
}

export interface ExamRegistryEntry {
  exam: ExamId;
  blueprint: ExamBlueprint;
  loadContent: () => Promise<ExamContentPack>;
}

const packCache = new Map<ExamId, Promise<ExamContentPack>>();
const lessonCache = new Map<ExamId, Promise<Lesson[]>>();

/**
 * Single data-only plug-in registry for exams.
 * Adding TPAT2–4 or A-Level later requires ONLY:
 * 1) Adding src/data/blueprints/<exam>.json
 * 2) Adding src/content/<exam>/index.ts
 * 3) Appending one entry here.
 */
export const EXAM_REGISTRY: ExamRegistryEntry[] = [
  {
    exam: 'tgat1',
    blueprint: tgat1Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tgat1/index').then((m) => m.tgat1Pack),
  },
  {
    exam: 'tgat2',
    blueprint: tgat2Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tgat2/index').then((m) => m.tgat2Pack),
  },
  {
    exam: 'tgat3',
    blueprint: tgat3Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tgat3/index').then((m) => m.tgat3Pack),
  },
  {
    exam: 'tpat1',
    blueprint: tpat1Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tpat1/index').then((m) => m.tpat1Pack),
  },
  {
    exam: 'tpat5',
    blueprint: tpat5Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tpat5/index').then((m) => m.tpat5Pack),
  },
];

export const BENCHMARKS = benchmarksData as Record<
  string,
  {
    yearLabel: string;
    mean: number;
    sd: number;
    maxScore: number;
    parts?: Record<string, { mean: number; sd: number; maxScore: number }>;
  }
>;

export function getBlueprint(exam: ExamId): ExamBlueprint | undefined {
  return EXAM_REGISTRY.find((entry) => entry.exam === exam)?.blueprint;
}

export function getAllBlueprints(): ExamBlueprint[] {
  return EXAM_REGISTRY.map((entry) => entry.blueprint);
}

export function getSubtopicTitleTh(exam: ExamId, subtopicId: string): string | undefined {
  const bp = getBlueprint(exam);
  if (!bp) return undefined;
  for (const part of bp.parts) {
    for (const sec of part.sections) {
      const found = sec.subtopics.find((sub) => sub.id === subtopicId);
      if (found) return found.titleTh;
    }
  }
  return undefined;
}

export function getSubtopicTitleById(subtopicId: string): string | undefined {
  for (const bp of getAllBlueprints()) {
    if (
      bp.parts.some((part) =>
        part.sections.some((sec) => sec.subtopics.some((sub) => sub.id === subtopicId)),
      )
    ) {
      return getSubtopicTitleTh(bp.exam, subtopicId);
    }
  }
  return undefined;
}

export function loadExamContent(exam: ExamId): Promise<ExamContentPack> {
  const cached = packCache.get(exam);
  if (cached) return cached;
  const entry = EXAM_REGISTRY.find((e) => e.exam === exam);
  if (!entry) {
    return Promise.reject(new Error(`Unknown exam: ${exam}`));
  }
  const promise = entry.loadContent();
  packCache.set(exam, promise);
  return promise;
}

export async function loadMultipleExamContents(exams: ExamId[]): Promise<ExamContentPack[]> {
  return Promise.all(exams.map((exam) => loadExamContent(exam)));
}

/** Loads only lesson modules for an exam (without its question banks). */
export function loadExamLessons(exam: ExamId): Promise<Lesson[]> {
  const cached = lessonCache.get(exam);
  if (cached) return cached;
  let promise: Promise<Lesson[]>;
  switch (exam) {
    case 'tgat1':
      promise = import('../content/tgat1/lessons').then((m) => m.tgat1Lessons);
      break;
    case 'tgat2':
      promise = import('../content/tgat2/lessons').then((m) => m.tgat2Lessons);
      break;
    case 'tgat3':
      promise = import('../content/tgat3/lessons').then((m) => m.tgat3Lessons);
      break;
    case 'tpat1':
      promise = import('../content/tpat1/lessons').then((m) => m.tpat1Lessons);
      break;
    case 'tpat5':
      promise = import('../content/tpat5/lessons').then((m) => m.tpat5Lessons);
      break;
    default:
      return Promise.reject(new Error(`Unknown exam: ${exam}`));
  }
  lessonCache.set(exam, promise);
  return promise;
}

export async function loadAllExamLessons(): Promise<Lesson[]> {
  const groups = await Promise.all(EXAM_REGISTRY.map((e) => loadExamLessons(e.exam)));
  return groups.flat();
}

export async function loadAllExamContents(): Promise<ExamContentPack[]> {
  return loadMultipleExamContents(EXAM_REGISTRY.map((e) => e.exam));
}
