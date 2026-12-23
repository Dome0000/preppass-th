import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function MockRunnerPage(): React.ReactElement {
  return <EmptyState title={STRINGS.mock.focusHeaderTitle} description={STRINGS.mock.subtitle} />;
}
