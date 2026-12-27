import React from 'react';
import type { Metadata } from 'next';

import { Report } from '@/components/tcs-nqt/report';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';

export const metadata: Metadata = { title: 'Your TCS NQT report | TalentPath' };

export default function NqtReportPage() {
  return (
    <NqtShell crumbs={[{ label: 'Your report' }]}>
      <PageHeading title="Your report">
        Which sections and topics are weak, and what to practise next. It adds up every paper and section test you finish.
      </PageHeading>
      <Report />
    </NqtShell>
  );
}
