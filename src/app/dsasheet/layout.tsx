import React from 'react';

import { ProgressSync } from '@/components/dsa/progress-sync';

export default function DsaSheetLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgressSync />
      {children}
    </>
  );
}
