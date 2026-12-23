import * as React from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, CardHeader, CardTitle, DisclaimerBanner } from '@/components/ui';
import { getAllBlueprints } from '@/data/registry';
import { STRINGS } from '@/lib/strings';
import { cn, getExamAccentClasses } from '@/lib/utils';

export default function DashboardPage(): React.ReactElement {
  const blueprints = getAllBlueprints();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge variant="brand" className="mb-2">
              {STRINGS.app.name}
            </Badge>
            <h1 className="text-2xl font-bold text-ink sm:text-3xl">
              {STRINGS.dashboard.greeting}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">{STRINGS.app.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/mock">{STRINGS.dashboard.quickMockCta}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/practice">{STRINGS.dashboard.quickPracticeCta}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink">{STRINGS.dashboard.progressByExam}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {blueprints.map((bp) => {
            const accent = getExamAccentClasses(bp.accentToken);
            return (
              <Card key={bp.exam} className={cn('border-l-4', accent.border)}>
                <CardHeader>
                  <div>
                    <Badge examAccent={bp.accentToken}>{bp.code}</Badge>
                    <CardTitle className="mt-2">{bp.titleTh}</CardTitle>
                    <p className="text-xs text-ink-muted">{bp.titleEn}</p>
                  </div>
                </CardHeader>
                <p className="text-xs text-ink-muted">
                  {bp.totalItems} {STRINGS.common.items} • {bp.totalTimeMin}{' '}
                  {STRINGS.common.minutes} • {bp.maxScore} {STRINGS.common.points}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
