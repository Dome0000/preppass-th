import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function SettingsPage(): React.ReactElement {
  return <EmptyState title={STRINGS.settings.title} description={STRINGS.settings.dataDesc} />;
}
