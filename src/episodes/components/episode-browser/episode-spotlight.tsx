import { showsFormat, spotlightOf } from '@/episodes/components/episode-browser/episode-browser.pure';
import { EpisodeCardView, type CardLabels } from '@/episodes/components/episode-card/episode-card';
import type { EpisodeCard } from '@/episodes/components/episode-card/episode-card.pure';
import type { CardHeadingLevel } from '@/shared/components/ui/card-variant.pure';
import type { Locale } from '@/shared/lib/locale.pure';

function placement(isLead: boolean, sideCount: number): string {
  if (!isLead) return sideCount === 1 ? '@xl:col-span-2 @2xl:col-span-1' : '';
  if (sideCount === 0) return '@xl:col-span-2';
  return sideCount === 1 ? '@xl:col-span-2 @2xl:col-span-1' : '@xl:col-span-2 @2xl:col-span-1 @2xl:row-span-2';
}

interface SpotlightProps {
  cards: readonly EpisodeCard[];
  locale: Locale;
  labels: CardLabels;
  headingLevel: CardHeadingLevel;
}

export function EpisodeSpotlight({ cards, locale, labels, headingLevel }: SpotlightProps) {
  const { lead, side } = spotlightOf(cards);
  if (lead === null) return null;
  const shared = { locale, labels, headingLevel, showFormat: showsFormat(cards) };
  return (
    <div data-episode-spotlight className="@container">
      <div className="grid gap-4 @xl:grid-cols-2 @2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <EpisodeCardView card={lead} variant="lead" className={placement(true, side.length)} {...shared} />
        {side.map((card) => (
          <EpisodeCardView
            key={card.slug}
            card={card}
            variant="compact"
            className={placement(false, side.length)}
            {...shared}
          />
        ))}
      </div>
    </div>
  );
}
