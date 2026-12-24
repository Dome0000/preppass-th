import type { ExamSessionRecord, ScoreSummary } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { formatDurationClock, formatThaiDate } from '@/lib/utils';

export function downloadResultCardPng(
  session: ExamSessionRecord,
  summary: ScoreSummary,
  examCode: string,
): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm paper background
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top Indigo header banner
  ctx.fillStyle = '#3730A3';
  ctx.fillRect(0, 0, canvas.width, 320);

  ctx.fillStyle = '#E0E7FF';
  ctx.font = '600 32px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(`${STRINGS.app.name} • ${STRINGS.results.shareCardTopTag}`, 72, 105);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 54px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(examCode, 72, 185);

  ctx.fillStyle = '#C7D2FE';
  ctx.font = '500 30px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(session.titleTh.slice(0, 42), 72, 245);

  // Main white score card
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(72, 370, 936, 440, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = '600 30px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(STRINGS.results.scaled100, 120, 445);

  const scoreText = `${summary.scaled100}`;
  ctx.fillStyle = '#4338CA';
  ctx.font = '800 132px Inter, sans-serif';
  ctx.fillText(scoreText, 120, 595);
  const scoreWidth = ctx.measureText(scoreText).width;

  ctx.fillStyle = '#64748B';
  ctx.font = '600 44px Inter, sans-serif';
  ctx.fillText('/ 100', 120 + scoreWidth + 24, 595);

  ctx.fillStyle = '#0F172A';
  ctx.font = '500 30px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(
    `${STRINGS.results.rawScore}: ${summary.rawEarned} / ${summary.rawPossible}   •   ${STRINGS.results.officialScore}: ${summary.officialScore} / ${summary.officialMaxScore}`,
    120,
    685,
  );

  if (summary.estimatedTScore) {
    ctx.fillStyle = '#0F766E';
    ctx.font = '600 30px "IBM Plex Sans Thai", Inter, sans-serif';
    ctx.fillText(
      `${STRINGS.results.shareCardTScoreLabel}: ${summary.estimatedTScore.tScore} (${STRINGS.results.shareCardPercentilePrefix} ${summary.estimatedTScore.percentile}) • ${summary.estimatedTScore.benchmarkYear}`,
      120,
      745,
    );
  }

  // Timing & Date block
  ctx.fillStyle = '#F1F5F9';
  ctx.beginPath();
  ctx.roundRect(72, 850, 936, 180, 24);
  ctx.fill();

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 30px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(
    `${STRINGS.results.totalTimeUsed}: ${formatDurationClock(summary.totalElapsedSec)}   •   ${STRINGS.results.pacingTitle}: ${summary.avgSecondsPerItem} ${STRINGS.results.pacingUnit}`,
    120,
    925,
  );

  ctx.fillStyle = '#475569';
  ctx.font = '500 26px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(formatThaiDate(new Date(session.completedAt ?? Date.now()).toISOString()), 120, 985);

  // Footer disclaimer
  ctx.fillStyle = '#64748B';
  ctx.font = '400 24px "IBM Plex Sans Thai", Inter, sans-serif';
  ctx.fillText(STRINGS.app.disclaimerShort, 72, 1260);

  const link = document.createElement('a');
  link.download = `preppass-th-${session.exam}-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
