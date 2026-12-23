import * as React from 'react';
import { EmptyState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

export default function LessonReaderPage(): React.ReactElement {
  return <EmptyState title={STRINGS.learn.title} description={STRINGS.learn.emptyLessons} />;
}
