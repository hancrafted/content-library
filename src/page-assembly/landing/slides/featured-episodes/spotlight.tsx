import { EpisodeSpotlight } from '@/episodes/components/episode-browser/episode-spotlight';
import { cardLabels } from '@/episodes/components/episode-card/episode-card';
import { episodeCards } from '@/episodes/components/episode-card/episode-cards';
import { Button } from '@/shared/components/ui/button';
import { localizePath, type Locale } from '@/shared/lib/locale.pure';
import { ROUTES } from '@/shared/lib/static-routes';
import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export async function Spotlight({ locale, browse }: { locale: Locale; browse: string }) {
  const t = await getTranslations({ locale });
  const labels = cardLabels((key) => t(`episodeBrowser.${key}`));
  return (
    <div className="flex flex-col gap-8">
      <EpisodeSpotlight cards={await episodeCards(locale)} locale={locale} labels={labels} headingLevel={4} />
      <Button asChild variant="outline" className="self-end rounded-full">
        <Link href={localizePath(ROUTES.episodes, locale)} data-testid="landing-browse-episodes-link">
          {browse}
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}
