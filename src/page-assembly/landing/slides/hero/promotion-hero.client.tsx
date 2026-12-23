'use client';

import { useMagneticInk } from '@/shared/hooks/use-magnetic-ink';
import { usePromotionAnimation } from '@/shared/hooks/use-promotion-animation';
import { localizePath, type Locale } from '@/shared/lib/locale.pure';
import type { PaperDrain } from '@/shared/lib/paper-pile.pure';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import styles from './promotion-hero.module.css';

interface PromotionHeroProps {
  locale: Locale;
  promise: ReactNode;
  scene: ReactNode;
  labels: { episodes: string; open: string; skip: string; motionHint: string };
}

function promiseTarget(target: EventTarget | null): PaperDrain {
  return target instanceof Element && target.closest('[data-hero-primary]') ? 'primary' : 'none';
}

function usePromiseInteraction() {
  const [hovered, setHovered] = useState<PaperDrain>('none');
  const [focused, setFocused] = useState<PaperDrain>('none');
  const events = {
    onPointerOver: (event: React.PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(promiseTarget(event.target));
    },
    onPointerOut: (event: React.PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(promiseTarget(event.relatedTarget));
    },
    onFocus: (event: React.FocusEvent) =>
      setFocused(event.target.matches(':focus-visible') ? promiseTarget(event.target) : 'none'),
    onBlur: () => setFocused('none'),
  };
  return { draining: hovered === 'none' ? focused : hovered, events };
}

interface HeroInk {
  enabled: () => boolean;
  proximity: (strength: number) => void;
}

function PrimaryAction({ locale, label, ink }: { locale: Locale; label: string; ink: HeroInk }) {
  const host = useRef<HTMLAnchorElement>(null);
  useMagneticInk(host, { kind: 'button', reach: 240, enabled: ink.enabled, onProximity: ink.proximity });
  return (
    <Link
      ref={host}
      data-testid="hero-episodes"
      data-hero-primary
      aria-describedby="hero-motion-hint"
      href={localizePath('/', locale, 'episodes')}
      className={styles.primary}
    >
      <span data-ink-label className={styles.primaryLabel}>
        {label}
        <ArrowDown size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}

function HeroCopy({ copy, ink }: { copy: PromotionHeroProps; ink: HeroInk }) {
  return (
    <div className={styles.copy}>
      <p data-hero-caption className={styles.caption}>
        {copy.promise}
      </p>
      <div data-hero-actions className={styles.actions}>
        <PrimaryAction locale={copy.locale} label={copy.labels.episodes} ink={ink} />
      </div>
    </div>
  );
}

function SceneControls({ labels, burst }: { labels: PromotionHeroProps['labels']; burst: () => void }) {
  return (
    <button
      data-testid="hero-open"
      type="button"
      className={styles.envelopeTrigger}
      onClick={burst}
      aria-label={labels.open}
    />
  );
}

export function PromotionHero(props: PromotionHeroProps) {
  const root = useRef<HTMLDivElement>(null);
  const { draining, events } = usePromiseInteraction();
  const { burst, finish, setProximity } = usePromotionAnimation(root, draining);
  const ink = {
    enabled: () =>
      root.current?.dataset.animated === 'interactive' || root.current?.hasAttribute('data-hero-settled') === true,
    proximity: setProximity,
  };
  return (
    <div ref={root} data-promotion-hero className={styles.hero} {...events}>
      {props.scene}
      <div className={styles.controls}>
        <SceneControls labels={props.labels} burst={burst} />
      </div>
      <HeroCopy copy={props} ink={ink} />
      <button data-testid="hero-skip" type="button" className={styles.skip} onClick={finish}>
        {props.labels.skip}
      </button>
      <p id="hero-motion-hint" className="sr-only">
        {props.labels.motionHint}
      </p>
    </div>
  );
}
