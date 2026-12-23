import { load } from 'cheerio';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { exportedFile, exportedPage, OUT_DIR } from './exported-pages';

const HERO_COPY = [
  {
    url: '/',
    headline: 'AI gave you a promotion you never asked for.',
    caption: 'You get to 10x your productivity — if you learn to plan, spec and review, …',
  },
  {
    url: '/de',
    headline: 'Die KI hat dich befördert. Gefragt hat sie nicht.',
    caption: 'Du wirst 10× so produktiv — wenn du lernst, zu planen, zu spezifizieren und zu reviewen, …',
  },
];

describe('exported landing hero', () => {
  it.each(HERO_COPY)('serves the complete approved copy without JavaScript at $url', ({ url, headline, caption }) => {
    // ARRANGE
    const html = readFileSync(join(OUT_DIR, exportedFile(url)), 'utf8');
    // ACT
    const $ = load(html);
    const hero = $('[data-promotion-hero]');
    const words = hero.find('[data-caption-word]');
    // ASSERT
    expect($('[data-slide="top"] h1 .sr-only').text()).toBe(headline);
    expect(hero.find('[data-hero-caption]').text()).toBe(caption);
    expect(words.attr('style')).toBeUndefined();
    expect(hero.attr('data-animated')).toBeUndefined();
  });

  it.each(HERO_COPY)(
    'links Explore why to the local Episodes section and the header to the booking page at $url',
    ({ url }) => {
      // ARRANGE
      const $ = exportedPage(url);
      const booking = 'https://calendar.app.google/8KDKbsMjwtDPYTyQ7';
      const target = '_blank';
      const relation = 'noopener noreferrer';
      const section = 'episodes';
      const path = url === '/' ? /\/#episodes$/ : /\/de\/?#episodes$/;
      // ACT
      const primary = $('[data-testid="hero-episodes"]');
      const contact = $('[data-testid="header-contact"]');
      // ASSERT
      expect(primary.attr('href')).toMatch(path);
      expect($(`#${section}`).length).toBe(1);
      expect(contact.attr('href')).toBe(booking);
      expect(contact.attr('target')).toBe(target);
      expect(contact.attr('rel')).toBe(relation);
    },
  );
});
