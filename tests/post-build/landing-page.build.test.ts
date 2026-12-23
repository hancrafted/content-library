import { load, type CheerioAPI } from 'cheerio';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { FEATURED } from '../../src/content-store/featured';
import { LOCALES, localizePath } from '../../src/shared/lib/locale.pure';
import { ROUTES } from '../../src/shared/lib/static-routes';
import { exportedFile, OUT_DIR, resolveBasePath } from './exported-pages';

const basePath = resolveBasePath();

const LANDING_PAGES = LOCALES.map((locale) => ({
  locale,
  url: localizePath(ROUTES.home, locale),
}));

function getPage(url: string): CheerioAPI {
  const content = readFileSync(join(OUT_DIR, exportedFile(url)), 'utf8');
  return load(content);
}

describe('landing page post-build structure', () => {
  beforeAll(() => {
    if (!existsSync(OUT_DIR)) {
      throw new Error(`No out/ directory at ${OUT_DIR} — run \`npm run build\` before \`npm run test:build\`.`);
    }
  });

  it.each(LANDING_PAGES)(
    'opens on a Title slide and renders every Section and page of the outline in order for $locale',
    ({ url }) => {
      // ACT
      const $ = getPage(url);
      const slides = $('[data-slide]')
        .map((_, el) => $(el).attr('data-slide'))
        .get();
      // ASSERT
      expect(slides).toEqual([
        'top',
        'episodes',
        'episodes--featured-episodes',
        'services',
        'services--people-first',
        'services--reason-backwards',
        'services--outcomes-over-methods',
        'services--obsolete-by-design',
        'services--fast-feedback',
        'about',
        'about--rib-software',
        'about--audi',
        'about--selfbits',
        'contact',
      ]);
      expect($('h1').length).toBe(1);
      expect($('[data-slot="toc"]').length).toBe(1);
    },
  );

  it.each(LANDING_PAGES)('repeats no id for $locale', ({ url }) => {
    // ACT
    const $ = getPage(url);
    const ids = $('[id]')
      .map((_, el) => $(el).attr('id'))
      .get();
    // ASSERT
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  it.each(LANDING_PAGES)('shows every case outcome and its three phases at rest for $locale', ({ url, locale }) => {
    // ARRANGE
    const expected =
      locale === 'de'
        ? { 'rib-software': '~5 Monate', audi: '30 Minuten', selfbits: '5 Werke' }
        : { 'rib-software': '~5 months', audi: '30 minutes', selfbits: '5 factories' };
    // ACT
    const $ = getPage(url);
    // ASSERT
    Object.entries(expected).forEach(([slug, outcome]) => {
      const page = $(`[id="about--${slug}"]`);
      const metric = page.find('[data-target="metric"]');
      expect(`${metric.find('strong').text()} ${metric.find('span').text()}`).toContain(outcome);
      expect(page.find('[data-phase]').length).toBe(3);
    });
  });

  it.each(LANDING_PAGES)('links the three social profiles from the header for $locale', ({ url, locale }) => {
    // ARRANGE
    const expectedLinks = [
      { id: 'youtube', href: 'https://www.youtube.com/@hancraftedhq', name: 'YouTube' },
      { id: 'github', href: 'https://github.com/hancrafted', name: 'GitHub' },
      { id: 'linkedin', href: 'https://www.linkedin.com/in/han-che/', name: 'LinkedIn' },
    ];
    const newTabHint = locale === 'de' ? 'neuen Tab' : 'new tab';
    const blankTarget = '_blank';
    const safeRel = ['noopener', 'noreferrer'];

    // ACT
    const $ = getPage(url);
    const header = $('[data-testid="site-header"]');

    // ASSERT
    expectedLinks.forEach(({ id, href, name }) => {
      const link = header.find(`a[data-testid="social-${id}"]`);
      expect(link.length).toBe(1);
      expect(link.attr('href')).toBe(href);
      expect(link.attr('target')).toBe(blankTarget);
      safeRel.forEach((rel) => expect(link.attr('rel')).toContain(rel));
      expect(link.text()).toContain(name);
      expect(link.text()).toContain(newTabHint);
    });
  });

  it.each(LANDING_PAGES)('closes on a contact page with the booking page and email for $locale', ({ url }) => {
    // ARRANGE
    const booking = 'https://calendar.app.google/8KDKbsMjwtDPYTyQ7';
    const email = 'hi@hancrafted.net';
    // ACT
    const $ = getPage(url);
    const contact = $('#contact');
    const link = contact.find('a[data-testid="contact-booking"]');
    // ASSERT
    expect(link.attr('href')).toBe(booking);
    expect(link.attr('target')).toBe('_blank');
    expect(contact.find('[data-testid="contact-email"]').text()).toBe(email);
    expect($('footer[data-testid="landing-footer"]').length).toBe(1);
  });

  it.each(LANDING_PAGES)('keeps every header link once, behind a menu button below lg, for $locale', ({ url }) => {
    // ARRANGE
    const singleCopies = [
      'nav-explorables',
      'nav-events',
      'nav-episodes',
      'header-contact',
      'theme-toggle',
      'locale-toggle',
    ];
    const collapsed = 'false';
    // ACT
    const $ = getPage(url);
    const menu = $('[data-testid="site-header"] [data-testid="header-menu"]');
    // ASSERT
    expect(menu.attr('aria-expanded')).toBe(collapsed);
    singleCopies.forEach((id) => expect($(`[data-testid="${id}"]`).length).toBe(1));
  });

  it.each(LANDING_PAGES)('keeps the fuller case evidence in the Speaker notes for $locale', ({ url, locale }) => {
    // ARRANGE
    const evidence =
      locale === 'de'
        ? ['6–8 Wochen', '6 Monaten', '200+', '3 HEPA-Linien', '2 Fabriken', '9 Monaten']
        : ['6–8 weeks', '6 months', '200+', '3 HEPA lines', '2 factories', '9 months'];
    // ACT
    const $ = getPage(url);
    const text = $('[data-slot="episode-page"]').text();
    // ASSERT
    evidence.forEach((fact) => expect(text).toContain(fact));
  });

  function episodeHref(slug: string, locale: string): string {
    return `${basePath}${locale === 'de' ? `/de/episodes/${slug}/` : `/episodes/${slug}/`}`;
  }

  function hrefsIn($: CheerioAPI, selector: string): (string | undefined)[] {
    return $(`${selector} a:not([data-episode-video])`)
      .map((_, el) => $(el).attr('href'))
      .get();
  }

  it.each(LANDING_PAGES)(
    'spotlights the Featured Episodes by rank, and never an upcoming one, for locale $locale',
    ({ url, locale }) => {
      const $ = getPage(url);
      const expected = FEATURED.map((slug) => episodeHref(slug, locale));

      expect(hrefsIn($, '#episodes--featured-episodes [data-episode-spotlight]')).toEqual(expected);
      expect($('#episodes--featured-episodes [data-episode-spotlight] [data-card-variant="lead"]').length).toBe(1);
      expect($('#episodes--featured-episodes [data-episode-spotlight] [data-episode-status="upcoming"]').length).toBe(
        0,
      );
    },
  );

  it.each(LANDING_PAGES)(
    'draws the lead and companion cards with labelled primary actions, for locale $locale',
    ({ url }) => {
      // ARRANGE
      const $ = getPage(url);
      const expected = { lead: ['button'], side: ['button', 'button'] };
      // ACT
      const cues = (variant: string) =>
        $(`#episodes--featured-episodes [data-card-variant="${variant}"] [data-open-cue]`)
          .map((_, el) => $(el).attr('data-open-cue'))
          .get();
      // ASSERT
      expect({ lead: cues('lead'), side: cues('compact') }).toEqual(expected);
    },
  );

  it.each([
    { locale: 'en', url: localizePath(ROUTES.home, 'en'), expected: { dateTime: '2026-10-20', text: 'Oct 20, 2026' } },
    { locale: 'de', url: localizePath(ROUTES.home, 'de'), expected: { dateTime: '2026-10-20', text: '20. Okt. 2026' } },
  ] as const)('dates the lead Episode with its release day for locale $locale', ({ url, expected }) => {
    // ARRANGE
    const $ = getPage(url);
    // ACT
    const date = $('#episodes--featured-episodes [data-card-variant="lead"] time[data-episode-date]');
    // ASSERT
    expect({ dateTime: date.attr('datetime'), text: date.text() }).toEqual(expected);
  });

  it.each(LANDING_PAGES)(
    'links to the /episodes index page and holds no browse grid, for locale $locale',
    ({ url, locale }) => {
      const $ = getPage(url);
      const expectedBrowseHref = `${basePath}${locale === 'de' ? '/de/episodes/' : '/episodes/'}`;

      expect($('#episodes--featured-episodes [data-episode-browse]').length).toBe(0);
      expect($('#episodes--featured-episodes a[data-testid="landing-browse-episodes-link"]').attr('href')).toBe(
        expectedBrowseHref,
      );
    },
  );
});
