import { slide } from '@/episodes/components/slide-master/slide';
import { RefreshCw } from 'lucide-react';
import { Principle } from '../../parts/principle';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const fastFeedback = slide({
  slug: 'fast-feedback',
  messages: { en, de },
  content: ({ t }) => <Principle index={4} Icon={RefreshCw} claim={t('claim')} />,
});
