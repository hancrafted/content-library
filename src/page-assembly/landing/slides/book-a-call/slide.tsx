import { slide } from '@/episodes/components/slide-master/slide';
import { SlideFrame } from '@/episodes/components/slide-master/slide-master';
import { Button } from '@/shared/components/ui/button';
import { BOOKING_URL, CONTACT_EMAIL } from '@/shared/lib/contact';
import { externalHref } from '@/shared/lib/external-link.pure';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { CopyEmail } from './copy-email.client';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const bookACall = slide({
  slug: 'book-a-call',
  messages: { en, de },
  content: ({ t }) => (
    <SlideFrame className="items-start gap-4">
      <Button asChild className="h-auto min-h-12 rounded-full px-6 whitespace-normal">
        <a data-testid="contact-booking" href={externalHref(BOOKING_URL)} target="_blank" rel="noopener noreferrer">
          <CalendarDays aria-hidden="true" />
          {t('schedule')}
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> ({t('newTab')})</span>
        </a>
      </Button>
      <CopyEmail email={CONTACT_EMAIL} labels={{ lead: t('emailLabel'), copy: t('copy'), copied: t('copied') }} />
    </SlideFrame>
  ),
});
