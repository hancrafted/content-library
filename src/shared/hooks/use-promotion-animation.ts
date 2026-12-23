import { createPromotionTimeline } from '@/shared/hooks/promotion-timeline';
import type { PaperDrain } from '@/shared/lib/paper-pile.pure';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, type RefObject } from 'react';

type Timeline = ReturnType<typeof createPromotionTimeline>;
const ANIMATED_VIEW =
  '(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)';

function mountAnimation(element: HTMLElement, animation: RefObject<Timeline | null>, draining: RefObject<PaperDrain>) {
  const active = createPromotionTimeline(element);
  animation.current = active;
  active.setDraining(draining.current);
  if (hasPlayed(element)) active.skipIntro();
  window.addEventListener('resize', active.finish);
  window.addEventListener('beforeprint', active.finish);
  const stopVisibility = watchVisibility(element, active);
  return () => {
    window.removeEventListener('resize', active.finish);
    window.removeEventListener('beforeprint', active.finish);
    stopVisibility();
    active.dispose();
    animation.current = null;
  };
}

function watchVisibility(element: HTMLElement, active: Timeline) {
  const slide = element.closest('[data-slide]') ?? element;
  const update = () => {
    const bounds = slide.getBoundingClientRect();
    active.suspend(document.hidden || bounds.bottom <= 0 || bounds.top >= window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive: true });
  document.addEventListener('visibilitychange', update);
  update();
  return () => {
    window.removeEventListener('scroll', update);
    document.removeEventListener('visibilitychange', update);
  };
}

// decision: docs/decision-records/0012-slide-header-and-play-once-motion.md
function hasPlayed(element: HTMLElement): boolean {
  return element.closest<HTMLElement>('[data-entry]')?.dataset.entry === 'done';
}

export function usePromotionAnimation(root: RefObject<HTMLElement | null>, draining: PaperDrain) {
  const animation = useRef<Timeline | null>(null);
  const desiredDrain = useRef(draining);
  useGSAP(
    () => {
      const element = root.current;
      if (!element) return;
      const media = gsap.matchMedia();
      media.add(ANIMATED_VIEW, () => mountAnimation(element, animation, desiredDrain));
      return () => media.revert();
    },
    { scope: root },
  );
  useEffect(() => {
    desiredDrain.current = draining;
    animation.current?.setDraining(draining);
  }, [draining]);
  return {
    burst: () => animation.current?.burst(),
    finish: () => animation.current?.finish(),
    setProximity: (strength: number) => animation.current?.setProximity(strength),
  };
}
