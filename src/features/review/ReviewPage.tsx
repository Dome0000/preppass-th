import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function ReviewPage(): React.ReactElement {
  return <EmptyState title={STRINGS.review.title} description={STRINGS.review.subtitle} />;
}
