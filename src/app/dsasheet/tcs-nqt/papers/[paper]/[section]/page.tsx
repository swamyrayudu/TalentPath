import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PaperRunner } from '@/components/tcs-nqt/paper-runner';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { NQT_BASE, PAPERS, SECTIONS, getSection, paperSections } from '@/lib/tcs-nqt';
import { ONE_SECTION, attemptSlug } from '@/lib/tcs-nqt/exam';

type Params = { params: Promise<{ paper: string; section: string }> };

export function generateStaticParams() {
  return PAPERS.flatMap((p) => SECTIONS.map((s) => ({ paper: p.slug, section: s.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { paper, section } = await params;
  const title = PAPERS.find((p) => p.slug === paper)?.title;
  return { title: `TCS NQT ${title ?? 'paper'}, ${getSection(section)?.title ?? ''} | TalentPath` };
}

/** One section of a paper with its own clock, for a day without three free hours. */
export default async function NqtSectionTestPage({ params }: Params) {
  const { paper: paperSlug, section: sectionSlug } = await params;
  const paper = PAPERS.find((p) => p.slug === paperSlug);
  const section = paper && paperSections(paper).find((s) => s.slug === sectionSlug);
  if (!paper || !section) notFound();

  return (
    <NqtShell
      wide
      crumbs={[
        { label: 'Papers', href: `${NQT_BASE}/papers` },
        { label: paper.title, href: `${NQT_BASE}/papers/${paper.slug}` },
        { label: section.title },
      ]}
    >
      <PaperRunner
        key={`${paper.slug}-${section.slug}`}
        slug={attemptSlug(paper.slug, section.slug)}
        title={`${paper.title}: ${section.title}`}
        sections={[section]}
        problems={[]}
        codingMinutes={0}
        exam={ONE_SECTION}
      />
    </NqtShell>
  );
}
