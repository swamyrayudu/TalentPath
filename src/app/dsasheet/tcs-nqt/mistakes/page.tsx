import React from 'react';
import type { Metadata } from 'next';

import { Mistakes } from '@/components/tcs-nqt/mistakes';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';

export const metadata: Metadata = { title: 'Your TCS NQT mistakes | TalentPath' };

export default function NqtMistakesPage() {
  return (
    <NqtShell crumbs={[{ label: 'Your mistakes' }]}>
      <PageHeading title="Your mistakes">
        The questions you answered wrong. Trying them again after a day or two is the quickest way to improve.
      </PageHeading>
      <Mistakes />
    </NqtShell>
  );
}
