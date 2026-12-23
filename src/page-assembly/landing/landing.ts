import { episode } from '@/episodes/components/slide-master/slide';
import de from './i18n/de.json';
import en from './i18n/en.json';
import { aboutSection } from './sections/about';
import { contactSection } from './sections/contact';
import { episodesSection } from './sections/episodes';
import { servicesSection } from './sections/services';
import { hero } from './slides/hero/slide';

// decision: FE-004 §3
export const landing = episode({
  slug: 'landing',
  messages: { en, de },
  title: hero,
  sections: [episodesSection, servicesSection, aboutSection, contactSection],
});
