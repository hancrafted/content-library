import { slide } from '@/episodes/components/slide-master/slide';
import { SlideFrame } from '@/episodes/components/slide-master/slide-master';
import { SocialLinks } from '@/shared/page-chrome/social-links';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const about = slide({
  slug: 'about',
  messages: { en, de },
  content: ({ t, locale }) => (
    <SlideFrame>
      <div className="flex max-w-prose flex-wrap items-center gap-4 border-t border-border pt-6">
        <span
          aria-hidden="true"
          className="grid size-14 place-items-center rounded-lg border border-brand-accent text-body font-semibold text-brand-accent"
        >
          hc.
        </span>
        <div>
          <p className="text-body font-semibold">{t('name')}</p>
          <p className="text-caption text-muted-foreground">{t('practice')}</p>
          <p className="text-caption text-muted-foreground">{t('edition')}</p>
        </div>
        <p className="basis-full text-body">{t('body')}</p>
        <p className="basis-full text-caption text-muted-foreground">{t('readingKey')}</p>
        <SocialLinks locale={locale} className="-ml-3" />
      </div>
    </SlideFrame>
  ),
});
