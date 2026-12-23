import { slide } from '@/episodes/components/slide-master/slide';
import { SlideBackdrop } from '@/episodes/components/slide-master/slide-master';
import de from './i18n/de.json';
import en from './i18n/en.json';
import { PromotionDesk } from './promotion-desk';
import { PromotionHero } from './promotion-hero.client';
import styles from './promotion-hero.module.css';

const TASKS = ['bug', 'ticket', 'release', 'tests', 'spec', 'review'] as const;

const captionWord = (testId: string) => (words: React.ReactNode) => (
  <span data-caption-word data-testid={testId}>
    {words}
  </span>
);

export const hero = slide({
  slug: 'hero',
  messages: { en, de },
  presentation: {
    surface: { background: 'var(--background)', foreground: 'var(--foreground)' },
    style: { '--slide-title-measure': '14ch', '--slide-title-caption-measure': '32rem' },
  },
  content: ({ t, locale }) => (
    <PromotionHero
      locale={locale}
      promise={t.rich('promise', {
        plan: captionWord('hero-plan'),
        spec: captionWord('hero-spec'),
        review: captionWord('hero-review'),
      })}
      scene={
        <SlideBackdrop mobile>
          <div className={styles.scene}>
            <PromotionDesk promotion={t('promotion')} tasks={TASKS.map((task) => t(`tasks.${task}`))} />
          </div>
        </SlideBackdrop>
      }
      labels={{ episodes: t('episodes'), open: t('open'), skip: t('skip'), motionHint: t('motionHint') }}
    />
  ),
});
