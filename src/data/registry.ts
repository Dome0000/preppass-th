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

export async function loadAllExamContents(): Promise<ExamContentPack[]> {
  return loadMultipleExamContents(EXAM_REGISTRY.map((e) => e.exam));
}
