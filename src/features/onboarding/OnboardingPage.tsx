import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function OnboardingPage(): React.ReactElement {
  return <EmptyState title={STRINGS.onboarding.title} description={STRINGS.onboarding.subtitle} />;
}
