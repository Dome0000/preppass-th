import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function MockHubPage(): React.ReactElement {
  return <EmptyState title={STRINGS.mock.title} description={STRINGS.mock.subtitle} />;
}
