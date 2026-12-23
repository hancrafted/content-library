import { LANDING_PAGE } from '@/content-store/catalogue/episode-id.pure';
import { EpisodePageContainer } from '@/episodes/components/episode-page/episode-page-container';
import { landingJsonLd } from '@/page-assembly/lib/structured-data.pure';
import { JsonLdScript } from '@/shared/components/json-ld';
import type { Locale } from '@/shared/lib/locale.pure';
import { SITE_URL } from '@/shared/lib/site-url';
import { ROUTES } from '@/shared/lib/static-routes';
import { FooterBar } from '@/shared/page-chrome/footer/footer-bar';
import { landing } from './landing';

function LandingFooter({ locale }: { locale: Locale }) {
  return (
    <footer data-testid="landing-footer" className="pr-(--inset-r) pl-(--inset-l)">
      <FooterBar locale={locale} />
    </footer>
  );
}

// decision: FE-004 §3
export function LandingPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLdScript data={landingJsonLd(SITE_URL, locale)} />
      <EpisodePageContainer
        locale={locale}
        page={LANDING_PAGE}
        episode={landing}
        frame={{ route: ROUTES.home, footer: <LandingFooter locale={locale} /> }}
      />
    </>
  );
}
