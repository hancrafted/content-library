import { slide } from '@/episodes/components/slide-master/slide';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const contact = slide({
  slug: 'contact',
  messages: { en, de },
  content: () => null,
});
