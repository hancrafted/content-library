import type { Section } from '@/episodes/components/slide-master/slide';
import { fastFeedback } from '../slides/fast-feedback/slide';
import { obsoleteByDesign } from '../slides/obsolete-by-design/slide';
import { outcomesOverMethods } from '../slides/outcomes-over-methods/slide';
import { peopleFirst } from '../slides/people-first/slide';
import { reasonBackwards } from '../slides/reason-backwards/slide';
import { services } from '../slides/services/slide';

export const servicesSection: Section = [
  services,
  peopleFirst,
  reasonBackwards,
  outcomesOverMethods,
  obsoleteByDesign,
  fastFeedback,
];
