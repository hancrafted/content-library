import { withoutSectionSlide, type Section } from '@/episodes/components/slide-master/slide';
import { bookACall } from '../slides/book-a-call/slide';
import { contact } from '../slides/contact/slide';

export const contactSection: Section = withoutSectionSlide([contact, bookACall]);
