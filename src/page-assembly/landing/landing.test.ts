import { tocSectionsOf } from '@/episodes/components/episode-page/episode-page-container.pure';
import { localizeSlideOutline } from '@/episodes/components/slide-master/slide-outline';
import { placeSections } from '@/episodes/lib/episode.pure';
import type { Locale } from '@/shared/lib/locale.pure';
import { describe, expect, it } from 'vitest';
import { landing } from './landing';

function outlineOf(locale: Locale) {
  const slides = placeSections(landing.sections)
    .flat()
    .map((placed) => localizeSlideOutline(placed, locale));
  return tocSectionsOf(slides).map(({ id, title, items }) => ({ id, title, pages: items.map((item) => item.title) }));
}

describe('success cases', () => {
  it('lists its Sections and pages in reading order, on the anchors the landing page always had', () => {
    // ARRANGE
    const locale = 'en';
    // ACT
    const outline = outlineOf(locale);
    // ASSERT
    expect(outline).toEqual([
      { id: 'episodes', title: 'Available Episodes', pages: ['Featured'] },
      {
        id: 'services',
        title: 'How I work',
        pages: ['People first', 'Reason backwards', 'Outcomes over methods', 'Obsolete by design', 'Fast feedback'],
      },
      { id: 'about', title: 'Proof in practice', pages: ['RIB Software', 'Audi', 'Selfbits'] },
      { id: 'contact', title: 'Contact', pages: [] },
    ]);
  });
});

describe('failure cases', () => {
  it('falls back to no English Section title on /de', () => {
    // ARRANGE
    const english = outlineOf('en').map(({ title }) => title);
    // ACT
    const german = outlineOf('de').map(({ title }) => title);
    // ASSERT
    expect(german.filter((title) => english.includes(title))).toEqual([]);
  });
});

describe('edge cases', () => {
  it('keeps the shared anchors the same in German', () => {
    // ARRANGE
    const locale = 'de';
    // ACT
    const anchors = outlineOf(locale).map(({ id }) => id);
    // ASSERT
    expect(anchors).toEqual(['episodes', 'services', 'about', 'contact']);
  });
});
