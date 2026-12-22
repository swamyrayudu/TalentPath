import React from 'react';
import type { Metadata } from 'next';

import { CodingSheet } from '@/components/tcs-nqt/coding-sheet';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { INFY, INFY_SHEET, SLOTS, sheetKey } from '@/lib/infosys';

export const metadata: Metadata = { title: 'Infosys SP and DSE practice sheet | TalentPath' };

export default function InfosysPracticePage() {
  return (
    <NqtShell exam={INFY} crumbs={[{ label: 'Practice sheet' }]}>
      <PageHeading title="Practice sheet">
        Learn each topic on LeetCode and GeeksforGeeks. Click a problem to solve it on its own site, then come back and
        tick the circle.
      </PageHeading>

      <CodingSheet
        groups={INFY_SHEET}
        slots={SLOTS.map(({ slot, title, about }) => ({ slot, title, about }))}
        keyPrefix={sheetKey('')}
      />

      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        “Do first” marks the problems closest to what candidates and preparation sites reported from Infosys tests and
        interviews. They are similar practice, not the exam questions. Your ticks are saved in this browser.
      </p>
    </NqtShell>
  );
}
