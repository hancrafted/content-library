import { SlideFrame } from '@/episodes/components/slide-master/slide-master';
import { cn } from '@/shared/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

const ACRONYM = ['P', 'R', 'O', 'O', 'F'] as const;

function Acronym({ index, Icon }: { index: number; Icon: LucideIcon }) {
  return (
    <ol aria-hidden="true" className="grid grid-cols-5 gap-2 md:gap-4">
      {ACRONYM.map((letter, at) => (
        <li
          key={at}
          data-current={at === index || undefined}
          className={cn(
            'flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border text-heading font-semibold',
            at === index
              ? 'border-transparent bg-primary text-primary-foreground'
              : 'border-border text-muted-foreground',
          )}
        >
          {letter}
          {at === index && <Icon className="hidden size-8 md:block" />}
        </li>
      ))}
    </ol>
  );
}

export function Principle(props: { index: number; Icon: LucideIcon; claim: string; note?: ReactNode }) {
  return (
    <SlideFrame className="gap-8">
      <div className="max-w-3xl">
        <Acronym index={props.index} Icon={props.Icon} />
      </div>
      <p className="max-w-3xl text-subheading text-pretty">{props.claim}</p>
      {props.note && <p className="max-w-prose text-body text-muted-foreground">{props.note}</p>}
    </SlideFrame>
  );
}
