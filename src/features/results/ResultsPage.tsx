import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function ResultsPage(): React.ReactElement {
  return <EmptyState title={STRINGS.results.title} />;
}
