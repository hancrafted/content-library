import { SlideFrame } from '@/episodes/components/slide-master/slide-master';
import type { TargetProps } from '@/shared/lib/context-link.pure';
import type { ReactNode } from 'react';
import { FieldnoteSketch, type Phase, type Story } from './fieldnote-sketch';

const PHASES = ['before', 'intervention', 'result'] as const satisfies readonly Phase[];

export const CASE_NOTES = [
  { slug: 'evidence', target: 'metric' },
  { slug: 'before', target: 'before' },
  { slug: 'intervention', target: 'intervention' },
  { slug: 'result', target: 'result' },
] as const;

interface CasePhase {
  readonly label: string;
  readonly title: string;
  readonly caption: string;
  readonly target: TargetProps;
  readonly marker: ReactNode;
}

export type CasePhases = Readonly<Record<Phase, CasePhase>>;

export function phasesOf(read: (phase: Phase) => CasePhase): CasePhases {
  return { before: read('before'), intervention: read('intervention'), result: read('result') };
}

function PhaseCard({ story, phase, text }: { story: Story; phase: Phase; text: CasePhase }) {
  return (
    <li data-phase={phase} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5" {...text.target}>
      <p className="flex items-center justify-between gap-2 text-caption font-medium text-muted-foreground">
        {text.label}
        {text.marker}
      </p>
      <FieldnoteSketch story={story} phase={phase} />
      <p className="text-body font-semibold text-balance">{text.title}</p>
      <p className="text-caption text-muted-foreground text-pretty">{text.caption}</p>
    </li>
  );
}

interface CaseStudyProps {
  readonly story: Story;
  readonly metric: string;
  readonly unit: string;
  readonly metricTarget: TargetProps;
  readonly phases: CasePhases;
  readonly scope: { readonly label: string; readonly text: string };
  readonly schematic: string;
}

export function CaseStudy({ story, metric, unit, metricTarget, phases, scope, schematic }: CaseStudyProps) {
  return (
    <SlideFrame className="gap-8">
      <p className="flex flex-wrap items-baseline gap-x-3 self-start" {...metricTarget}>
        <strong className="text-heading font-semibold text-brand-accent tabular-nums">{metric}</strong>
        <span className="text-body">{unit}</span>
      </p>
      <ol className="grid gap-4 lg:grid-cols-3">
        {PHASES.map((phase) => (
          <PhaseCard key={phase} story={story} phase={phase} text={phases[phase]} />
        ))}
      </ol>
      <p className="max-w-prose text-caption text-muted-foreground">
        <span className="font-medium text-foreground">{scope.label}:</span> {scope.text} {schematic}
      </p>
    </SlideFrame>
  );
}
