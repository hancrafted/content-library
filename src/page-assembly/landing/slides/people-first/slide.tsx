import { slide } from '@/episodes/components/slide-master/slide';
import { externalHref } from '@/shared/lib/external-link.pure';
import { Users } from 'lucide-react';
import { Principle } from '../../parts/principle';
import de from './i18n/de.json';
import en from './i18n/en.json';

const CONWAYS_LAW = {
  en: 'https://en.wikipedia.org/wiki/Conway%27s_law',
  de: 'https://de.wikipedia.org/wiki/Gesetz_von_Conway',
};

export const peopleFirst = slide({
  slug: 'people-first',
  messages: { en, de },
  content: ({ t, locale }) => (
    <Principle
      index={0}
      Icon={Users}
      claim={t('claim')}
      note={t.rich('note', {
        link: (words) => (
          <a
            href={externalHref(CONWAYS_LAW[locale])}
            className="underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            {words}
            <span className="sr-only"> ({t('newTab')})</span>
          </a>
        ),
      })}
    />
  ),
});
