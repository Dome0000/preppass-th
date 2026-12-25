import alevelBioBlueprint from './blueprints/alevel-bio.json';
import alevelChemBlueprint from './blueprints/alevel-chem.json';
import alevelEngBlueprint from './blueprints/alevel-eng.json';
import alevelMath1Blueprint from './blueprints/alevel-math1.json';
import alevelSciBlueprint from './blueprints/alevel-sci.json';
import alevelSocBlueprint from './blueprints/alevel-soc.json';
import alevelThaiBlueprint from './blueprints/alevel-thai.json';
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
  loadLessons: () => Promise<Lesson[]>;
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
    loadLessons: () => import('../content/tgat1/lessons').then((m) => m.tgat1Lessons),
  },
  {
    exam: 'tgat2',
    blueprint: tgat2Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tgat2/index').then((m) => m.tgat2Pack),
    loadLessons: () => import('../content/tgat2/lessons').then((m) => m.tgat2Lessons),
  },
  {
    exam: 'tgat3',
    blueprint: tgat3Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tgat3/index').then((m) => m.tgat3Pack),
    loadLessons: () => import('../content/tgat3/lessons').then((m) => m.tgat3Lessons),
  },
  {
    exam: 'tpat1',
    blueprint: tpat1Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tpat1/index').then((m) => m.tpat1Pack),
    loadLessons: () => import('../content/tpat1/lessons').then((m) => m.tpat1Lessons),
  },
  {
    exam: 'tpat5',
    blueprint: tpat5Blueprint as ExamBlueprint,
    loadContent: () => import('../content/tpat5/index').then((m) => m.tpat5Pack),
    loadLessons: () => import('../content/tpat5/lessons').then((m) => m.tpat5Lessons),
  },
  {
    exam: 'alevel-math1',
    blueprint: alevelMath1Blueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-math1/index').then((m) => m.alevelMath1Pack),
    loadLessons: () => import('../content/alevel-math1/lessons').then((m) => m.alevelMath1Lessons),
  },
  {
    exam: 'alevel-eng',
    blueprint: alevelEngBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-eng/index').then((m) => m.alevelEngPack),
    loadLessons: () => import('../content/alevel-eng/lessons').then((m) => m.alevelEngLessons),
  },
  {
    exam: 'alevel-soc',
    blueprint: alevelSocBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-soc/index').then((m) => m.alevelSocPack),
    loadLessons: () => import('../content/alevel-soc/lessons').then((m) => m.alevelSocLessons),
  },
  {
    exam: 'alevel-thai',
    blueprint: alevelThaiBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-thai/index').then((m) => m.alevelThaiPack),
    loadLessons: () => import('../content/alevel-thai/lessons').then((m) => m.alevelThaiLessons),
  },
  {
    exam: 'alevel-sci',
    blueprint: alevelSciBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-sci/index').then((m) => m.alevelSciPack),
    loadLessons: () => import('../content/alevel-sci/lessons').then((m) => m.alevelSciLessons),
  },
  {
    exam: 'alevel-chem',
    blueprint: alevelChemBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-chem/index').then((m) => m.alevelChemPack),
    loadLessons: () => import('../content/alevel-chem/lessons').then((m) => m.alevelChemLessons),
  },
  {
    exam: 'alevel-bio',
    blueprint: alevelBioBlueprint as ExamBlueprint,
    loadContent: () => import('../content/alevel-bio/index').then((m) => m.alevelBioPack),
    loadLessons: () => import('../content/alevel-bio/lessons').then((m) => m.alevelBioLessons),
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
  const entry = EXAM_REGISTRY.find((e) => e.exam === exam);
  if (!entry) {
    return Promise.reject(new Error(`Unknown exam: ${exam}`));
  }
  const promise = entry.loadLessons();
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
