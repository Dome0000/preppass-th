import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function PracticePage(): React.ReactElement {
  return <EmptyState title={STRINGS.practice.title} description={STRINGS.practice.subtitle} />;
}
