import { slide } from '@/episodes/components/slide-master/slide';
import { Car } from 'lucide-react';
import { Principle } from '../../parts/principle';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const outcomesOverMethods = slide({
  slug: 'outcomes-over-methods',
  messages: { en, de },
  content: ({ t }) => <Principle index={2} Icon={Car} claim={t('claim')} />,
});
