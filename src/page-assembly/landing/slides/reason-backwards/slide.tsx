import { slide } from '@/episodes/components/slide-master/slide';
import { Undo2 } from 'lucide-react';
import { Principle } from '../../parts/principle';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const reasonBackwards = slide({
  slug: 'reason-backwards',
  messages: { en, de },
  content: ({ t }) => <Principle index={1} Icon={Undo2} claim={t('claim')} note={t('note')} />,
});
