import { slide } from '@/episodes/components/slide-master/slide';
import { HandHelping } from 'lucide-react';
import { Principle } from '../../parts/principle';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const obsoleteByDesign = slide({
  slug: 'obsolete-by-design',
  messages: { en, de },
  content: ({ t }) => <Principle index={3} Icon={HandHelping} claim={t('claim')} note={t('note')} />,
});
