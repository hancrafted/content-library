import { slide } from '@/episodes/components/slide-master/slide';
import { SlideFrame } from '@/episodes/components/slide-master/slide-master';
import de from './i18n/de.json';
import en from './i18n/en.json';
import { Spotlight } from './spotlight';

export const featuredEpisodes = slide({
  slug: 'featured-episodes',
  messages: { en, de },
  content: ({ t, locale }) => (
    <SlideFrame>
      <Spotlight locale={locale} browse={t('browse')} />
    </SlideFrame>
  ),
});
